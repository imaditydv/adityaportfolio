
"use strict";

/* =========================================
   ADITYA YADAV PORTFOLIO - SCRIPT.JS
========================================= */


/* 1. MOBILE NAVIGATION */

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const opened = nav.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", String(opened));
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


/* 2. CURRENT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 3. COPY EMAIL */

const copyEmail = document.getElementById("copyEmail");
const copyFeedback = document.getElementById("copyFeedback");

if (copyEmail) {
    copyEmail.addEventListener("click", async () => {
        const email = "yaidta@gmail.com";

        try {
            await navigator.clipboard.writeText(email);

            if (copyFeedback) {
                copyFeedback.textContent = "Email address copied!";
            }
        } catch (error) {
            if (copyFeedback) {
                copyFeedback.textContent = "Please copy manually: " + email;
            }
        }
    });
}


/* 4. OFFLINE PORTFOLIO ASSISTANT */

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatWindow = document.getElementById("chatWindow");

if (chatForm && chatInput && chatWindow) {

    function addChatMessage(message, sender) {
        const item = document.createElement("div");
        item.className = "chat-message " + sender;
        item.textContent = message;

        chatWindow.appendChild(item);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function getAssistantAnswer(question) {
        const q = question.toLowerCase();

        if (/hello|hi|hey|namaste/.test(q)) {
            return "Hey! Welcome to Aditya's portfolio. What would you like to know?";
        }

        if (/who|about|yourself|aditya/.test(q)) {
            return "Aditya Yadav is a B.Tech Computer Science Engineering student interested in programming, web development and technology.";
        }

        if (/skill|technology|tech stack|know/.test(q)) {
            return "Aditya is learning HTML, CSS, JavaScript and Python. He also works with GitHub and VS Code.";
        }

        if (/project|work|portfolio/.test(q)) {
            return "Aditya has created a B.Tech PYQ website and a personal portfolio website. You can explore his projects in the Projects section.";
        }

        if (/pyq|question paper|previous year/.test(q)) {
            return "Visit Aditya's B.Tech PYQ website: https://sites.google.com/view/btecpyq/home";
        }

        if (/email|contact|mail/.test(q)) {
            return "You can contact Aditya at yaidta@gmail.com.";
        }

        if (/github|repository|code/.test(q)) {
            return "Aditya's GitHub profile: https://github.com/imaditydv";
        }

        if (/linkedin|professional/.test(q)) {
            return "Connect with Aditya on LinkedIn: https://www.linkedin.com/in/aditya-yadav-9a0614454";
        }

        if (/college|education|study|degree/.test(q)) {
            return "Aditya is pursuing B.Tech in Computer Science Engineering.";
        }

        if (/goal|future|career/.test(q)) {
            return "Aditya's goal is to become a skilled software developer and build useful projects.";
        }

        if (/thank|thanks/.test(q)) {
            return "You're welcome! Thanks for visiting Aditya's portfolio.";
        }

        return "I can help you learn about Aditya's education, skills, projects, GitHub, LinkedIn and email. Try asking about one of these topics!";
    }

    chatForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const question = chatInput.value.trim();

        if (!question) return;

        addChatMessage(question, "user");

        const answer = getAssistantAnswer(question);

        addChatMessage(answer, "bot");

        chatInput.value = "";
        chatInput.focus();
    });
}


/* 5. SCIENTIFIC CALCULATOR */

const calcDisplay = document.getElementById("calcDisplay");

