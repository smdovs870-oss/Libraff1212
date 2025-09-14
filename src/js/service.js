export async function getAllBooks() {
    try {
        const res = await fetch("https://libraffdata-fymg.onrender.com/books");
        if (!res.ok) throw new Error("Failed to fetch books");
        return await res.json();
    } catch (err) {
        console.error("getAllBooks error:", err);
        return [];
    }
}

export async function getBookByID(id) {
    try {
        const res = await fetch(`https://libraffdata-fymg.onrender.com/books/${id}`);
        if (!res.ok) {
            if (res.status === 404) {
                console.error("Book not found with ID:", id);
            } else {
                throw new Error("Failed to fetch book by ID");
            }
            return null;
        }
        return await res.json();
    } catch (err) {
        console.error("getBookByID error:", err);
        return null;
    }
}

export async function getAllAuthors() {
    try {
        const books = await getAllBooks();
        const authors = new Set(books.map(book => book.author).filter(Boolean));
        const sortedAuthors = Array.from(authors).sort((a, b) => a.localeCompare(b, 'az'));
        return sortedAuthors;
    } catch (err) {
        console.error("getAllAuthors error:", err);
        return [];
    }
}

