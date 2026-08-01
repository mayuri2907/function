import React from 'react'

const App = () => {
  function onClick() {
    console.log('Button clicked')
  }
  return (
    <button onClick={onClick}>Click me</button>
  )
}

export default App
