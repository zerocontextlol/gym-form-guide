# GymForm · 健身器材姿勢教學（純本機離線 PWA）

純前端、零外部依賴、無須上線亦唔會上傳任何個人資料。所有收藏同訓練日誌只儲存在你部電話嘅瀏覽器 `localStorage`。

## 檔案結構
- `index.html` — PWA 主程式入口
- `styles.css` — Mobile-first 深色高對比介面樣式
- `exercises.js` — 18 個核心常見健身器材動作庫（胸 / 背 / 肩 / 腿 / 手臂 / 核心）
- `animations.js` — 參數化 2D 人體關節與器材 SVG 向量動畫引擎
- `app.js` — 篩選、搜尋、動畫控制、收藏及本機訓練日誌
- `manifest.webmanifest` / `sw.js` / `icon.svg` — 離線 PWA 支援
- `standalone.html` — 單一檔案便携版（可直接傳去電話用瀏覽器打開）

## 喺電話連到去嘅方法（唔上線）

### 方法 A：同一個 Wi-Fi / LAN 連線（喺你自己電腦開 Server）
1. 喺電腦終端機去到呢個資料夾：
   ```bash
   python3 -m http.server 8080 --bind 0.0.0.0
   ```
2. 搵你電腦嘅區網 IP：
   - macOS：`ipconfig getifaddr en0`
   - Windows：`ipconfig`（睇 IPv4 位址，例如 `192.168.1.50`）
   - Linux：`hostname -I`
3. 確保電話同電腦連住**同一個 Wi-Fi**，用電話瀏覽器打開：
   ```
   http://<你電腦嘅IP>:8080
   ```

### 方法 B：單一檔案離線即開
直接將 `standalone.html` 透過 AirDrop / 電郵 / 檔案 App 傳到電話，用 Safari / Chrome 打開即可完全離線瀏覽及睇動畫。

## 注意事項（Troubleshooting）
- **PWA 安裝 / Service Worker**：iOS Safari 同 Android Chrome 需要 **HTTPS**（或 `localhost`）先至支援完整 Service Worker 離線快取安裝；用純 HTTP 區網 IP 開依然可以正常使用所有動畫教學、收藏同訓練日誌。
- **連唔到電腦 IP**：確認兩部機連緊同一個 Wi-Fi（唔係 Guest Wi-Fi / 無開 AP Isolation），以及電腦防火牆放行 port `8080`。
- **切勿喺電話輸入 `localhost:8080`**：電話嘅 `localhost` 指佢自己，必須輸入電腦嘅區網 IP（例如 `192.168.x.x:8080`）。
