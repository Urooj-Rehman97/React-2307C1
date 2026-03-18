import React, { useEffect, useState } from 'react'

const UseEffectComponent = () => {
    const [count,setCount] = useState(0)
  useEffect(()=>{
    setTimeout(() => {
        setCount(count + 1)
    }, 2000);
    // console.log("useEffect");
  },[count])

  return (
    <div>
      <h1>Use Effect Hook</h1>
      <h2>I've render {count} times</h2>
    </div>
  )
}

export default UseEffectComponent
