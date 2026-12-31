import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import BookForm, { emptyBook } from './BookForm.jsx'

export default function BookUpdate() {
  const { id } = useParams()
  const [book, setBook] = useState(emptyBook)
  const [message, setMessage] = useState('')

  // Load the chosen book so the form starts with its current details
  useEffect(() => {
    axios.get('http://localhost:5000/getbook/' + id)
      .then((res) => setBook(res.data))
      .catch(() => setMessage('The book could not be loaded'))
  }, [id])

  const onSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:5000/updatebook/' + id, book)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage('The book could not be updated'))
  }

  return (
    <div className="mt-3">
      <h3>Update Book: {book.booktitle}</h3>
      <BookForm book={book} setBook={setBook} onSubmit={onSubmit} buttonText="Update" message={message} />
    </div>
  )
}
