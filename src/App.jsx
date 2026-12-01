import { useState } from "react"

function App() {
  let [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  function reset() {
    setCount(0)
  }

  return (
    <>
      <div className="counter-box">
        <h1 className="counter-title">Quick Counter</h1>
        <p className="counter-text">Simple and intuitive counting</p>
        <p className="counter">{count}</p>
        <div className="btn-group">
          <button onClick={decrement} className="minus">-</button>
          <button onClick={reset} className="reset">⟲</button>
          <button onClick={increment} className="plus">+</button>
        </div>
      </div>
    </>
  )
}

export default App
