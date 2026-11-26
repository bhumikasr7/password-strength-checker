
const password = document.getElementById("password");
const toggle = document.getElementById("toggle");

const rules = {
    length: p => p.length >= 12,

    upper: p => /[A-Z]/.test(p),

    lower: p => /[a-z]/.test(p),

    number: p => /[0-9]/.test(p),

    special: p => /[^A-Za-z0-9]/.test(p),

    repeat: p => !/(.)\1/.test(p),

    sequence: p => {
        const s = p.toLowerCase();

        const patterns = [
            "abcdefghijklmnopqrstuvwxyz",
            "0123456789",
            "qwertyuiop",
            "asdfghjkl",
            "zxcvbnm"
        ];

        return !patterns.some(pattern => {
            for (let i = 0; i <= pattern.length - 3; i++) {
                if (s.includes(pattern.substring(i, i + 3))) {
                    return true;
                }
            }
            return false;
        });
    },

    space: p => !/\s/.test(p),

    pattern: p => !/password|admin|qwerty|welcome/i.test(p)
};

password.addEventListener("input", checkPassword);

toggle.addEventListener("click", () => {
    const hidden = password.type === "password";

    password.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "Hide" : "Show";
});

function checkPassword() {

    const p = password.value;

    let passed = 0;

    for (const name in rules) {

        const valid = rules[name](p);

        const element = document.getElementById(name);

        element.classList.toggle("valid", valid);

        if (valid) passed++;
    }

    const total = Object.keys(rules).length;
    const percentage = (passed / total) * 100;

    const fill = document.getElementById("strengthFill");
    const text = document.getElementById("strengthText");
    const warning = document.getElementById("warning");

    fill.style.width = percentage + "%";

    if (p.length === 0) {
        text.textContent = "Strength: —";
        warning.textContent = "Start typing to check your password.";
        warning.className = "";
        fill.style.width = "0%";
        return;
    }

    if (passed <= 3) {
        text.textContent = "Strength: Weak";
        fill.style.background = "#ff4d5a";
    } else if (passed <= 6) {
        text.textContent = "Strength: Medium";
        fill.style.background = "#ffb84d";
    } else if (passed <= 8) {
        text.textContent = "Strength: Strong";
        fill.style.background = "#66d98b";
    } else {
        text.textContent = "Strength: Very Strong";
        fill.style.background = "#00e5a0";
    }

    if (!rules.repeat(p)) {
        warning.textContent = "Repeated characters detected!";
        warning.className = "";
    } else if (!rules.sequence(p)) {
        warning.textContent = "Predictable sequence detected!";
        warning.className = "";
    } else if (!rules.pattern(p)) {
        warning.textContent = "Common password pattern detected!";
        warning.className = "";
    } else {
        warning.textContent = "No obvious predictable pattern detected.";
        warning.className = "good";
    }
}
