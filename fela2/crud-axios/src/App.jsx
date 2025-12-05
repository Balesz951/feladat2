import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')

  
  useEffect(() => {
    const saved = localStorage.getItem('myInput')
    if (saved) setInputValue(saved)
  }, [])

  
  const handleSave = () => {
    localStorage.setItem('myInput', inputValue)
  }

  return (
    <>
      
      <h1>gyakorlas</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        
      </div>

      <div className="card">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Írj be valamit..."
        />
        <button onClick={handleSave}>Mentés localStorage-ba</button>
      </div>

      
    </>
  )
}


