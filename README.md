# Zuma-like Web Game / 祖瑪風格網頁遊戲

A browser-based puzzle game inspired by *Zuma*, built with **Vue 3**, **Phaser 3**, and **TypeScript**.
這是一個基於瀏覽器的益智遊戲，靈感來自 *祖瑪 (Zuma)*，使用 **Vue 3**、**Phaser 3** 和 **TypeScript** 構建。

![Game Screenshot](https://via.placeholder.com/800x600?text=Zuma-like+Game+Screenshot)

---

## 🎮 Gameplay / 遊戲玩法

Control the central shooter to fire colored marbles into the moving chain. Match **3 or more** marbles of the same color to eliminate them. Don't let the chain reach the end of the track!
控制中央發射台，將彩色珠子射入移動中的珠鍊。湊齊 **3 顆或以上** 同色珠子即可消除。千萬別讓珠鍊抵達軌道終點！

### Features / 特色
- **Core Mechanics**: Marble chain logic, collision detection, and Match-3 elimination. (核心機制：珠鍊邏輯、碰撞檢測、三消算法)
- **Smart Shooting**: Responsive aiming with trajectory indication and intelligent insertion logic. (智慧射擊：靈敏瞄準、軌跡指示與前後插入邏輯)
- **RWD UI**: Responsive layout using **Bootstrap 5**, suitable for different screen sizes. (響應式介面：使用 Bootstrap 5，適配不同螢幕)
- **Visuals**: Random colored marbles, next projectile indicator, and smooth animations. (視覺效果：隨機珠色、下一發提示、流暢動畫)

---

## 🧩 Architecture / 架構設計

This project follows a strict **Object-Oriented Programming (OOP)** structure, serving as the core of the game logic.
本專案採用嚴謹的 **物件導向編程 (OOP)** 架構，為遊戲邏輯的核心。

### 🏗️ OOP Classes (核心類別)

- **`MainScene`** (Manager):
  - **Role**: The main game controller. Orchestrates the game loop, user input, and collision resolution.
  - **角色**: 遊戲主控台。負責協調遊戲迴圈、處理輸入並解決碰撞事件。
  
- **`Marble`** (Entity):
  - **Role**: Represents a single marble. Handles visual state (rendering), movement physics, and color properties.
  - **角色**: 代表單顆珠子。處理視覺狀態、移動物理與顏色屬性。

- **`Shooter`** (Player):
  - **Role**: The player's avatar. Handles rotation arithmetic (aiming), projectile firing logic, and "Next Marble" state.
  - **角色**: 玩家控制的發射台。處理旋轉運算 (瞄準)、發射邏輯與「下一顆」狀態管理。

- **`MarbleChain`** (System):
  - **Role**: Manages the collection of active marbles. Implements the linked-list-like physics (pushing/spacing) and the Match-3 algorithms.
  - **角色**: 管理場上活動珠子的系統。實作類似鏈結串列的物理效果 (推擠/間距) 以及三消演算法。

- **`Track`** (Environment):
  - **Role**: Defines the path geometry (Splines/Curves) that marbles follow.
  - **角色**: 定義珠子移動的軌道幾何 (曲線路徑)。

### 🌐 Routing & Backend (路由與後端)

Although simple, the project demonstrates a Frontend-Backend separation:
雖然架構簡單，但本專案展示了前後端分離的設計：

- **Frontend (Vue Router)**: Single Page Application (SPA) structure managed by Vue 3.
  - `App.vue`: The main entry container (Main View).
- **Backend (Express Router)**:
  - `server/server.ts`: A lightweight Express server handling API requests (currently serving a health check route `/`).
  - **路由**: `GET /` - Returns server status (Serving as a template for future API expansion).

---

## 🚀 Getting Started / 快速開始

### Prerequisites / 前置需求
- **Node.js** (v16+) & **npm**
- OR **Docker** Desktop

### Option 1: Run with Docker (Recommended) / 使用 Docker 執行 (推薦)

No manual dependency installation needed. / 無需手動安裝依賴。

1. **Build and Run / 建置並執行**:
   ```bash
   docker-compose up --build
   ```
   
2. **Access the Game / 進入遊戲**:
   Open your browser at `http://localhost:5175`.

### Option 2: Run Locally (NPM) / 本機執行 (NPM)

1. **Clone & Install / 下載並安裝**:
   ```bash
   git clone https://github.com/yourusername/zuma-like-game.git
   cd zuma-like-game
   npm install
   ```

2. **Start Dev Server / 啟動開發伺服器**:
   ```bash
   npm run dev
   ```
   *Frontend*: `http://localhost:5173`
   *Backend*: `http://localhost:3302`

3. **Build for Production / 建置正式版**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure / 專案結構

- `src/`
    - `game/`
        - `objects/` - **OOP Classes** (Marble, Shooter, Track, MarbleChain)
        - `scenes/` - Phaser Scenes (MainScene)
    - `App.vue` - Main Vue UI Container
    - `main.ts` - Entry point & Bootstrap import
- `server/` - Express Backend
- `Dockerfile` & `docker-compose.yml` - Containerization Config

## 📄 License

MIT
