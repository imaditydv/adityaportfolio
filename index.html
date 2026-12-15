// Portfolio interactions
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".navbar nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const opened = nav.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", String(opened));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Copy email
const copyEmail = document.getElementById("copyEmail");
if (copyEmail) copyEmail.addEventListener("click", async () => {
  const feedback = document.getElementById("copyFeedback");
  try {
    await navigator.clipboard.writeText("yaidta@gmail.com");
    feedback.textContent = "Email address copied!";
  } catch {
    feedback.textContent = "Please copy this email: yaidta@gmail.com";
  }
});

// Simple offline portfolio assistant (not a live generative AI service)
const chatForm = document.getElementById("chatForm");
if (chatForm) {
  const chatInput = document.getElementById("chatInput");
  const chatWindow = document.getElementById("chatWindow");
  const addChat = (message, who) => {
    const item = document.createElement("div");
    item.className = `chat-message ${who}`;
    item.textContent = message;
    chatWindow.appendChild(item);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  };
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;
    addChat(question, "user");
    const q = question.toLowerCase();
    let answer = "I can help with information about Aditya's skills, projects, email, GitHub or LinkedIn. Try asking: 'What are your skills?'";
    if (/skill|technology|tech stack|know/.test(q)) answer = "Aditya is learning HTML, CSS, JavaScript and Python, and uses GitHub for version control.";
    else if (/project|pyq|website/.test(q)) answer = "Aditya has built a B.Tech PYQ website to help students access semester-wise previous-year questions. Visit it at https://sites.google.com/view/btecpyq/home";
    else if (/email|contact|mail/.test(q)) answer = "You can contact Aditya at yaidta@gmail.com.";
    else if (/github|code|repository/.test(q)) answer = "Aditya's GitHub profile is https://github.com/imaditydv";
    else if (/linkedin/.test(q)) answer = "Connect with Aditya on LinkedIn: https://www.linkedin.com/in/aditya-yadav-9a0614454";
    else if (/who|about|aditya|yourself/.test(q)) answer = "Aditya Yadav is a first-year B.Tech Computer Science Engineering student interested in technology, programming and building useful projects.";
    else if (/hello|hi|hey/.test(q)) answer = "Hey! Thanks for visiting Aditya's portfolio. What would you like to know?";
    addChat(answer, "bot");
    chatInput.value = "";
  });
}

// Scientific calculator
const calcDisplay = document.getElementById("calcDisplay");
document.querySelectorAll("[data-calc]").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.calc;
    if (key === "clear") calcDisplay.value = "0";
    else if (key === "back") calcDisplay.value = calcDisplay.value.length > 1 ? calcDisplay.value.slice(0, -1) : "0";
    else if (key === "=") {
      try {
        let expression = calcDisplay.value
          .replace(/×/g, "*").replace(/÷/g, "/")
          .replace(/\bsin\(/g, "Math.sin((Math.PI/180)*")
          .replace(/\bcos\(/g, "Math.cos((Math.PI/180)*")
          .replace(/\btan\(/g, "Math.tan((Math.PI/180)*")
          .replace(/\bsqrt\(/g, "Math.sqrt(");
        if (!/^[0-9+\-*/().\sMathPIa-z]+$/.test(expression) || /[a-z]/i.test(expression.replace(/Math|PI|sin|cos|tan|sqrt/g, ""))) throw new Error("Invalid");
        const result = Function(`"use strict"; return (${expression})`)();
        if (!Number.isFinite(result)) throw new Error("Invalid");
        calcDisplay.value = String(Number(result.toFixed(10)));
      } catch { calcDisplay.value = "Error"; }
    } else {
      if (calcDisplay.value === "0" || calcDisplay.value === "Error") calcDisplay.value = key;
      else calcDisplay.value += key;
    }
  });
});

// CGPA: simple arithmetic mean of entered semester SGPAs
const sgpaRows = document.getElementById("sgpaRows");
document.getElementById("addSemester").addEventListener("click", () => {
  const count = sgpaRows.querySelectorAll(".sgpa-row").length + 1;
  const row = document.createElement("div");
  row.className = "sgpa-row";
  const label = document.createElement("label");
  label.textContent = `Semester ${count} SGPA`;
  const input = document.createElement("input");
  input.className = "sgpa-input";
  input.type = "number"; input.min = "0"; input.max = "10"; input.step = "0.01";
  input.placeholder = "e.g. 8.2";
  row.append(label, input);
  sgpaRows.appendChild(row);
});
document.getElementById("calculateCgpa").addEventListener("click", () => {
  const inputs = [...document.querySelectorAll(".sgpa-input")];
  const values = inputs.map(input => input.value.trim()).filter(value => value !== "").map(Number);
  const result = document.getElementById("cgpaResult");
  if (!values.length || values.some(value => !Number.isFinite(value) || value < 0 || value > 10)) {
    result.textContent = "Please enter valid SGPA values from 0 to 10.";
    return;
  }
  const cgpa = values.reduce((sum, value) => sum + value, 0) / values.length;
  result.textContent = `Your estimated CGPA: ${cgpa.toFixed(2)} / 10`;
});

// Typing speed test
const typingPrompt = document.getElementById("typingPrompt");
const typingInput = document.getElementById("typingInput");
const typingTimer = document.getElementById("typingTimer");
const typingResult = document.getElementById("typingResult");
const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Learning to code takes patience practice and consistency.",
  "Small steps every day can lead to remarkable progress."
];
let remaining = 60, interval = null, testStartedAt = 0, activeSentence = sentences[0];
function finishTyping() {
  clearInterval(interval); interval = null; typingInput.disabled = true;
  const typed = typingInput.value;
  const elapsed = Math.max(1, (Date.now() - testStartedAt) / 60000);
  const words = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  let correct = 0;
  for (let i = 0; i < Math.min(typed.length, activeSentence.length); i++) if (typed[i] === activeSentence[i]) correct++;
  const accuracy = typed.length ? Math.round(correct / typed.length * 100) : 0;
  const wpm = Math.round(words / elapsed);
  typingResult.textContent = `Time finished · WPM: ${wpm} · Accuracy: ${accuracy}%`;
}
document.getElementById("startTyping").addEventListener("click", () => {
  clearInterval(interval);
  activeSentence = sentences[Math.floor(Math.random() * sentences.length)];
  typingPrompt.textContent = activeSentence;
  typingInput.value = ""; typingInput.disabled = false; typingInput.focus();
  remaining = 60; typingTimer.textContent = "60s";
  typingResult.textContent = "Test running...";
  testStartedAt = Date.now();
  interval = setInterval(() => {
    remaining--; typingTimer.textContent = `${remaining}s`;
    if (remaining <= 0) finishTyping();
  }, 1000);
});
typingInput.addEventListener("input", () => {
  if (typingInput.value.length >= activeSentence.length && interval) finishTyping();
});
