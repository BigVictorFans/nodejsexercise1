const express = require('express');
const app = express();

let books = [
  { id: 'b1', title: 'Book One', description: 'Description of book one', authorId: 'a1' },
  { id: 'b2', title: 'Book Two', description: 'Description of book two', authorId: 'a2' },
];

let reviews = [
  { id: 'r1', text: 'Amazing book!', bookId: 'b1' },
  { id: 'r2', text: 'Decent read.', bookId: 'b2' },
];

let authors = [
  { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
  { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
];

//homepage
app.get("/", (req, res) => {
  // get all the books
  res.send("welcome to home");
});

//books
app.get("/books", (req, res) => {
  // get all the books
  res.send(books);
});

app.get("/books/:id", (req, res) => {
  const bookId = req.params.id; // get the id from the request
  const selected = books.find((p) => p.id === bookId); // find the book with the given id
  res.send(selected);
});


//reviews
app.get("/reviews", (req, res) => {
  // get all the reviews
  res.send(reviews);
});

app.get("/reviews/:id", (req, res) => {
  const reviewId = req.params.id; // get the id from the request
  const selected = reviews.find((p) => p.id === reviewId); // find the review with the given id
  res.send(selected);
});

//authors
app.get("/authors", (req, res) => {
  // get all the authors
  res.send(authors);
});

app.get("/authors/:id", (req, res) => {
  const authorId = req.params.id; // get the id from the request
  const selected = authors.find((p) => p.id === authorId); // find the author with the given id
  res.send(selected);
});

app.listen(9382, () => {
  console.log('Bookstore app is running on http://localhost:9382/');
});