class Book {
    constructor(title, author, pages, read) {
        this.title = title
        this.author = author
        this.pages = pages
        this.read = read
        this.id = crypto.randomUUID()
    }

    readStatus() {
        // Change read status
        this.read = !this.read
    }
}

class Library {
    constructor() {
        this.books = []
    }

    addBooktoLibrary(title, author, pages, read) {
        //take arguments, create book from arguments, store new book object into array.
        //all books have unique id: crypto.randomUUID()
        const newBook = new Book(title, author, pages, read)
        this.books.push(newBook)
    }


    bookRead(event) {
        if (!event.target.classList.contains("read-btn")) return
        const bookId = event.target.dataset.id
        const book = this.books.find((book) => book.id === bookId)
        if (book) {
            book.readStatus()
            displayBook()
        }
    }

    removeBookfromLibrary(event) {
        if (!event.target.classList.contains("delete-btn")) return
        const bookId = event.target.dataset.id
        const index = this.books.findIndex((book) => book.id === bookId)

        if (index !== -1) {
            this.books.splice(index, 1)
        }

        displayBook()
    }
}

const myLibrary = new Library()
function displayBook() {
    const bookContainer = document.querySelector("#book-container")
    bookContainer.innerHTML = ""

    for (let book of myLibrary.books) {
        const bookCard = document.createElement('li')
        bookCard.classList.add("book-card")

        const bookTitle = document.createElement("h3")
        bookTitle.textContent = book.title

        const bookAuthor = document.createElement("h3")
        bookAuthor.textContent = "Author: " + book.author

        const bookPages = document.createElement("h3")
        bookPages.textContent = "Pages: " + book.pages

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"
        deleteBtn.dataset.id = book.id
        deleteBtn.classList.add("delete-btn")

        const readBtn = document.createElement("button")
        readBtn.textContent = book.read ? "Read" : "Not Read"
        readBtn.dataset.id = book.id
        readBtn.classList.add("read-btn")

        bookContainer.appendChild(bookCard)
        bookCard.append(deleteBtn, readBtn, bookTitle, bookAuthor, bookPages)
    }
}


const bookshelf = document.querySelector("#book-container")
const modal = document.querySelector('.modal')
const modalContent = document.querySelector('.modal-content')
const closeModalBtn = document.querySelector('.close-btn')
const openModalBtn = document.querySelector('#new-book')
const addModalBtn = document.querySelector('#add-book')

function openModal() {
    modal.style.display = 'flex'
    modalContent.style.display = 'flex'
}

function closeModal() {
    modal.style.display = 'none'
    modalContent.style.display = 'none'
}

const bookForm = document.querySelector('form')
function addBook() {
    event.preventDefault()

    const title = document.querySelector("#title").value
    const author = document.querySelector("#author").value
    const pages = document.querySelector("#pages").value
    const read = document.querySelector("#read").checked

    myLibrary.addBooktoLibrary(title, author, pages, read)
    displayBook()

    closeModal()
}

bookForm.addEventListener('submit', addBook)
openModalBtn.addEventListener('click', openModal)
closeModalBtn.addEventListener('click', closeModal)
bookshelf.addEventListener('click', (event) => myLibrary.removeBookfromLibrary(event))
bookshelf.addEventListener('click', (event) => myLibrary.bookRead(event))

myLibrary.addBooktoLibrary("Dune", "Frank Herbert", 412, true)
myLibrary.addBooktoLibrary("The Hobbit", "J.R.R. Tolkien", 295, false)
myLibrary.addBooktoLibrary("1984", "George Orwell", 328, false)
myLibrary.addBooktoLibrary("Project Hail Mary", "Andy Weir", 476, true)
myLibrary.addBooktoLibrary("Atomic Habits", "James Clear", 320, true)

displayBook()

