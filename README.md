# 📝 MultiStepForm

一個使用 **React 18**、**Vite**、**MUI**、**Zustand** 與 **Yup** 建立的多步驟表單 (Multi Step Form) 範例專案。  
支援多步驟表單切換、表單驗證、全域狀態管理，適合做會員註冊、問卷調查或資料收集流程。

---

## 🚀 技術棧 (Tech Stack)

- **React 18** – 前端框架  
- **Vite 6** – 開發與建置工具  
- **MUI 7** – UI 元件庫 (Material UI)  
- **Yup 1.7** – 表單驗證  
- **Zustand 5** – 輕量級狀態管理  
- **ESLint 9** – 程式碼風格檢查  
- **Emotion** – CSS-in-JS 樣式  

---

## 📂 專案結構 (Project Structure)

```bash
MultiStepForm/
├── src/
│   ├── components/    # 表單元件 (Step1, Step2, Step3, ...)
│   ├── hooks/         # 自訂 hook
│   ├── store/         # Zustand 狀態管理
│   ├── utils/         # 驗證、工具方法 (含 Yup schemas)
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
└── vite.config.js

⚡ 安裝與執行 (Installation & Run)
git clone https://github.com/yourname/MultiStepForm.git

2. 安裝套件
cd MultiStepForm

3. 啟動開發伺服器
npm install

4. 打包專案
npm run build