// 《桃源破浪：桃花源記文言街機大挑戰》設定檔
window.GAME_CONFIG = {
  // 老師部署 Google Apps Script Web App 後，將網址貼在下方引號內即可自動收集全班作答進度。
  // 範例： "https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxx/exec"
  // 亦可透過分享網址參數 ?sheetUrl=https://... 動態指定，無需修改本檔。
  GOOGLE_SCRIPT_URL: "",

  // 預設每題限時（秒）：15（標準街機）或 25（輕鬆練習）
  DEFAULT_TIME_LIMIT: 15,

  // 每局起始生命值（桃花心數量）
  MAX_LIVES: 3,

  // 錯題修煉營連續答對幾次視為移出待加強清單
  MASTERY_STREAK_TARGET: 2,

  // 版本號
  VERSION: "1.0.0"
};
