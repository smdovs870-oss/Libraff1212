import { getAllBooks } from "./service.js";

const books = document.getElementById("books");
const loading = document.getElementById("loading");

// Wishlist array localStorage-dən oxunsun
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

async function useFetch() {
  try {
    loading.style.display = "flex";
    const data = await getAllBooks();
    printAllBooks(data);
  } catch (err) {
    console.error("useFetch failed:", err);
  } finally {
    loading.style.display = "none";
  }
}

useFetch();

function printAllBooks(data) {
  books.innerHTML = "";
  data.forEach(book => {
    const div = document.createElement("div");
    div.className = "border p-4 rounded shadow relative";

    // ürək rəngi – əgər wishlistdədirsə qırmızı
    const isInWishlist = wishlist.some(item => item.id === book.id);
    const heartColor = isInWishlist ? "text-red-600" : "text-gray-400";

    div.innerHTML = `
      <button data-id="${book.id}" class="wishlist-btn absolute top-2 right-2">
        <svg xmlns="http://www.w3.org/2000/svg" 
             class="h-6 w-6 ${heartColor}" 
             fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.318 6.318a4.5 4.5 0 016.364 0L12 
                   7.636l1.318-1.318a4.5 4.5 0 
                   116.364 6.364L12 20.364l-7.682-7.682a4.5 
                   4.5 0 010-6.364z"/>
        </svg>
      </button>

      <img src="${book.image}" alt="${book.name}" 
           class="w-full h-48 object-cover mb-2 rounded">
      <h2 class="font-bold">${book.name}</h2>
      <p class="text-sm">${book.author || ""}</p>
      <a href="detail.html?id=${book.id}" 
         class="text-blue-500 mt-2 block">View Details</a>
    `;
    books.appendChild(div);
  });

  // bütün ürəklərə click eventi bağla
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      toggleWishlist(id, data);
    });
  });
}

function toggleWishlist(id, allBooks) {
  const book = allBooks.find(b => b.id === id);
  const index = wishlist.findIndex(item => item.id === id);

  if (index > -1) {
    // artıq var – sil
    wishlist.splice(index, 1);
  } else {
    // əlavə et
    wishlist.push(book);
  }

  // yaddaşa yaz
  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  // kartları yenilə
  printAllBooks(allBooks);
}


