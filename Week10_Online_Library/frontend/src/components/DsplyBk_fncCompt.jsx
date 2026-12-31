import { useEffect, useState } from 'react'
import axios from 'axios'
import DisplayData from './DisplayData.jsx'

export default function DisplayBooks() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/allbooks')
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err.message))
  }, [])

  return <DisplayData Books={books} />
}
