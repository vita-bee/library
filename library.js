const myLibrary = [];

function Book(id, title, author, pages, isRead, notes) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
  this.notes = notes;
  this.info = function () {
    if (this.isRead == true)
      return `${this.title} by ${this.author}, ${this.pages} pages, read`;
    else
      return `${this.title} by ${this.author}, ${this.pages} pages, not read yet`;
  };
}

function addBookToLibrary(title, author, pages, isRead, notes) {
  // create a book then store it in the array
  const id = crypto.randomUUID();
  const newBook = new Book(id, title, author, pages, isRead, notes);
  myLibrary.push(newBook);
}

function removeBookFromLibrary(bookId) {
  let indexToRemove = myLibrary.findIndex((book) => book.id === bookId);
  console.log("index to remove:", indexToRemove);
  if (indexToRemove !== -1) {
    myLibrary.splice(indexToRemove, 1);
  }
}

Book.prototype.toggleIsRead = function () {
  this.isRead = !this.isRead;
};

function bookToggleIsRead(bookId) {
  let indexToToggle = myLibrary.findIndex((book) => book.id === bookId);
  console.log("index to toggle:", indexToToggle);
  if (indexToToggle !== -1) {
    myLibrary[indexToToggle].toggleIsRead();
  }
}

function displayLibrary(libArray) {
  libArray.forEach((book) => {
    console.log(book.title);
    displayCard(book);
  });
}

function displayCard(book) {
  const headerTitle = "Title: ";
  const headerAuthor = "Author: ";
  const headerPages = "Pages: ";
  const headerNotes = "Notes: ";
  const libraryCardsDiv = document.getElementById("libraryCards");

  console.log(book.title);

  const cardDiv = document.createElement("div");
  cardDiv.classList.add("card");
  cardDiv.dataset.bookId = book.id; //set the book id as a data attribute so this card can be tracked for removal with button is clicked

  const headerTitleH4 = document.createElement("h4");
  headerTitleH4.classList.add("headerTitle");
  headerTitleH4.textContent = headerTitle;
  cardDiv.appendChild(headerTitleH4);

  const headerAuthorH4 = document.createElement("h4");
  headerAuthorH4.classList.add("headerAuthor");
  headerAuthorH4.textContent = headerAuthor;
  cardDiv.appendChild(headerAuthorH4);

  const headerPagesH4 = document.createElement("h4");
  headerPagesH4.classList.add("headerPages");
  headerPagesH4.textContent = headerPages;
  cardDiv.appendChild(headerPagesH4);

  const headerNotesH4 = document.createElement("h4");
  headerNotesH4.classList.add("headerNotes");
  headerNotesH4.textContent = headerNotes;
  cardDiv.appendChild(headerNotesH4);

  const bookTitleP = document.createElement("p");
  bookTitleP.classList.add("bookTitle");
  bookTitleP.textContent = book.title;
  cardDiv.appendChild(bookTitleP);

  const bookAuthorP = document.createElement("p");
  bookAuthorP.classList.add("bookAuthor");
  bookAuthorP.textContent = book.author;
  cardDiv.appendChild(bookAuthorP);

  const bookPagesP = document.createElement("p");
  bookPagesP.classList.add("bookPages");
  bookPagesP.textContent = book.pages;
  cardDiv.appendChild(bookPagesP);

  const bookNotesP = document.createElement("p");
  bookNotesP.classList.add("bookNotes");
  bookNotesP.textContent = book.notes;
  cardDiv.appendChild(bookNotesP);

  const cardBottomContainer = document.createElement("div");
  cardBottomContainer.classList.add("cardBottomContainer");

  const isReadCheckbox = document.createElement("input");
  isReadCheckbox.type = "checkbox";
  isReadCheckbox.name = "isRead";
  isReadCheckbox.value = "false";
  if (book.isRead) {
    isReadCheckbox.checked = true;
  }
  isReadCheckbox.classList.add("isReadCheckbox");
  isReadCheckbox.dataset.bookId = book.id; //set the book id as a data attribute
  const isReadLabel = document.createElement("lable");
  isReadLabel.classList.add("isReadLabel");
  isReadLabel.htmlFor = "isReadCheckbox"; // Link label to checkbox by id
  isReadLabel.textContent = "Read? ";
  cardBottomContainer.appendChild(isReadLabel);
  cardBottomContainer.appendChild(isReadCheckbox);

  const removeBookBtn = document.createElement("button");
  removeBookBtn.classList.add("removeBookBtn");
  removeBookBtn.textContent = "Remove";
  removeBookBtn.id = "removeBookBtn";
  removeBookBtn.dataset.bookId = book.id; //set the book id as a data attribute so this card can be tracked for removal with button is clicked
  cardBottomContainer.appendChild(removeBookBtn);
  cardDiv.appendChild(cardBottomContainer);

  libraryCardsDiv.appendChild(cardDiv);
}

