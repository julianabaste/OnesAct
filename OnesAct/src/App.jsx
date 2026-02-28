import { useState } from 'react'
import './App.css'

 function App() {
  const [isActive, setIsActive] = useState(false  )

  function handleClick() {
    if (isActive) {
      setIsActive(false)
    } else {
      setIsActive(true)
    }
    
  }

  return (
    <div>

    <p className={isActive ? 'active' : ""}> Style me </p>
    <button onClick={handleClick}>Toggle style</button>
    </div>
  );

    
    
}

export default App
