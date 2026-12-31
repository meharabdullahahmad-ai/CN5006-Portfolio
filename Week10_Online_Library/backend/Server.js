import express from 'express';
import cors from 'cors';
import Books from './booksSchema.js';
import connectDB from './MongodbConnect.js';

const app = express();
app.use(cors());
app.use(express.json());

// Runs a database function and turns any error into a 500 response
const handle = (action) => async (req, res) => {
  try {
    await action(req, res);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

app.get('/', (req, res) => res.send('Online library API'));

// Display all books
app.get('/allbooks', handle(async (req, res) => res.json(await Books.find())));

// Get one book
app.get('/getbook/:id', handle(async (req, res) => {
  const book = await Books.findById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
}));

// Add a book
app.post('/addbooks', handle(async (req, res) => {
  await new Books(req.body).save();
  res.json({ books: 'book added successfully' });
}));

// Update a book
app.post('/updatebook/:id', handle(async (req, res) => {
  const { booktitle, PubYear, author, Topic, formate } = req.body;
  const book = await Books.findByIdAndUpdate(
    req.params.id,
    { $set: { booktitle, PubYear, author, Topic, formate } },
    { new: true, runValidators: true }
  );
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json({ message: 'Book updated successfully', book });
}));

// Delete a book
app.post('/deleteBook/:id', handle(async (req, res) => {
  const book = await Books.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.send('Book Deleted');
}));

await connectDB();
app.listen(5000, () => console.log('Server running on port 5000'));