// removes the card dispalyed by removing parent and grandparent containers of the remove button that was clicked.
function removeParentAndGrandparent(event) {
  const targetElement = event.target;
  const parentElement = targetElement.parentNode;
  const grandparentElement = parentElement ? parentElement.parentNode : null; // Check if parent exists before getting grandparent
  if (parentElement) {
    parentElement.remove();
  }
  if (grandparentElement && grandparentElement !== document.body) {
    grandparentElement.remove();
  }
}

const hobbit = new Book(
  999,
  "The Hobbit",
  "J.R.R. Tolkien",
  600,
  false,
  "some remarks"
);
console.log(hobbit.info());
addBookToLibrary(
  "The Hobbit",
  "J.R.R. Tolkien",
  295,
  false,
  "some remarks about the book expeirence"
);
addBookToLibrary(
  "The Bobbit Doth Protest",
  "Some Guy",
  214,
  false,
  "here are some remarks which are notes about the book reading"
);
addBookToLibrary(
  "The Zobbit That Never Was",
  "Some Gal",
  314,
  false,
  "some remarks to help remember details about teh book and teh experience reading it"
);
addBookToLibrary(
  "The Mobbit of Age Old",
  "Sir Francis Drake",
  435,
  false,
  "notes describing the circumstances under which the book was read"
);
console.log(myLibrary);
displayLibrary(myLibrary);

// form validation for title and author fields
const form = document.getElementById("addBookForm");
const titleInput = document.getElementById("book_title");
const authorInput = document.getElementById("book_author");

//  live-updated messages for users who touch fields on input events
function updateCustomMessages() {
  if (titleInput.validity.valueMissing) {
    titleInput.setCustomValidity("ERROR: Gotta provide TITLE!");
  } else {
    titleInput.setCustomValidity("");
  }
  if (authorInput.validity.valueMissing) {
    authorInput.setCustomValidity("ERROR: Gotta provide AUTHOR!");
  } else {
    authorInput.setCustomValidity("");
  }
}

titleInput.addEventListener("input", updateCustomMessages);
authorInput.addEventListener("input", updateCustomMessages);

// ALSO set custom messages on invalid event
// Had to add this because calling updateCustomMessages below on form submit did not work
// Was still getting browser default error msg instead of custom err msg.
titleInput.addEventListener("invalid", function () {
  titleInput.setCustomValidity("ERROR: Gotta provide TITLE!");
});
authorInput.addEventListener("invalid", function () {
  authorInput.setCustomValidity("ERROR: Gotta provide AUTHOR!");
});

form.addEventListener("submit", function (event) {
  // set/refresh custom messages here so they exist when we call reportValidity()
  updateCustomMessages();

  // Ask browser to display validation using our custom messages
  if (!form.reportValidity()) {
    // invalid — prevent submission and let browser show messages
    event.preventDefault();
    return;
  }

  // valid — prevent reload and do our logic
  event.preventDefault();
  console.log("FORM VALID — proceed with custom submit logic");

  const formData = new FormData(form);
  let isRead = formData.get("book_isRead") === "on";

  addBookToLibrary(
    formData.get("book_title"),
    formData.get("book_author"),
    formData.get("book_pages"),
    isRead,
    formData.get("book_notes")
  );

  displayCard(myLibrary[myLibrary.length - 1]);
  form.reset();
});

// to listen for all the 'remove' buttons or checkbox events. Since they are dynamically created buttons
// and checkboxes, we must listen on parent (libraryCards) container of all the cards
const parentContainer = document.getElementById("libraryCards");
parentContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("removeBookBtn")) {
    removeBookFromLibrary(event.target.dataset.bookId);
    removeParentAndGrandparent(event); //remove book card from display by removing the button parent and gradnparent containers
    console.log(myLibrary);
  }
  if (event.target.classList.contains("isReadCheckbox")) {
    bookToggleIsRead(event.target.dataset.bookId);
    console.log(myLibrary);
  }
});
