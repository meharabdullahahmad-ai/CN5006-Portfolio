import { useState } from 'react'
import axios from 'axios'
import BookForm, { emptyBook } from './BookForm.jsx'

export default function AddBook() {
  const [book, setBook] = useState(emptyBook)
  const [message, setMessage] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:5000/addbooks', book)
      .then(() => {
        setMessage(`Added "${book.booktitle}"`)
        setBook(emptyBook)
      })
      .catch(() => setMessage('The book could not be added'))
  }

  return (
    <div className="mt-3">
      <h3>Add Book</h3>
      <BookForm book={book} setBook={setBook} onSubmit={onSubmit} buttonText="Add this book" message={message} />
    </div>
  )
}
