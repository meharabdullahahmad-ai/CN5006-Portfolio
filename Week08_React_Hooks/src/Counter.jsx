import { useState } from 'react'

function ClickCounter() {
  const [count, setCount] = useState(0)
  const handleClick = () => setCount((prevCount) => prevCount + 1)

  return (
    <div>
      <h1>Click Count: {count}</h1>
      <button type="button" onClick={handleClick}>Click Me ({count})</button>
    </div>
  )
}

export default ClickCounter
