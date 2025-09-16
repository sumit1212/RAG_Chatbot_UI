# Personal RAG Bot – React UI

This is a **ChatGPT-like UI** built with **React + TailwindCSS** that interacts with a FastAPI backend RAG Bot.  
It supports:
- Time-based greetings (morning/afternoon/evening)
- Chat sidebar with history & delete option
- Auto-scroll & chat bubbles
- "🤔 Bot is thinking..." loader
- Disabled send button while answering
- Easy extension for file upload

---

## 🚀 Tech Stack
- **React** (Vite)
- **TailwindCSS** (styling)
- **Axios** (API requests)
- **React Icons** (icons)

---

## ⚙️ Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/your-username/personal-rag-bot-ui.git
cd personal-rag-bot-ui

Install dependencies:
npm install

Start development server:
npm run dev
The app will run at 👉 http://localhost:5173

✨ Features:
💬 Persistent chat history (per question)
🗑️ Delete old chats
👋 Time-based greetings
🚫 Prevents spamming during bot response
🎨 Clean, ChatGPT-like design

🛠️ Future Improvements:
📄 File upload for RAG context
🧑‍🤝‍🧑 Multi-user sessions
💾 Save history in localStorage