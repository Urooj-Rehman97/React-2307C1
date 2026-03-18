import React from 'react'
import './FirstComponent.css'

const FirstComponent = (name, age) => {
  return (
    <div>
      <h1>Hello {props.name}</h1>
      <h2>Age: {props.age}</h2>
    </div>
  )
}

export default FirstComponent
