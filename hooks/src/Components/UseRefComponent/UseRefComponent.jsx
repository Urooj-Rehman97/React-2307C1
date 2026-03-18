import React, { useRef, useState } from 'react'

const UseRefComponent = () => {
    //Display input value
    const inputref = useRef(null)
    const [output, setoutput] = useState()

    //Counter
    const [count, setCount] = useState(0)
    const incclick = useRef(0)
    const decClick = useRef(0)

 //for display value
    function showoutput(){
        setoutput(inputref.current.value)
    }
    function clear(){
        const clr = inputref.current.value=""
        setoutput(clr)
    }

    //for counter
    function increment(){
        incclick.current +=1
        setCount(count +1)

    }
    function decrement(){
        setCount(count-1)
        decClick.current +=1
    }

   
  return (
    <div>
        <h1>Task 1 using useRef and useState</h1>
      <input 
      ref={inputref}
      placeholder="Type Something"/>

      <br/> <br />
      <button onClick={showoutput}>Display</button>
      <button onClick={clear}>Clear</button>
      <p><strong>Output: {output || "empty"}</strong></p>

<h2>Task 2 using useRef and useState</h2>
  <div>{count}</div>
  <button  onClick={increment}>increment</button>
  <button  onClick={decrement}>decrement</button>
  
  <p><strong>Total Increment click: </strong>{incclick.current} <br/>
  <strong>Total Decrement click: </strong>{decClick.current}
  </p>
    </div>
  )
}

export default UseRefComponent
