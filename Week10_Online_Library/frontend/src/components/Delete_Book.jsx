import { useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

// Asks first, so opening or refreshing the link does not delete the book by itself
export default function DeleteBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  const confirmDelete = () => {
    axios.post('http://localhost:5000/deleteBook/' + id)
      .then(() => navigate('/DisplayBooksF1'))
      .catch(() => setMessage('The book could not be deleted'))
  }

  return (
    <div className="mt-3">
      <h3>Delete this book?</h3>
      <button className="btn btn-danger me-2" onClick={confirmDelete}>Delete</button>
      <button className="btn btn-secondary" onClick={() => navigate('/DisplayBooksF1')}>Cancel</button>
      <p className="mt-3">{message}</p>
    </div>
  )
}
