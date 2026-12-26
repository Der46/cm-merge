<p align="center">
  <img src="./icon.svg" width="128" height="128" alt="App icon">
</p>

<h1 align="center">合併島嶼計算器</h1>

<p align="center">
  合併島嶼（Merge Island）的閃電需求計算工具 · 大佬群製作
</p>

---

## 功能

- **目標合併值**：預設 13 個，或自行輸入（1–25）；點「目標需求」卡片即可切換。
- **語言切換**：在標題列右上角；選擇會和其他攻略頁共用（`localStorage` 的 `coin999_lang`）。
- **回首頁**：標題列最左邊的房子按鈕回到活動時刻表。
- **拖拉式 7 × 7 矩陣**：把棋盤上的物件拖曳或點選放進矩陣，對照遊戲中的實際盤面。
- **即時計算**：自動顯示目前矩陣折算值、還缺多少閃電，以及完成度。
- **多語系**：中文、English、Tiếng Việt、日本語、한국어、ไทย、Bahasa Indonesia、Español、Português。
- **手機優先排版**：第一屏由上到下是標題、活動切換、還缺閃電、物件、矩陣、工具列；捲動時「還缺閃電」會固定在頂端，和矩陣同時看得到。橫放時矩陣在右側。
- **行動裝置友善**：支援觸控拖曳，可加入主畫面當作 App 使用。
- **攻略小幫手**：手機在矩陣下方的工具列、桌面在右下角的圓形按鈕，打開合併攻略，內容會依語言和活動切換。
- **大佬群視窗**：開啟網頁時播放 logo 動畫；點標題旁或頁尾的「大佬群」可查看四個隊伍。
- **活動切換**：標題下方可切換「合併島嶼」、「盆栽基地」與「遊戲中心」；矩陣計算器只在「合併島嶼」顯示，另外兩個活動頁只查詢獎勵；切換活動不會清掉矩陣。

## 活動

| 活動 | 網址 | 額外工具 |
| --- | --- | --- |
| 合併島嶼 | `#island`（預設） | 無，只有合併計算器 |
| 盆栽基地 | `#bonsai` | 仿遊戲主畫面的 SVG 場景：點左上的盆栽閃擊賽（24 關）或中間主機的魚兒進度條（16 關）打開獎勵一覽，其他卡匣只是圖案：每關獎勵（SVG 繪製）、需求與累計數量；魚兒進度條上方另寫出兩人對半後每人需要的總分 |
| 遊戲中心 | `#game-center` | 仿遊戲主畫面的 SVG 場景：點左上的每日通行證（一週攻擊、偷襲任務與限時活動，可選時區並自動處理夏令／冬令時間）、左下的遊戲區兌換（4 個兌換台 × 4 項，用方塊代幣依序兌換）或右下的遊戲狂熱（24 關）打開獎勵一覽，其他只是圖案 |

## 計算方式

每個物件等級對應 2 的次方：Lv.1 = 1、Lv.2 = 2、Lv.3 = 4 …… Lv.n = 2<sup>n-1</sup>。

選擇目標合併值 N 時，目標需求為 2<sup>N</sup>，可拖拉的物件為 Lv.1 到 Lv.(N-1)。
矩陣中所有物件的值加總後，與目標需求的差額就是還需要補的閃電數。

## 使用方式

頁面會透過 `fetch` 載入語系與活動資料（JSON），因此需要經由 HTTP 開啟（直接雙擊 `index.html` 會因瀏覽器限制而無法載入語系）。

```bash
npx serve .
```

或使用 Python：

```bash
python -m http.server 8000
```

然後開啟 <http://localhost:8000>。也可以直接部署到 GitHub Pages 等靜態網站服務。

## 檔案結構

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 頁面外殼：標題、活動切換、計算器、攻略 |
| `css/style.css` | 全站樣式 |
| `js/merge-core.js` | 合併計算器與攻略（所有活動共用），並提供 `window.MergeCore` 給活動模組使用 |
| `js/app.js` | 依網址 `#活動` 載入對應的活動模組 |
| `js/crew.js` | 大佬群 logo 視窗：徽章熱區與隊伍切換 |
| `mark.webp`、`team-*.webp` | 大佬群 logo 與四個隊伍截圖 |
| `js/events/reward-kit.js` | 各活動共用：獎勵圖示（SVG）、獎勵名稱、關卡格子 |
| `js/events/bonsai.js` | 盆栽基地的獎勵一覽 |
| `js/events/bonsai-hub.js`、`js/events/game-center-hub.js` | 兩個活動主畫面的 SVG 場景 |
| `js/events/daily-pass.js` | 每日通行證的一週任務表與時區選單 |
| `js/events/time-zone.js` | 時區與夏令／冬令時間換算 |
| `js/events/hub-kit.js` | 主畫面共用的卡匣、主機、按鈕與獎勵視窗 |
| `js/events/game-center.js` | 遊戲中心的獎勵一覽與兌換台 |
| `data/events/bonsai.json` | 盆栽基地各關卡需求與獎勵（每關的需求，不是累計） |
| `i18n/core.json` | 共用文字（9 種語言） |
| `i18n/events/bonsai.json` | 盆栽基地文字與攻略（9 種語言） |
| `data/events/game-center.json` | 遊戲中心關卡、兌換台與每日通行證任務資料 |
| `i18n/events/game-center.json` | 遊戲中心文字與攻略（9 種語言） |
| `icon.svg` | App icon / favicon |
| `manifest.webmanifest` | PWA 設定，讓網頁可加入主畫面 |

## 新增活動

1. 在 `js/events/` 新增模組，匯出 `mount(slot, core)`，回傳卸載函式。
2. 把關卡資料放在 `data/events/<活動>.json`，文字與攻略放在 `i18n/events/<活動>.json`。
3. 在 `js/app.js` 的 `EVENTS` 加一筆，並在 `index.html` 的活動切換列加上連結，`i18n/core.json` 加上活動名稱。
4. 改版時，把 `index.html` 與 `js/` 裡各個 `?v=` 一起換成同一個新版本號。

活動模組只在自己的頁面加工具（計算器只在「合併島嶼」顯示），並可用 `core.setGuideExtra()` 在攻略前面加入活動專屬段落；不要修改矩陣或它的狀態。
