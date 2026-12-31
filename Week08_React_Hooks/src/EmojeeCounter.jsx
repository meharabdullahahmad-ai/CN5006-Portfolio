import { useState, useEffect } from 'react'
import Love from './Love.png'
import Sad from './Sad.png'
import Like from './Like.png'

const emojiImages = { Love, Like, Sad }

function EmojiCounter({ pic: selectedEmoji }) {
  const [image, setImage] = useState(Love)
  const [count, setCount] = useState(0)

  useEffect(() => {
    setImage(emojiImages[selectedEmoji] || Love)
  }, [selectedEmoji])

  return (
    <p>
      {selectedEmoji}{' '}
      <button type="button" onClick={() => setCount((prevCount) => prevCount + 1)}>
        {count} <img src={image} alt={selectedEmoji} width="40" />
      </button>
    </p>
  )
}

export default EmojiCounter
