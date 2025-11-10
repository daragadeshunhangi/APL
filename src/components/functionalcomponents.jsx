//Functional Component
import React, { useState } from 'react'

function Increment() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div className="card">
        <h1 style={{ color: 'black', marginLeft: '0px' }}>This is functional component</h1>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}
export default Increment