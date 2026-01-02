// Greeting + Date
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
const date = new Date().toDateString();

let message = "Good Evening";
if (hour < 12) message = "Good Morning";
else if (hour < 18) message = "Good Afternoon";

if (greeting) {
    greeting.textContent = `${message}! Today is ${date}`;
}

// Cart
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById("cartCount").textContent = cartCount;
}

// Form validation
function validateForm() {
    const email = document.getElementById("email").value;
    if (!email.includes("@")) {
        alert("Please enter a valid email address");
        return false;
    }
    alert("Message sent successfully!");
    return true;
}

// Theme toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
}
