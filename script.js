// Toggle Login Sidebar
const loginToggle = document.getElementById("loginToggle");
const loginSidebar = document.getElementById("loginSidebar");
const closeLoginSidebar = document.getElementById("closeLoginSidebar");

// Toggle Register Sidebar
const registerToggle = document.getElementById("registerToggle");
const registerSidebar = document.getElementById("registerSidebar");
const closeRegisterSidebar = document.getElementById("closeRegisterSidebar");

// Open/Close Login Sidebar
loginToggle.addEventListener("click", (e) => {
    e.preventDefault();
    loginSidebar.classList.add("active");
});

closeLoginSidebar.addEventListener("click", () => {
    loginSidebar.classList.remove("active");
});

// Open/Close Register Sidebar
registerToggle.addEventListener("click", (e) => {
    e.preventDefault();
    registerSidebar.classList.add("active");
});

closeRegisterSidebar.addEventListener("click", () => {
    registerSidebar.classList.remove("active");
});

// Registration Form Submission
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert(" Thank you for registering,Your registration is Successful, From now onwards You are student of NS cricket coaching club,Kindly check your mail for Club ID Card");
    registerSidebar.classList.remove("active");
    this.reset();
});

// Login Form Submission
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Login successful!");
    loginSidebar.classList.remove("active");
    this.reset();
});