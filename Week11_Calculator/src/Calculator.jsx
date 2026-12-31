import { useState } from 'react'
import './Calculator.css'

const calculate = (a, operator, b) => {
  switch (operator) {
    case '+': return a + b
    case '-': return a - b
    case '*': return a * b
    case '/': return b === 0 ? 'Cannot divide by zero' : a / b
    default: return b
  }
}

const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+']

function Calculator() {
  const [first, setFirst] = useState('')
  const [operator, setOperator] = useState('')
  const [second, setSecond] = useState('')
  const [result, setResult] = useState(null)

  const clear = () => {
    setFirst('')
    setOperator('')
    setSecond('')
    setResult(null)
  }

  // Adds a digit to a number, allowing only one decimal point
  const append = (current, key) => {
    if (key === '.' && current.includes('.')) return current
    if (key === '.' && current === '') return '0.'
    return current === '0' && key !== '.' ? key : current + key
  }

  const handleDigit = (key) => {
    if (result !== null) {
      // A digit after = starts a new calculation
      clear()
      setFirst(append('', key))
    } else if (operator) {
      setSecond(append(second, key))
    } else {
      setFirst(append(first, key))
    }
  }

  const handleOperator = (key) => {
    if (typeof result === 'number') {
      // Carry the last answer into the next calculation
      setFirst(String(result))
      setSecond('')
      setResult(null)
      setOperator(key)
    } else if (result === null && first !== '' && second === '') {
      setOperator(key)
    }
  }

  const handleEquals = () => {
    if (first === '' || operator === '' || second === '' || result !== null) return
    const answer = calculate(Number(first), operator, Number(second))
    // Rounding hides floating point noise such as 0.1 + 0.2 = 0.30000000000000004
    setResult(typeof answer === 'number' ? Number(answer.toPrecision(12)) : answer)
  }

  const handleClick = (key) => {
    if (key === '=') handleEquals()
    else if ('+-*/'.includes(key)) handleOperator(key)
    else handleDigit(key)
  }

  return (
    <div className="calculator">
      <div className="display">
        <div className="sum">{`${first} ${operator} ${second}`}{result !== null && ' ='}</div>
        <div className="answer" data-testid="answer">{result ?? (second || first || '0')}</div>
      </div>
      <div className="keys">
        {buttons.map((key) => (
          <button
            key={key}
            type="button"
            className={/[0-9.]/.test(key) ? 'digit' : 'operator'}
            onClick={() => handleClick(key)}
          >
            {key}
          </button>
        ))}
        <button type="button" className="clear" onClick={clear}>Clear</button>
      </div>
    </div>
  )
}

export default Calculator