if (calcDisplay) {

    function factorial(number) {
        if (!Number.isInteger(number) || number < 0 || number > 170) {
            throw new Error("Invalid factorial");
        }

        let result = 1;

        for (let i = 2; i <= number; i++) {
            result *= i;
        }

        return result;
    }

    function calculateExpression(expression) {

        let exp = expression
            .replace(/\s/g, "")
            .replace(/π/g, "pi");

        if (!exp) throw new Error("Empty expression");

        // Convert scientific functions
        exp = exp.replace(/sin\(/g, "SIN(");
        exp = exp.replace(/cos\(/g, "COS(");
        exp = exp.replace(/tan\(/g, "TAN(");
        exp = exp.replace(/sqrt\(/g, "SQRT(");
        exp = exp.replace(/log\(/g, "LOG(");

        // Replace constants and operators
        exp = exp.replace(/\bpi\b/g, "PI");
        exp = exp.replace(/\^/g, "**");

        // Convert factorial, for example 5!
        exp = exp.replace(/(\d+)!/g, "FACT($1)");

        // Allow only calculator characters and functions
        if (!/^[0-9+\-*/().A-Z_]+$/i.test(exp)) {
            throw new Error("Invalid expression");
        }

        const allowedNames =
            /^(?:(?:SIN|COS|TAN|SQRT|LOG|FACT|PI)|[0-9+\-*/().])+$/;

        if (!allowedNames.test(exp)) {
            throw new Error("Invalid expression");
        }

        const result = Function(
            "SIN", "COS", "TAN", "SQRT", "LOG", "FACT", "PI",
            '"use strict"; return (' + exp + ');'
        )(
            value => Math.sin(value * Math.PI / 180),
            value => Math.cos(value * Math.PI / 180),
            value => Math.tan(value * Math.PI / 180),
            value => Math.sqrt(value),
            value => Math.log10(value),
            factorial,
            Math.PI
        );

        if (typeof result !== "number" || !Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        return Number(result.toFixed(10)).toString();
    }

    document.querySelectorAll("[data-calc]").forEach(button => {

        button.addEventListener("click", () => {
            const key = button.dataset.calc;

            if (key === "clear") {
                calcDisplay.value = "0";
                return;
            }

            if (key === "back") {
                calcDisplay.value =
                    calcDisplay.value.length > 1
                        ? calcDisplay.value.slice(0, -1)
                        : "0";
                return;
            }

            if (key === "=") {
                try {
                    calcDisplay.value =
                        calculateExpression(calcDisplay.value);
                } catch (error) {
                    calcDisplay.value = "Error";
                }
                return;
            }

            if (calcDisplay.value === "Error") {
                calcDisplay.value = "0";
            }

            if (calcDisplay.value === "0" && /^[0-9.]$/.test(key)) {
                calcDisplay.value = key;
            } else {
                calcDisplay.value += key;
            }
        });

    });
}


/* 6. CGPA CALCULATOR */

const sgpaRows = document.getElementById("sgpaRows");
const addSemester = document.getElementById("addSemester");
const calculateCGPA = document.getElementById("calculateCGPA");
const cgpaResult = document.getElementById("cgpaResult");

if (sgpaRows && addSemester && calculateCGPA && cgpaResult) {

    addSemester.addEventListener("click", () => {

        const count = sgpaRows.querySelectorAll(".sgpa-row").length + 1;

        const row = document.createElement("div");
        row.className = "sgpa-row";

        const label = document.createElement("label");
        label.textContent = "Semester " + count + " SGPA";

        const input = document.createElement("input");
        input.className = "tool-input sgpa-input";
        input.type = "number";
        input.min = "0";
        input.max = "10";
        input.step = "0.01";
        input.placeholder = "e.g. 8.2";

        row.appendChild(label);
        row.appendChild(input);

        sgpaRows.appendChild(row);
    });

    calculateCGPA.addEventListener("click", () => {

        const inputs = [
            ...sgpaRows.querySelectorAll(".sgpa-input")
        ];

        const values = inputs.map(input => input.value.trim());

        if (values.some(value => value === "")) {
            cgpaResult.textContent = "Please enter all semester SGPA values.";
            return;
        }

        const scores = values.map(Number);

        if (scores.some(score =>
            !Number.isFinite(score) || score < 0 || score > 10
        )) {
            cgpaResult.textContent = "Enter valid SGPA between 0 and 10.";
            return;
        }

        const average =
            scores.reduce((total, score) => total + score, 0) /
            scores.length;

        cgpaResult.textContent =
            "Your Average CGPA: " + average.toFixed(2);
    });
}


/* 7. TYPING SPEED TEST */

const typingText = document.getElementById("typingText");
const typingInput = document.getElementById("typingInput");
const startTyping = document.getElementById("startTyping");
const resetTyping = document.getElementById("resetTyping");
const typingResult = document.getElementById("typingResult");

if (
    typingText &&
    typingInput &&
    startTyping &&
    resetTyping &&
    typingResult
) {

    const originalText = typingText.textContent.trim();

    let startTime = null;
    let testStarted = false;

    startTyping.addEventListener("click", () => {

        typingInput.value = "";
        typingInput.disabled = false;
        typingInput.focus();

        startTime = Date.now();
        testStarted = true;

        typingResult.textContent = "Timer started! Start typing.";
    });

    typingInput.addEventListener("input", () => {

        if (!testStarted || startTime === null) return;

        const typedText = typingInput.value;

        const elapsedMinutes =
            (Date.now() - startTime) / 60000;

        const words = typedText.trim()
            ? typedText.trim().split(/\s+/).length
            : 0;

        const wpm = elapsedMinutes > 0
            ? Math.round(words / elapsedMinutes)
            : 0;

        let correctCharacters = 0;

        for (let i = 0; i < typedText.length; i++) {
            if (typedText[i] === originalText[i]) {
                correctCharacters++;
            }
        }

        const accuracy = typedText.length > 0
            ? Math.round(
                (correctCharacters / typedText.length) * 100
            )
            : 100;

        typingResult.textContent =
            "Speed: " + wpm + " WPM | Accuracy: " +
            accuracy + "%";

        if (typedText === originalText) {
            testStarted = false;
            typingInput.disabled = true;

            typingResult.textContent += " | Test Completed!";
        }
    });

    resetTyping.addEventListener("click", () => {

        typingInput.value = "";
        typingInput.disabled = false;

        startTime = null;
        testStarted = false;

        typingResult.textContent =
            "Your typing speed will appear here.";
    });
}


/* 8. CONSOLE MESSAGE */

console.log("Aditya Yadav Portfolio loaded successfully!");
