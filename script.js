const API_URL = "https://jsonplaceholder.typicode.com/users";

const usersBody = document.getElementById("usersBody");
const statusMessage = document.getElementById("statusMessage");
const searchInput = document.getElementById("searchInput");

let users = [];

// Fetch users on page load
document.addEventListener("DOMContentLoaded", fetchUsers);

async function fetchUsers() {
  try {
    statusMessage.textContent = "Loading users...";
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    users = await response.json();
    statusMessage.textContent = "";
    renderUsers(users);

  } catch (error) {
    statusMessage.textContent = "Error loading users. Please try again.";
  }
}

// Render users in table
function renderUsers(usersList) {
  usersBody.innerHTML = "";

  usersList.forEach(user => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>${user.company?.name || "N/A"}</td>
    `;

    usersBody.appendChild(row);
  });
}

// Search filter
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm)
  );
  renderUsers(filteredUsers);
});


