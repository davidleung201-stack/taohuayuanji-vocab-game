/**
 * 《桃源破浪：桃花源記文言街機大挑戰》Google Sheets 成績收集腳本
 *
 * 使用方式：
 * 1. 開啟一個新的 Google 試算表 → 上方選單「擴充功能」→「Apps Script」
 * 2. 刪除原有程式碼，完整貼上本檔案內容並儲存
 * 3. 點選右上角「部署」→「新增部署」→ 類型選「網頁應用程式」
 *    - 執行身分：我（老師的 Google 帳戶）
 *    - 誰可以存取：所有人
 * 4. 複製產生的「網頁應用程式網址」，貼入 web-game/config.js 的 GOOGLE_SCRIPT_URL 即可！
 */

var DETAIL_SHEET_NAME = "作答明細";
var SUMMARY_SHEET_NAME = "學生進度總覽";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var detailSheet = getOrCreateSheet_(ss, DETAIL_SHEET_NAME, [
      "提交時間",
      "班別",
      "學號",
      "姓名",
      "挑戰模式",
      "分數",
      "答對題數",
      "總作答題數",
      "本局準確率(%)",
      "最高連擊",
      "狀態",
      "本局答錯字詞",
      "38詞已掌握數",
      "38詞總掌握率(%)"
    ]);

    detailSheet.appendRow([
      data.timestamp || Utilities.formatDate(new Date(), "Asia/Hong_Kong", "yyyy-MM-dd HH:mm:ss"),
      data.className || "",
      data.studentNo || "",
      data.name || "",
      data.modeLabel || "",
      Number(data.score || 0),
      Number(data.correctCount || 0),
      Number(data.totalAnswered || 0),
      Number(data.accuracy || 0),
      Number(data.maxCombo || 0),
      data.completed || "",
      data.wrongWords || "無",
      Number(data.masteredCount || 0),
      Number(data.masteryPct || 0)
    ]);

    var summarySheet = getOrCreateSheet_(ss, SUMMARY_SHEET_NAME, [
      "學生識別碼",
      "班別",
      "學號",
      "姓名",
      "最後作答時間",
      "累計挑戰局數",
      "38詞已掌握數",
      "38詞總掌握率(%)",
      "最高單局分數",
      "尚待加強字詞"
    ]);

    upsertStudentSummary_(summarySheet, data);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput("《桃花源記》文言字詞成績收集服務運作正常。")
    .setMimeType(ContentService.MimeType.TEXT);
}

function getOrCreateSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#f4e8dc");
  }
  return sheet;
}

function upsertStudentSummary_(sheet, data) {
  var key = [data.className || "", data.studentNo || "", data.name || ""].join("-");
  var lastRow = sheet.getLastRow();
  var foundRow = -1;
  var prevBestScore = 0;

  if (lastRow >= 2) {
    var keys = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i][0]) === key) {
        foundRow = i + 2;
        prevBestScore = Number(sheet.getRange(foundRow, 9).getValue() || 0);
        break;
      }
    }
  }

  var rowValues = [
    key,
    data.className || "",
    data.studentNo || "",
    data.name || "",
    data.timestamp || Utilities.formatDate(new Date(), "Asia/Hong_Kong", "yyyy-MM-dd HH:mm:ss"),
    Number(data.totalGames || 1),
    Number(data.masteredCount || 0),
    Number(data.masteryPct || 0),
    Math.max(prevBestScore, Number(data.score || 0)),
    data.weakWordsAll || "無"
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }
}
