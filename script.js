const API = "http://localhost:3000/api";

async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (res.ok) {
    alert(data.message);
    document.getElementById("auth").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadBooks();
  } else {
    alert(data.message);
  }
}

async function register() {
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  alert(data.message);
}

async function addBook() {
  const title = document.getElementById("bookTitle").value;
  const author = document.getElementById("bookAuthor").value;
  const year = document.getElementById("bookYear").value;

  if (!title || !author || !year) return alert("Please fill all fields");

  const res = await fetch(`${API}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, year })
  });

  const data = await res.json();
  alert(data.message);
  loadBooks();
}

async function loadBooks() {
  const res = await fetch(`${API}/books`);
  const data = await res.json();
  renderBooks(data);
}

async function searchBooks() {
  const query = document.getElementById("searchQuery").value;
  const res = await fetch(`${API}/search?query=${encodeURIComponent(query)}`);
  const data = await res.json();
  renderBooks(data);
}

function renderBooks(data) {
  const list = document.getElementById("bookList");
  list.innerHTML = "";
  data.forEach(book => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${book.title}</strong> by ${book.author} (${book.year})
      <button onclick="deleteBook('${book._id}')">Delete</button>
    `;
    list.appendChild(li);
  });
}

async function deleteBook(id) {
  const res = await fetch(`${API}/books/${id}`, {
    method: "DELETE"
  });
  const data = await res.json();
  alert(data.message);
  loadBooks();
}
