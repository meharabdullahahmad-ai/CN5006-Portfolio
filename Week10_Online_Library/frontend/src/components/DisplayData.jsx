import { Link } from 'react-router-dom'

export default function DisplayData({ Books }) {
  if (Books.length === 0) return <p className="mt-3">There are no books to show.</p>

  return (
    <div className="mt-3">
      <h3>Book List</h3>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Book Title</th><th>Pub Year</th><th>Author</th><th>Subject</th><th>Format</th><th></th><th></th>
          </tr>
        </thead>
        <tbody>
          {Books.map((book) => (
            <tr key={book._id}>
              <td>{book.booktitle}</td>
              <td>{book.PubYear}</td>
              <td>{book.author}</td>
              <td>{book.Topic}</td>
              <td>{book.formate}</td>
              <td><Link to={'/edit/' + book._id}>Edit</Link></td>
              <td><Link to={'/Delete/' + book._id}>Delete</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
