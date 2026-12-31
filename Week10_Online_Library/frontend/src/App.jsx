import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import AddBook from './components/AddBook.jsx'
import BookUpdate from './components/BookUpdate.jsx'
import DisplayBooks from './components/DsplyBk_fncCompt.jsx'
import DeleteBook from './components/Delete_Book.jsx'

export default function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="text-center my-4">Online Book Library using React</h2>
        <nav className="navbar navbar-expand-lg bg-success-subtle px-3">
          <Link to="/" className="navbar-brand">Add a Book</Link>
          <Link to="/DisplayBooksF1" className="navbar-brand">Display All Books</Link>
        </nav>
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/DisplayBooksF1" element={<DisplayBooks />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
        </Routes>
      </div>
    </Router>
  )
}
