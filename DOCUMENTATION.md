# Project Documentation
## Private AI System — Case Study Submission

**Project:** Minimal AI Web Chat Application  
**Name:** [Your Name]  
**Date:** [Submission Date]

---

## 1. What I Built

I built a full-stack AI chat web application consisting of:

- A **frontend** (single-page website) where users can type a message, submit it, and see the AI's response displayed in a chat bubble interface.
- A **backend** (Node.js + Express server) that receives the user's message, forwards it to the Groq LLM API, and returns the AI's reply to the frontend.

The app uses the **LLaMA 3** model hosted on Groq's free API. The frontend and backend communicate over HTTP using the `fetch()` function in JavaScript.

---

## 2. Tools and Technologies Used

| Tool / Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend — user interface and interactions |
| Node.js | Backend runtime environment |
| Express.js | Web framework for the backend server |
| dotenv | Loads environment variables from `.env` file |
| cors | Allows the frontend to talk to the backend |
| Groq API (LLaMA 3) | The AI model that generates responses |
| Git + GitHub | Version control and code sharing |
| VS Code | Code editor |

---

## 3. How LLM APIs Work (In My Own Words)

An LLM (Large Language Model) API is like a smart service you can send text to and get a text response back.

Here is how it works step by step:

1. **You send a request** — You make an HTTP POST request to the API's URL. Inside that request, you include your message (called a "prompt") and some settings like which model to use and how long the response should be.

2. **The model processes it** — The model was trained on billions of text examples. When it receives your message, it predicts the most likely continuation of the text based on patterns it learned.

3. **You receive a response** — The API sends back a JSON object. Inside it is the model's generated reply, which your app displays to the user.

The API is protected by an **API key** — a secret password that identifies who is making the request and ensures only authorized users can use it.

---

## 4. How Frontend and Backend Communicate

The frontend and backend communicate using **HTTP requests**:

1. The user types a message and clicks "Send."
2. The frontend's `script.js` uses the `fetch()` function to send a **POST request** to `http://localhost:3000/chat`. The message is sent as JSON in the request body.
3. The backend (`server.js`) receives the request, reads the message, and sends it to the Groq API.
4. The Groq API responds with the AI's reply.
5. The backend sends that reply back to the frontend as JSON.
6. The frontend reads the reply and displays it as a chat bubble.

This is called a **client-server model** — the frontend (client) asks, and the backend (server) responds.

---

## 5. How I Handled the API Key Securely

Hardcoding the API key in the source code would be dangerous because if I upload the code to GitHub, anyone could see the key and misuse it.

Instead, I used a `.env` file:

- The API key is stored in a file called `.env` in the backend folder.
- The `dotenv` library loads this file when the server starts, making the key available as `process.env.GROQ_API_KEY`.
- The `.env` file is listed in `.gitignore`, so it is **never uploaded to GitHub**.
- I included a `.env.example` file so others can see the format without exposing the real key.

---

## 6. What Prompts I Used When Asking AI Tools for Help

*(Write this section in your own words — be honest, this is for your interview)*

Example answers you can adapt:
- "Explain what Express.js is and how to create a simple POST route"
- "How do I read an API key from a .env file in Node.js?"
- "What is CORS and why do I get a CORS error?"
- "How does fetch() work in JavaScript? Show me an example with POST"
- "What does async/await mean in JavaScript?"

---

## 7. Problems I Faced and How I Solved Them

*(Write at least 2–3 real problems you actually encountered — the interviewer will ask about these)*

Example structure:

**Problem 1: CORS Error**  
When I opened the frontend in the browser and tried to send a message, I got an error in the console saying "CORS policy blocked." I searched what CORS means and learned that browsers block requests between different origins (like localhost:5500 and localhost:3000) for security. I fixed it by installing the `cors` package in Node.js and adding `app.use(cors())` in my server.

**Problem 2: API key not working**  
The server returned a 401 error. I checked and realized I had not created my `.env` file (I only had `.env.example`). Once I copied the file and added my real key, it worked.

**Problem 3: [Your own real problem here]**  
...

---

## 8. What I Learned from This Project

*(Write this yourself — the interviewer will ask!)*

Suggestions for things you genuinely may have learned:
- How HTTP requests work (GET vs POST)
- What a REST API is
- How the frontend and backend are separate programs that communicate
- Why environment variables are important for security
- How to read error messages in the browser console and terminal
- How LLMs generate text (not searching a database — predicting the next word)
- How to use npm to install packages

---

*End of Documentation*
