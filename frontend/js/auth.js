const API_BASE_URL = "http://localhost:5000/api";

// DOM elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginSection = document.querySelector(".login-form");
const registerSection = document.querySelector(".register-form");
const messageEl = document.getElementById("message");
const regMessageEl = document.getElementById("regMessage");
const registerLink = document.getElementById("registerLink");
const loginLink = document.getElementById("loginLink");

// Toggle between login and register forms
registerLink.addEventListener("click", (e) => {
  e.preventDefault();
  loginSection.style.display = "none";
  registerSection.style.display = "block";
});

loginLink.addEventListener("click", (e) => {
  e.preventDefault();
  registerSection.style.display = "none";
  loginSection.style.display = "block";
});

// Handle login form submission
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // Save token and redirect to dashboard
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "dashboard.html";
    } else {
      showMessage(messageEl, data.message, "error");
    }
  } catch (error) {
    showMessage(messageEl, "Server error. Please try again later.", "error");
  }
});

// Handle register form submission
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      showMessage(
        regMessageEl,
        "Registration successful! Please login.",
        "success"
      );
      registerForm.reset();

      // Switch to login form after 2 seconds
      setTimeout(() => {
        registerSection.style.display = "none";
        loginSection.style.display = "block";
      }, 2000);
    } else {
      showMessage(regMessageEl, data.message, "error");
    }
  } catch (error) {
    showMessage(regMessageEl, "Server error. Please try again later.", "error");
  }
});

// Helper function to show messages
function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `message ${type}`;

  // Clear message after 5 seconds
  setTimeout(() => {
    element.textContent = "";
    element.className = "message";
  }, 5000);
}

// Check if user is already logged in
window.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  if (token) {
    window.location.href = "dashboard.html";
  }
});
