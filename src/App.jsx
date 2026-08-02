import React from 'react'

const App = () => {
  const pageScrolling = (elem) => {
    if(elem>0){
          console.log('shidha scroling',elem);
        }
        else{
          console.log('ulta scrolling');
          
        }
  
  }
  return (
    // <button onClick={onWheel}>Click me</button>
    <div onWheel={(elem)=>{
      
      
      pageScrolling(elem.deltaY)
    }}>
      <div className="box"></div>
      <div className="box__content"></div>
      <div className="box_content"></div>
    </div>
  )
}

export default App
//  const handleWheel = (e) => {
//     console.log("Page Scrolled");
//     console.log("Scroll Direction:", e.deltaY > 0 ? "Down" : "Up");
//   };
