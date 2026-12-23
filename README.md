# Crypto Price Checker

Binance 即時幣價、K 棒漲跌幅、市場總覽、定投報酬與多空訊號警示工具（含 Web Push 背景推播）。

## 執行

```bash
npm install
npm start        # 預設 http://localhost:8080
```

環境變數：`PORT`（預設 8080）、`SCAN_INTERVAL_MS`、`ALERT_UNIVERSE_LIMIT`、`CORS_ORIGIN`、`VAPID_SUBJECT`。

Docker：`docker compose up -d`（見 `DEPLOY.md`）。Cloudflare Worker 版在 `worker/`。

## 結構

- `index.html` / `app.js` / `style.css` — 主頁面
- `popup.html` / `popup.js` / `popup.css` — 精簡查詢頁
- `shared.js` — 主頁與 popup 共用工具（跳脫、格式化、幣種正規化）
- `server.js` — 靜態檔案、警示掃描與 Web Push 後端（VAPID 金鑰存 `data/vapid.json`，權限 600）
- `worker/` — Cloudflare Worker 部署版

## 測試

```bash
npm test
```

## 注意

訊號與排名僅供研究參考，不構成投資建議。
