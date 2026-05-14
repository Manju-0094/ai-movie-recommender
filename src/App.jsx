import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleAdd = () => {
    setCount (count +1)
  }

const handleSub =() => {
  setCount (count - 1)
}

  const handleReset = ()=>{
    setCount(0)
  }

  return (
    <div className="App">
      <h1>Welcome to my React App!</h1>
      <h2>Learning React = Day3</h2>
      <p>{count}</p>
      <button onClick={handleAdd}>
        Add 
      </button>

      <button onClick={handleSub}>
        sub 
        </button>
        <div>
          <button onClick={handleReset}>
            Reset

          </button>
        </div>

    </div>
  )
}

export default App