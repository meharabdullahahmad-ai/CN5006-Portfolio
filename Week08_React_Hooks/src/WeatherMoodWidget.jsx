import { useState, useEffect } from 'react'
import './WeatherMoodWidget.css'

// Emoji and mood text for each weather condition
const weatherDetails = {
  Sunny: { emoji: '☀️', mood: 'Feeling bright' },
  Rainy: { emoji: '🌧️', mood: 'Feeling cosy' },
  Cloudy: { emoji: '☁️', mood: 'Feeling calm' }
}

function WeatherMoodWidget({ weather }) {
  const [details, setDetails] = useState(weatherDetails.Sunny)
  const [count, setCount] = useState(0)

  // Runs on first render and again whenever the weather prop changes
  useEffect(() => {
    setDetails(weatherDetails[weather] || weatherDetails.Sunny)
  }, [weather])

  const handleClick = () => setCount((prevCount) => prevCount + 1)

  return (
    <div className={`widget ${weather.toLowerCase()}`}>
      <h2>{weather}</h2>
      <span className="emoji" role="img" aria-label={weather}>{details.emoji}</span>
      <p>{details.mood}</p>
      <button type="button" onClick={handleClick}>This is my mood: {count}</button>
    </div>
  )
}

export default WeatherMoodWidget
