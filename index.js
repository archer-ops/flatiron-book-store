const books = [
    {
        title: "The Huntsman",
        author: "Craig Robertson",
        price: 21.99
    },
    {
        title: "Angels and Demons",
        author: "Dan Brown",
        price: 19.99
    },
    {
        title: "Down came a mocking bird",
        author: "collen hover",
        price: 20.55
    },
    {
        title: "The great dynasty",
        author: "Robert Kiyosaki",
        price: 25.65
    }
 ];

 const bookList = document.getElementById("book-list");
 books.forEach(function(book) {

    const bookCard = document.createElement("div");

    bookCard.classList.add("book-card");

    bookCard.innerHTML = 
    "<h2>" + book.title + "</h2>" +
    "<p>author: " + book.author + "</p>"
    "<p>price: $" + book.price + "</p>" 
    ;

    bookList.appendChild(bookCard);

 });
