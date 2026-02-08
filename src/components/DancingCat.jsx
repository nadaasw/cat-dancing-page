import { useState, useEffect } from 'react'
import catImage from '../assets/images/cat.svg'
import './DancingCat.css'

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true)

  const toggleDance = () => {
    setIsDancing(!isDancing)
  }

  // Keyboard navigation: Space bar to toggle
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space' && event.target.tagName !== 'BUTTON') {
        event.preventDefault()
        toggleDance()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [isDancing])

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}
        role="img"
        aria-label={isDancing ? 'Dancing cat animation' : 'Static cat image'}
      >
        <img src={catImage} alt="Cute orange cat" className="cat-image" />
      </div>
      <div className="controls">
        <button
          className="control-button"
          onClick={toggleDance}
          aria-pressed={isDancing}
          aria-label={isDancing ? 'Pause cat dancing animation' : 'Start cat dancing animation'}
        >
          {isDancing ? '⏸️ Stop Dancing' : '▶️ Start Dancing'}
        </button>
        <p className="hint">Press Space or click the button to toggle</p>
      </div>
    </div>
  )
}

export default DancingCat
