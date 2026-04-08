// ============================================
// script.js — AI Chat Frontend Logic
// ============================================

const messagesEl = document.getElementById("messages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");
const charCountEl = document.getElementById("charCount");

// The backend URL — matches our server.js
const API_URL = "http://localhost:3000/chat";

// ---- Auto-resize textarea as user types ----
userInput.addEventListener("input", () => {
  // Reset height so shrinking works
  userInput.style.height = "auto";
  userInput.style.height = Math.min(userInput.scrollHeight, 150) + "px";

  // Update character counter
  const len = userInput.value.length;
  charCountEl.textContent = `${len} / 2000`;
  charCountEl.style.color = len > 1800 ? "#ff5f5f" : "var(--text-muted)";
});

// ---- Send on Enter (Shift+Enter = new line) ----
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault(); // Don't add a newline
    sendMessage();
  }
});

// ---- Send button click ----
sendBtn.addEventListener("click", sendMessage);

// ---- Clear button ----
clearBtn.addEventListener("click", () => {
  messagesEl.innerHTML = `
    <div class="welcome-msg">
      <p>👋 Chat cleared. Ask me anything!</p>
    </div>
  `;
});

// ============================================
// Main send function
// ============================================
async function sendMessage() {
  const text = userInput.value.trim();

  // Don't send empty messages
  if (!text) return;

  // Disable input while waiting
  setLoading(true);

  // Remove welcome message if still showing
  const welcome = messagesEl.querySelector(".welcome-msg");
  if (welcome) welcome.remove();

  // Show user's message
  appendMessage("user", text);

  // Clear input
  userInput.value = "";
  userInput.style.height = "auto";
  charCountEl.textContent = "0 / 2000";

  // Show typing indicator
  const typingId = showTyping();

  try {
    // Send message to backend
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    // Remove typing indicator
    removeTyping(typingId);

    if (!response.ok) {
      const errData = await response.json();
      showError(errData.error || "Something went wrong. Please try again.");
      return;
    }

    const data = await response.json();
    appendMessage("ai", data.reply);

  } catch (error) {
    removeTyping(typingId);
    // Network error (e.g., backend not running)
    showError("Cannot reach the server. Make sure your backend is running on port 3000.");
    console.error(error);
  } finally {
    setLoading(false);
    scrollToBottom();
  }
}

// ============================================
// Helper: append a chat bubble
// ============================================
function appendMessage(role, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", role);

  const label = document.createElement("div");
  label.classList.add("msg-label");
  label.textContent = role === "user" ? "You" : "AI";

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.textContent = text; // textContent is safe (no XSS)

  msgDiv.appendChild(label);
  msgDiv.appendChild(bubble);
  messagesEl.appendChild(msgDiv);

  scrollToBottom();
}

// ============================================
// Helper: show typing dots
// ============================================
function showTyping() {
  const id = "typing-" + Date.now();
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("message", "ai", "typing-indicator");
  typingDiv.id = id;

  const label = document.createElement("div");
  label.classList.add("msg-label");
  label.textContent = "AI";

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';

  typingDiv.appendChild(label);
  typingDiv.appendChild(bubble);
  messagesEl.appendChild(typingDiv);
  scrollToBottom();

  return id;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// ============================================
// Helper: show error in chat
// ============================================
function showError(msg) {
  const errDiv = document.createElement("div");
  errDiv.classList.add("error-msg");
  errDiv.textContent = "⚠️ " + msg;
  messagesEl.appendChild(errDiv);
  scrollToBottom();
}

// ============================================
// Helper: disable/enable UI during loading
// ============================================
function setLoading(isLoading) {
  sendBtn.disabled = isLoading;
  userInput.disabled = isLoading;
  sendBtn.textContent = isLoading ? "..." : "Send →";
}

// ============================================
// Helper: scroll to the bottom
// ============================================
function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
