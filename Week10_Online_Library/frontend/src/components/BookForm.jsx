// The form fields shared by AddBook and BookUpdate
const topics = ['Computer Science', 'Programming', 'Data Science', 'AI', 'Engineering']
const formats = ['Hard Copy', 'Electronic Copy']

export const emptyBook = {
  booktitle: '',
  author: '',
  formate: 'Hard Copy',
  Topic: 'Computer Science',
  PubYear: 1990
}

export default function BookForm({ book, setBook, onSubmit, buttonText, message }) {
  const handleChange = (e) => setBook({ ...book, [e.target.name]: e.target.value })

  return (
    <form onSubmit={onSubmit}>
      <label className="form-label d-block">
        Book Title
        <input className="form-control" name="booktitle" value={book.booktitle} onChange={handleChange} required />
      </label>
      <label className="form-label d-block">
        Book Authors
        <input className="form-control" name="author" value={book.author} onChange={handleChange} />
      </label>
      <label className="form-label d-block">
        Topic
        <select className="form-select" name="Topic" value={book.Topic} onChange={handleChange}>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <div className="mb-2">
        Format{' '}
        {formats.map((format) => (
          <label key={format} className="ms-3">
            <input type="radio" name="formate" value={format} checked={book.formate === format} onChange={handleChange} /> {format}
          </label>
        ))}
      </div>
      <label className="form-label d-block">
        Publication Year: {book.PubYear}
        <input className="form-range" type="range" name="PubYear" min="1980" max="2026" value={book.PubYear} onChange={handleChange} />
      </label>
      <button className="btn btn-primary" type="submit">{buttonText}</button>
      <p className="mt-3">{message}</p>
    </form>
  )
}
