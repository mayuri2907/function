import React from 'react'

const App = () => {
  function onWheel() {
    console.log('Button clicked')
  }
  return (
    // <button onClick={onWheel}>Click me</button>
    <div onWheel={onWheel}>
      <div className="box">
      </div>
      <div className="box__content">

        </div>
        <div className="box_content">

        </div>
    </div>
  )
}

export default App
//  const handleWheel = (e) => {
//     console.log("Page Scrolled");
//     console.log("Scroll Direction:", e.deltaY > 0 ? "Down" : "Up");
//   };
