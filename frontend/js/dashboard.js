const API_BASE_URL = "http://localhost:5000/api";

// DOM elements
const usersTable = document.getElementById("usersTable");
const messageEl = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");

// Check authentication on page load
window.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) {
    window.location.href = "index.html";
    return;
  }

  if (!user.isAdmin) {
    showMessage("Access denied. Admin privileges required.", "error");
    return;
  }

  loadUsers();
});

// Load users from API
async function loadUsers() {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      // Token expired or invalid
      logout();
      return;
    }

    const users = await response.json();

    if (response.ok) {
      populateUsersTable(users);
    } else {
      showMessage(users.message, "error");
    }
  } catch (error) {
    showMessage("Server error. Please try again later.", "error");
  }
}

// Populate users table
function populateUsersTable(users) {
  const tbody = usersTable.querySelector("tbody");
  tbody.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.email}</td>
            <td>${user.isAdmin ? "Yes" : "No"}</td>
            <td>${new Date(user.createdAt).toLocaleDateString()}</td>
            <td>
                <button class="delete-btn" data-id="${user.id}">Delete</button>
            </td>
        `;

    tbody.appendChild(row);
  });

  // Add event listeners to delete buttons
  const deleteButtons = document.querySelectorAll(".delete-btn");
  deleteButtons.forEach((button) => {
    button.addEventListener("click", handleDeleteUser);
  });
}

// Handle user deletion
async function handleDeleteUser(e) {
  const userId = e.target.getAttribute("data-id");
  const token = localStorage.getItem("token");

  if (!confirm("Are you sure you want to delete this user?")) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      showMessage(data.message, "success");
      loadUsers(); // Reload the users list
    } else {
      showMessage(data.message, "error");
    }
  } catch (error) {
    showMessage("Server error. Please try again later.", "error");
  }
}

// Handle logout
logoutBtn.addEventListener("click", logout);

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// Helper function to show messages
function showMessage(message, type) {
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;

  // Clear message after 5 seconds
  setTimeout(() => {
    messageEl.textContent = "";
    messageEl.className = "message";
  }, 5000);
}
