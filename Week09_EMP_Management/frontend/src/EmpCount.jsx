// Week 9 portfolio task: show the total number of employees
import { useState, useEffect } from 'react'

function EmployeeCount() {
  const [total, setTotal] = useState(null)
  const [error, setError] = useState('')

  const loadCount = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/persons/count')
      if (!response.ok) throw new Error('Request failed')
      const data = await response.json()
      setTotal(data.totalDocuments)
      setError('')
    } catch {
      setError('Unable to load the employee count')
    }
  }

  // The empty array means this runs once, when the component first appears
  useEffect(() => {
    loadCount()
  }, [])

  return (
    <div>
      <h2>Total Employees</h2>
      {error ? <p>{error}</p> : <p>{total === null ? 'Loading...' : `There are ${total} employees`}</p>}
      <button type="button" onClick={loadCount}>Refresh</button>
    </div>
  )
}

export default EmployeeCount
