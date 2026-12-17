
# Tic Tac Toe Arena

**線上遊玩：[Tic Tac Toe Arena](https://goldsuraimu.github.io/tic-tac-toe-arena/)**

使用 Vue 3、TypeScript 和 Vite 開發的井字遊戲，玩家可以選擇不同難度，與電腦進行 3 × 3 棋盤對戰。

## 功能特色

- **難度選擇**
  - Easy：電腦優先尋找獲勝機會或阻止玩家獲勝，否則隨機落子。
  - Hard：除了獲勝與阻擋策略外，還會考慮具有戰略價值的位置。

- **先後手選擇**
  - 可以選擇由玩家先手或電腦先手。
  - 電腦先手時會自動執行落子。

- **遊戲判定**
  - 自動判斷橫向、縱向及對角線的勝利條件。
  - 棋盤填滿且沒有勝利者時，自動判定平手。
  - 已經落子的格子無法重複選擇。

- **重新開始**
  - 遊戲結束後可以重新開始。
  - 重新選擇遊戲難度及先後手。

## 使用技術

- Vue 3
- TypeScript
- Vite

## 畫面展示

### 遊戲難度選擇

![遊戲難度選擇](./docs/images/game-level.png)

### 先後手選擇

![先後手選擇](./docs/images/turn-selection.png)

### 遊戲進行畫面

![遊戲進行畫面](./docs/images/gameplay.png)

### 遊戲結束畫面

![遊戲結束畫面](./docs/images/game-result.png)

## 環境需求

- Node.js 22.x

## 安裝與執行

複製專案：

```bash
git clone https://github.com/goldsuraimu/tic-tac-toe-arena.git
```

進入專案資料夾：

```bash
cd tic-tac-toe-arena
```

安裝依賴：

```bash
npm install
```

啟動開發伺服器：

```bash
npm run dev
```

## 建置專案

建置正式版本：

```bash
npm run build
```

預覽正式建置結果：

```bash
npm run preview
```
