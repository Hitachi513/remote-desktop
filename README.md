# 遠端桌面（Remote Desk）官方網站

這是「遠端桌面」的靜態官網，使用純 HTML／CSS／JavaScript，無任何建置步驟與第三方依賴，直接由 GitHub Pages 從 `main` 分支根目錄發佈。

**線上網址：** https://hitachi513.github.io/remote-desktop/

## 網站內容

- **首頁介紹**：是什麼、能做什麼（手機橫向觸控板＋快捷鍵面板、電腦瀏覽器整頁直接控制、中文輸入、60 fps 目標、Tailscale 探索與外出連線）。
- **功能特色**：六張功能卡片與操作方式比較、完整手勢對照表（含 Windows 被控端對應說明）。
- **使用教學**：macOS／Windows 分頁、四個步驟、可一鍵複製的指令（會依瀏覽器作業系統自動切到對應分頁）。
- **安全機制**：沒有免密碼通道、密碼只存在被控端、訪客配對碼、防暴力嘗試、連線加密說明。
- **免費下載**：`downloads/remote-desktop-v0.6.0.zip`（約 108 KB，同一份壓縮檔同時包含 macOS 與 Windows 被控端、控制器網頁與完整 `README.md`），附檔案大小與 SHA-256。
- **常見問題**：8 題 FAQ。

## 檔案結構

```
.
├── index.html                              單頁官網
├── style.css                               深色主題樣式與響應式版面
├── app.js                                  分頁、複製、FAQ、捲動進場、下載提示
├── favicon.svg                             網站圖示
├── assets/
│   ├── desktop-direct.png                  電腦瀏覽器整頁直接控制截圖
│   ├── phone-controller.png                手機橫向控制器截圖
│   └── home-discovery.png                  主畫面 Tailscale 探索截圖（示意）
└── downloads/
    ├── remote-desktop-v0.6.0.zip           跨平台下載檔（macOS＋Windows）
    └── remote-desktop-v0.6.0.zip.sha256    SHA-256 校驗檔
```

## 本機預覽

```sh
python3 -m http.server 8080
# 打開 http://127.0.0.1:8080/
```

或直接用瀏覽器開 `index.html`。

## 部署

推送到 `main` 分支後，GitHub Pages 會自動從根目錄發佈（`.nojekyll` 讓檔案原樣提供）。所有資源都使用相對路徑，因此放在 `/<repo>/` 子路徑下也能正常運作。

## 更新下載檔

1. 替換 `downloads/` 內的 ZIP 與 `.sha256`（或改用新版本檔名）。
2. 更新 `index.html` 內所有 `href`／`download` 檔名、`大小` 與 `SHA-256` 文字，以及 `app.js` 不需要更動。
3. 推送後即可在線上網站下載新檔。
