# 遠端桌面（Remote Desk）官方網站

這是「遠端桌面」的靜態官網，使用純 HTML／CSS／JavaScript，無任何建置步驟與第三方依賴，直接由 GitHub Pages 從 `main` 分支根目錄發佈。

**線上網址：** https://hitachi513.github.io/remote-desktop/

## 網站內容（v0.7.3）

- **首頁介紹**：是什麼、能做什麼（手機橫向觸控板＋快捷鍵面板、電腦瀏覽器整頁直接控制、中文輸入、60 fps 目標、Tailscale 探索與外出連線、一鍵安裝檔與專用卸載程式）。
- **功能特色**：八張功能卡片（含 macOS 安全待命／關閉螢幕仍可遠端、虛擬顯示器擷取、主機中心）與操作方式比較、完整手勢對照表（含 Windows 被控端對應說明）。
- **主機中心**：四張重點卡片與示意截圖（`assets/panel-status.png`，虛構主機名稱／IP／帳號），說明唯讀、只限本機使用，以及 macOS（本機網頁面板、「遠端桌面 面板」App、`remotedesk panel`）與 Windows（原生「遠端桌面 主機中心」桌面 App，桌面／開始功能表「遠端桌面」捷徑、系統匣常駐、關閉視窗不影響被控端）的開啟方式。
- **使用教學**：macOS／Windows 分頁、四個步驟（下載並執行安裝檔 → 開權限／開主機中心 → 設定擁有者密碼 → 開始控制與 Tailscale），含 Gatekeeper／SmartScreen 提示處理、`remotedesk` 指令、Windows 原生 App 操作與 `%LOCALAPPDATA%\RemoteDesk` 路徑。
- **安全機制**：沒有免密碼通道、密碼只存在被控端、訪客配對碼、防暴力嘗試、連線加密、密碼與 `device.json` 儲存位置說明。
- **免費下載**：三個完整安裝檔（不是壓縮檔），附檔名、大小與 SHA-256。
  - `downloads/RemoteDesk-0.7.3-macOS-arm64.pkg`（Apple 晶片，41,044,845 bytes）
  - `downloads/RemoteDesk-0.7.3-macOS-x64.pkg`（Intel Mac，42,487,741 bytes）
  - `downloads/RemoteDesk-Setup-0.7.3.exe`（Windows x64，36,022,331 bytes，含原生主機中心 App）
- **專用卸載程式（`#uninstall`）**：macOS 與 Windows 各一個雙擊即可完整移除的卸載檔，含刪除範圍、`device.json`／擁有者密碼會一併刪除的警告、Tailscale Serve `/rd` 不會被更動的說明，以及檔名、大小與 SHA-256。
  - `downloads/RemoteDesk-Uninstaller-0.7.3.pkg`（macOS，scripts-only、無 payload，5,511 bytes）
  - `downloads/RemoteDesk-Uninstaller-0.7.3.exe`（Windows，獨立 NSIS 圖形卸載程式，433,821 bytes）
  - `downloads/SHA256SUMS.txt`（五個檔案的 `shasum -a 256 -c` 校驗檔）
- **常見問題**：13 題 FAQ（含主機中心／主機狀態面板、Windows 原生 App、關閉螢幕／闔蓋的安全待命模式、安裝檔系統警告、更新、專用卸載程式與 Tailscale Serve）。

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
│   ├── home-discovery.png                  主畫面 Tailscale 探索截圖（示意）
│   └── panel-status.png                    主機狀態面板示意截圖（虛構資料）
└── downloads/
    ├── RemoteDesk-0.7.3-macOS-arm64.pkg       macOS Apple 晶片安裝檔（.pkg）
    ├── RemoteDesk-0.7.3-macOS-x64.pkg         macOS Intel 安裝檔（.pkg）
    ├── RemoteDesk-Setup-0.7.3.exe             Windows x64 安裝程式（Setup.exe，含原生主機中心 App）
    ├── RemoteDesk-Uninstaller-0.7.3.pkg       macOS 專用卸載程式（.pkg，scripts-only）
    ├── RemoteDesk-Uninstaller-0.7.3.exe       Windows 專用卸載程式（.exe）
    └── SHA256SUMS.txt                         五個檔案的 SHA-256 校驗檔
```

安裝檔與卸載程式的原始碼與建置腳本在工作區的 `installer/`（macOS 用 `installer/mac/build-mac.sh`、Windows 用 `installer/win/build-win.sh`；兩個建置腳本都會一併產生對應平台的專用卸載程式），建置產物在 `installer/dist/` 後複製到 `downloads/`。

## 本機預覽

```sh
python3 -m http.server 8080
# 打開 http://127.0.0.1:8080/
```

或直接用瀏覽器開 `index.html`。

## 部署

推送到 `main` 分支後，GitHub Pages 會自動從根目錄發佈（`.nojekyll` 讓檔案原樣提供）。所有資源都使用相對路徑，因此放在 `/<repo>/` 子路徑下也能正常運作。

## 更新版本時

1. 在 `installer/` 建置新的安裝檔與專用卸載程式（會讀 `host/server.js` 的 `VERSION`），把五個產物與新的 `SHA256SUMS.txt` 放進 `downloads/`，並移除舊版檔案（GitHub Pages 舊檔案仍可能被快取或直接連結）。
2. 更新 `index.html` 內所有 `href`／`download` 檔名、`大小`、`SHA-256`、教學內檔名與版本字樣（`v0.7.3`），含 `#uninstall` 區塊；`app.js` 不需要更動。
3. 若面板畫面有改版，重新產生示意截圖 `assets/panel-status.png`（只使用虛構主機名稱、IP、帳號）。
4. 用無頭 Chrome 檢查桌面／手機版面沒有橫向溢出、錨點都存在、`#download` 與 `#uninstall` 的下載連結回 200 且大小與頁面標示一致。
5. 推送後即可在線上網站下載新檔；`shasum -a 256 -c SHA256SUMS.txt` 應全部 OK。
