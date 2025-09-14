import { getAllBooks } from "./service.js";

const tbody = document.querySelector("tbody");
const container = document.querySelector(".container");
const BASE_URL = "https://libraffdata-fymg.onrender.com";

const createBtn = document.createElement("button");
createBtn.textContent = "Create New Book";
createBtn.className = "mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700";
createBtn.addEventListener("click", openCreateForm);
container.prepend(createBtn);

async function fetchData() {
  try {
    const books = await getAllBooks();
    renderTable(books);
  } catch {
    tbody.innerHTML = `<tr><td colspan="6" class="p-3 text-center">Failed to load data</td></tr>`;
  }
}

function renderTable(books) {
  tbody.innerHTML = "";
  if (!books || books.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-3 text-center">No books found</td></tr>`;
    return;
  }
  books.forEach(book => {
    tbody.innerHTML += `
      <tr class="border-b border-gray-300 dark:border-gray-600">
        <td class="p-3">${book.id || "-"}</td>
        <td class="p-3 flex items-center gap-2">
          ${book.image ? `<img src="${book.image}" alt="${book.name}" class="w-10 h-10 object-cover rounded"/>` : ""}
          <span>${book.name || "-"}</span>
        </td>
        <td class="p-3">${book.genre || "-"}</td>
        <td class="p-3 text-right">${book.price ? `$${book.price}` : "-"}</td>
        <td class="p-3 text-right">${book.language || "-"}</td>
        <td class="p-3 flex gap-2">
          <button class="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700" onclick="editBook(${book.id})">Edit</button>
          <button class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700" onclick="deleteBook(${book.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// teze kita b yaeadmaq
async function openCreateForm() {
  const { value: formValues } = await Swal.fire({
    title: "Create New Book",
    html: `
      <input id="swal-name" class="swal2-input" placeholder="Book Name">
      <input id="swal-genre" class="swal2-input" placeholder="Genre">
      <input id="swal-price" class="swal2-input" type="number" placeholder="Price">
      <input id="swal-language" class="swal2-input" placeholder="Language">
      <input id="swal-image" class="swal2-input" placeholder="Image URL">
    `,
    focusConfirm: false,
    showCancelButton: true,
    preConfirm: () => ({
      name: document.getElementById("swal-name").value.trim(),
      genre: document.getElementById("swal-genre").value.trim(),
      price: parseFloat(document.getElementById("swal-price").value),
      language: document.getElementById("swal-language").value.trim(),
      image: document.getElementById("swal-image").value.trim()
    })
  });

  if (!formValues || !formValues.name || !formValues.genre) {
    Swal.fire("Error", "Name and genre are required!", "error");
    return;
  }

  await createNewBook(formValues);
  fetchData();
}

async function createNewBook(newBook) {
  try {
    const res = await fetch(`${BASE_URL}/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook)
    });
    if (!res.ok) throw new Error("Failed to create book");
    Swal.fire("Success!", "Book created!", "success");
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  }
}

// duzeltmek 
window.editBook = async id => {
  try {
    const res = await fetch(`${BASE_URL}/books/${id}`);
    if (!res.ok) throw new Error("Failed to fetch book data");
    const book = await res.json();

    const { value: formValues } = await Swal.fire({
      title: "Edit Book",
      html: `
        <input id="swal-name" class="swal2-input" placeholder="Book Name" value="${book.name || ""}">
        <input id="swal-genre" class="swal2-input" placeholder="Genre" value="${book.genre || ""}">
        <input id="swal-price" class="swal2-input" type="number" placeholder="Price" value="${book.price || ""}">
        <input id="swal-language" class="swal2-input" placeholder="Language" value="${book.language || ""}">
        <input id="swal-image" class="swal2-input" placeholder="Image URL" value="${book.image || ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      preConfirm: () => ({
        name: document.getElementById("swal-name").value.trim(),
        genre: document.getElementById("swal-genre").value.trim(),
        price: parseFloat(document.getElementById("swal-price").value),
        language: document.getElementById("swal-language").value.trim(),
        image: document.getElementById("swal-image").value.trim()
      })
    });

    if (!formValues || !formValues.name || !formValues.genre) {
      Swal.fire("Error", "Name and genre are required!", "error");
      return;
    }

    await updateBook(id, formValues);
    fetchData();
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  }
};

async function updateBook(id, updatedBook) {
  try {
    const res = await fetch(`${BASE_URL}/books/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedBook)
    });
    if (!res.ok) throw new Error("Failed to update book");
    Swal.fire("Success!", "Book updated!", "success");
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  }
}

//  silmek
window.deleteBook = async id => {
  const first = await Swal.fire({ title: "Əminsən qardaş??", showCancelButton: true, confirmButtonColor: "#d33" });
  if (!first.isConfirmed) return;
  const second = await Swal.fire({ title: "Doğrudan əminsən?", showCancelButton: true, confirmButtonColor: "#d33" });
  if (!second.isConfirmed) return;
  const third = await Swal.fire({ title: "Yenə də silmək istəyirsən?", showCancelButton: true, confirmButtonColor: "#d33" });
  if (!third.isConfirmed) return;

  try {
    const res = await fetch(`${BASE_URL}/books/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete book");
    Swal.fire("Silindi!", "Kitab silindi.", "success");
    fetchData();
  } catch {
    Swal.fire("Xəta", "Kitabı silmək alınmadı", "error");
  }
};

fetchData();
