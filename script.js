
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("done"), 500);
});

$("#year").textContent = new Date().getFullYear();

$("#menuBtn").addEventListener("click", () => {
  $("#navLinks").classList.toggle("open");
});

$$("#navLinks a").forEach(link => {
  link.addEventListener("click", () => $("#navLinks").classList.remove("open"));
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(el => observer.observe(el));

// Workspace launcher
const panels = {
  assistant: ["assistantPanel", "AD Assistant"],
  calculator: ["calculatorPanel", "Scientific Calculator"],
  cgpa: ["cgpaPanel", "CGPA Calculator"],
  typing: ["typingPanel", "Typing Speed Test"]
};

$$("[data-tool]").forEach(button => {
  button.addEventListener("click", () => {
    const [panelId, title] = panels[button.dataset.tool];
    $("#workspace").classList.add("open");
    $("#workspaceTitle").textContent = title;
    $$(".tool-panel").forEach(panel => panel.classList.remove("active"));
    $("#" + panelId).classList.add("active");
    $("#workspace").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

$("#closeWorkspace").addEventListener("click", () => {
  $("#workspace").classList.remove("open");
});

// Offline AD Assistant
const chatMessages = $("#chatMessages");

function addMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = "message " + (type === "user" ? "user-message" : "bot-message");
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function assistantReply(message) {
  const q = message.toLowerCase().trim();

  if (/^(hi|hello|hey|hii|namaste)\b/.test(q)) {
    return "Hey! Welcome. I'm AD Assistant. Ask me about C, HTML, CSS, JavaScript, basic maths or web development.";
  }
  if (q.includes("what can you do") || q.includes("features")) {
    return "I can help you with:\n• C programming basics and examples\n• HTML, CSS and JavaScript concepts\n• Debugging common beginner errors\n• Study tips and programming roadmaps\n• Basic maths and formulas\n\nI'm an offline assistant, so my answers come from built-in knowledge rather than a live AI model.";
  }
  if (q.includes("c programming") || q.includes("learn c") || q.includes("start c")) {
    return "C Programming beginner roadmap:\n\n1. Introduction and structure of a C program\n2. Variables and data types\n3. Input/output: printf() and scanf()\n4. Operators\n5. if, else and switch\n6. Loops: for, while, do-while\n7. Arrays and strings\n8. Functions\n9. Pointers\n10. Structures and file handling\n\nStart with a small program:\n\n#include <stdio.h>\nint main() {\n    printf(\"Hello World\");\n    return 0;\n}";
  }
  if (q.includes("hello world") || q.includes("first c program")) {
    return "Here is your first C program:\n\n#include <stdio.h>\nint main() {\n    printf(\"Hello, World!\");\n    return 0;\n}\n\nSave it as first.c, compile it with a C compiler and run the program.";
  }
  if (q.includes("html")) {
    return "HTML stands for HyperText Markup Language. It gives a webpage its structure.\n\nExample:\n\n<h1>Hello World</h1>\n<p>This is my first webpage.</p>\n\nUseful tags: h1-h6, p, a, img, div, section, button and form.";
  }
  if (q.includes("css")) {
    return "CSS means Cascading Style Sheets. It controls the appearance of webpages: colors, spacing, layouts, fonts and animations.\n\nExample:\n\nh1 {\n  color: white;\n  font-size: 32px;\n}\n\nLearn selectors, box model, Flexbox, Grid and responsive media queries.";
  }
  if (q.includes("javascript") || q.includes(" js ")) {
    return "JavaScript makes websites interactive.\n\nExample:\n\nconst button = document.querySelector('button');\nbutton.addEventListener('click', () => {\n  alert('Hello!');\n});\n\nLearn variables, functions, arrays, objects, DOM and events.";
  }
  if (q.includes("python")) {
    return "Python is a high-level programming language known for readable syntax.\n\nExample:\n\nname = input('Your name: ')\nprint('Hello', name)\n\nStart with variables, conditions, loops, functions, lists and dictionaries.";
  }
  if (q.includes("debug") || q.includes("error") || q.includes("bug")) {
    return "Let's debug it step by step:\n\n1. Read the exact error message.\n2. Check the line number mentioned.\n3. Check spelling, brackets, semicolons and quotation marks.\n4. Verify file names and paths.\n5. Run the code again.\n\nPaste your code and exact error in a future AI-enabled version for deeper analysis.";
  }
  if (q.includes("website") || q.includes("web development")) {
    return "A beginner web development path:\n\n1. HTML — structure\n2. CSS — design and responsive layouts\n3. JavaScript — interactions\n4. Git and GitHub — version control\n5. Hosting — publish your website\n6. Build projects and improve them.";
  }
  if (q.includes("formula") || q.includes("math")) {
    return "I can help with basic maths concepts. Try the Scientific Calculator in this portfolio for calculations, trigonometry, square roots and logarithms.";
  }
  if (q.includes("who are you") || q.includes("your name")) {
    return "I'm AD Assistant, a locally running programming and learning helper built into Aditya Yadav's portfolio.";
  }
  if (q.includes("thank")) {
    return "You're welcome! Keep learning and keep building. ✦";
  }
  if (q.includes("aditya")) {
    return "Aditya Yadav is the developer behind this portfolio. He is a BTech CSE student who enjoys learning programming and building projects.";
  }
  return "I don't have a built-in answer for that yet. Try asking me about C programming, HTML, CSS, JavaScript, Python, web development or debugging. Remember, I'm an offline assistant, not a live generative AI.";
}

function sendChat(text) {
  const value = text.trim();
  if (!value) return;
  addMessage(value, "user");
  $("#chatInput").value = "";
  setTimeout(() => addMessage(assistantReply(value), "bot"), 350);
}

$("#chatForm").addEventListener("submit", e => {
  e.preventDefault();
  sendChat($("#chatInput").value);
});

$$("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => sendChat(button.dataset.prompt));
});

$("#clearChat").addEventListener("click", () => {
  chatMessages.innerHTML = "";
  addMessage("New conversation started. What would you like to learn today?", "bot");
});

// Scientific calculator
let calcExpression = "";
const display = $("#calcDisplay");
const history = $("#calcHistory");

function updateCalc() {
  display.value = calcExpression || "0";
}

$$("[data-value]").forEach(button => {
  button.addEventListener("click", () => {
    calcExpression += button.dataset.value;
    updateCalc();
  });
});

$$("[data-calc]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.calc;
    if (action === "clear") {
      calcExpression = "";
      history.textContent = "";
      updateCalc();
    }
    if (action === "back") {
      calcExpression = calcExpression.slice(0, -1);
      updateCalc();
    }
    if (action === "equals") calculate();
  });
});

function calculate() {
  if (!calcExpression) return;
  try {
    let expression = calcExpression
      .replaceAll("×", "*")
      .replaceAll("÷", "/")
      .replaceAll("π", "Math.PI")
      .replace(/\bsin\(/g, "Math.sin(Math.PI/180*")
      .replace(/\bcos\(/g, "Math.cos(Math.PI/180*")
      .replace(/\btan\(/g, "Math.tan(Math.PI/180*")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\blog\(/g, "Math.log10(")
      .replace(/\^/g, "**")
      .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

    if (!/^[0-9+\-*/().\sA-Za-z]*$/.test(expression) ||
        /[^0-9+\-*/().\sA-Za-z]/.test(expression) ||
        !/^(?:(?:Math\.(?:PI|sin|cos|tan|sqrt|log10)|[0-9+\-*/().\s])*)$/.test(expression)) {
      throw new Error("Invalid expression");
    }

    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    history.textContent = calcExpression + " =";
    calcExpression = String(Number(result.toFixed(10)));
    updateCalc();
  } catch {
    history.textContent = "Invalid expression";
    calcExpression = "";
    display.value = "Error";
  }
}

// CGPA calculator
$("#calculateCgpa").addEventListener("click", () => {
  const fields = $$("#cgpaInputs input");
  const values = fields.map(input => input.value.trim()).filter(v => v !== "");

  if (!values.length) {
    $("#cgpaResult").textContent = "Enter at least one semester GPA.";
    return;
  }

  const numbers = values.map(Number);
  if (numbers.some(n => !Number.isFinite(n) || n < 0 || n > 10)) {
    $("#cgpaResult").textContent = "Please enter valid GPAs between 0 and 10.";
    return;
  }

  const average = numbers.reduce((a, b) => a + b, 0) / numbers.length;
  $("#cgpaResult").textContent = "Your average CGPA: " + average.toFixed(2) + " / 10";
});

// Typing speed test
const sample = "Great things are built one small step at a time. Keep learning, stay curious, and turn your ideas into real projects.";
let timeLeft = 60;
let typingTimer = null;
let typingActive = false;
let typingStart = 0;

function resetTyping() {
  clearInterval(typingTimer);
  typingActive = false;
  timeLeft = 60;
  $("#typingTime").textContent = "60";
  $("#typingWpm").textContent = "0";
  $("#typingAccuracy").textContent = "100%";
  $("#typingPrompt").textContent = sample;
  $("#typingInput").value = "";
  $("#typingInput").disabled = true;
  $("#typingResult").textContent = "";
  $("#startTyping").disabled = false;
}

function updateTypingStats() {
  const typed = $("#typingInput").value;
  const elapsed = Math.max(1, (Date.now() - typingStart) / 60000);
  const words = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  const wpm = Math.round(words / elapsed);

  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === sample[i]) correct++;
  }
  const accuracy = typed.length ? Math.round(correct / typed.length * 100) : 100;

  $("#typingWpm").textContent = wpm;
  $("#typingAccuracy").textContent = accuracy + "%";
}

$("#startTyping").addEventListener("click", () => {
  resetTyping();
  typingActive = true;
  typingStart = Date.now();
  $("#typingInput").disabled = false;
  $("#typingInput").focus();
  $("#startTyping").disabled = true;

  typingTimer = setInterval(() => {
    timeLeft--;
    $("#typingTime").textContent = timeLeft;
    updateTypingStats();
    if (timeLeft <= 0) finishTyping();
  }, 1000);
});

$("#typingInput").addEventListener("input", () => {
  if (!typingActive) return;
  updateTypingStats();
  if ($("#typingInput").value.length >= sample.length) finishTyping();
});

function finishTyping() {
  clearInterval(typingTimer);
  typingActive = false;
  $("#typingInput").disabled = true;
  $("#startTyping").disabled = false;
  updateTypingStats();
  $("#typingResult").textContent = "Test complete! Your final typing speed is " + $("#typingWpm").textContent + " WPM.";
}

$("#resetTyping").addEventListener("click", resetTyping);
resetTyping();


// Subtle interactive 3D tilt for the personal profile card
const profileCard = document.querySelector("#profileCard");
const profileCardWrap = document.querySelector("#profileCardWrap");

if (profileCard && profileCardWrap && window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  profileCardWrap.addEventListener("pointermove", event => {
    const rect = profileCardWrap.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 13;
    const rotateX = (0.5 - y) * 11;
    profileCard.style.setProperty("--tilt-x", rotateX.toFixed(2) + "deg");
    profileCard.style.setProperty("--tilt-y", rotateY.toFixed(2) + "deg");
  });
  profileCardWrap.addEventListener("pointerleave", () => {
    profileCard.style.setProperty("--tilt-x", "0deg");
    profileCard.style.setProperty("--tilt-y", "0deg");
  });
}
