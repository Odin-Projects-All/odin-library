const myLibrary = []

function Book(pages, title, read, author) {
    this.author = author
    this.pages = pages
    this.title = title
    this.read = read
    this.id = crypto.randomUUID()
}

Book.prototype.toggleRead = function() {
    this.read = !this.read
}

function addBookToLibrary(pages, title, read, author) {
    myLibrary.push(new Book(pages, title, read, author))
}

function removeBookFromLibrary(id) {
    const index = myLibrary.findIndex((book) => book.id === id)
    if (index !== -1) {
        myLibrary.splice(index, 1)
    }
    displayBook()
}

const bookshelf = document.querySelector("#book-container")
const modal = document.querySelector(".modal")
const modalContent = document.querySelector(".modal-content")
const closeModalBtn = document.querySelector(".close-btn")
const openModalBtn = document.querySelector("#new-book")
const bookForm = document.querySelector("form")

function displayBook() {
    bookshelf.innerHTML = ""

    myLibrary.forEach((book) => {
        const card = document.createElement("li")
        card.classList.add("book-card")

        const cardTitle = document.createElement("h3")
        cardTitle.textContent = book.title

        const cardAuthor = document.createElement("h3")
        cardAuthor.textContent = `Author: ${book.author}`

        const cardPages = document.createElement("h3")
        cardPages.textContent = `Pages: ${book.pages}`

        const readBtn = document.createElement("button")
        readBtn.classList.add("read-btn")
        readBtn.textContent = book.read ? "Read" : "Unread"
        readBtn.addEventListener("click", () => {
            book.toggleRead()
            readBtn.textContent = book.read ? "Read" : "Unread"
        })

        const deleteBtn = document.createElement("button")
        deleteBtn.classList.add("delete-btn")
        deleteBtn.textContent = "Delete"
        deleteBtn.addEventListener("click", () => {
            removeBookFromLibrary(book.id)
        })

        card.append(deleteBtn, readBtn, cardTitle, cardAuthor, cardPages)
        bookshelf.appendChild(card)
    })
}

function openModal() {
    modal.style.display = "flex"
    modalContent.style.display = "flex"
}

function closeModal() {
    modal.style.display = "none"
    modalContent.style.display = "none"
}

function addBook(event) {
    event.preventDefault()

    const title = document.querySelector("#title").value
    const author = document.querySelector("#author").value
    const pages = document.querySelector("#pages").value
    const read = document.querySelector("#read").checked

    addBookToLibrary(pages, title, read, author)
    displayBook()
    bookForm.reset()
    closeModal()
}

bookForm.addEventListener("submit", addBook)
openModalBtn.addEventListener("click", openModal)
closeModalBtn.addEventListener("click", closeModal)

addBookToLibrary(328, "1984", true, "George Orwell")
addBookToLibrary(281, "To Kill a Mockingbird", true, "Harper Lee")
addBookToLibrary(310, "The Hobbit", false, "J.R.R. Tolkien")
addBookToLibrary(499, "Thinking, Fast and Slow", false, "Daniel Kahneman")
addBookToLibrary(288, "The Glass Castle", true, "Jeannette Walls")
addBookToLibrary(1276, "The Count of Monte Cristo", false, "Alexandre Dumas")
addBookToLibrary(688, "Dune", true, "Frank Herbert")
addBookToLibrary(208, "Fahrenheit 451", false, "Ray Bradbury")

displayBook()