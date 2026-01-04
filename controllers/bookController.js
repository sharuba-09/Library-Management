const Book = require("../models/Book");

// GET all books
exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// ADD book
exports.addBook = async (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "All fields required" });
  }

  const book = await Book.create({ title, author });
  res.status(201).json(book);
};

// UPDATE book
exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
};

// DELETE book
exports.deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json({ message: "Book deleted" });
};
