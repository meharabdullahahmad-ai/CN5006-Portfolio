import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ClickCounter from './Counter.jsx'
import EmojiCounter from './EmojeeCounter.jsx'
import WeatherMoodWidget from './WeatherMoodWidget.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClickCounter />
    <EmojiCounter pic="Love" />
    <EmojiCounter pic="Sad" />
    <EmojiCounter pic="Like" />

    <h1>My Mood Weather Widget</h1>
    <div className="widgets">
      <WeatherMoodWidget weather="Sunny" />
      <WeatherMoodWidget weather="Rainy" />
      <WeatherMoodWidget weather="Cloudy" />
    </div>
  </StrictMode>
)
