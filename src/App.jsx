import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="/" target="_blank">
          <img src="/fish.svg"  className="logo animate-ping" alt="fish logo" />
        </a>
      </div>

      <h1 className='bg-red-500 text-white'>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count - 2)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

    </>
  )
}

export default App
