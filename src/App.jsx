import { useState } from "react"
import "./App.css"

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Counter</h1>
      <h2>My First React Project</h2>

      <p>Quantity: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Click Me!
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  )
}

export default App