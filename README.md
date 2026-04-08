# 🤖 Private AI Chat Application

A minimal full-stack AI chat web app built with Node.js/Express (backend) and vanilla HTML/CSS/JS (frontend), using the Groq LLM API.

---

## 📁 Project Structure

```
ai-chat-app/
├── backend/
│   ├── server.js          # Express server — handles API calls
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Template for environment variables
│   └── .env               # Your actual API key (NOT committed to git)
├── frontend/
│   ├── index.html         # Single-page UI
│   ├── style.css          # Styling
│   └── script.js          # Frontend logic (fetch, DOM)
├── .gitignore
└── README.md
```

---

## ⚙️ How to Install and Run Locally

### 1. Prerequisites
- [Node.js](https://nodejs.org/) — version 18 or higher
- A free Groq API key from [https://console.groq.com](https://console.groq.com)

### 2. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd ai-chat-app
```

### 3. Set up the backend
```bash
cd backend
npm install
```

### 4. Create your `.env` file
```bash
cp .env.example .env
```

Open `.env` and replace the placeholder with your real Groq API key:
```
GROQ_API_KEY=your_actual_key_here
```

### 5. Start the backend server
```bash
node server.js
```
You should see: `✅ Server running at http://localhost:3000`

### 6. Open the frontend
Open a new terminal tab. Open `frontend/index.html` in your browser:
- Double-click `index.html` directly, OR
- Use the VS Code **Live Server** extension for best results

### 7. Chat!
Type a message and press **Enter** or click **Send**.

---

## 🔐 Security Note
The `.env` file is listed in `.gitignore` and will **never** be committed to GitHub. This keeps your API key private.

---

## 🛠️ Technologies Used
- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **AI Model**: LLaMA 3 via Groq API
- **Security**: dotenv for environment variable management
