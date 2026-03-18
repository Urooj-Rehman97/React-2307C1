import React from 'react'
import p1 from "../../assets/images/p1.jpg"
import './Cards.css'
export default function Cards(props) {
  return (
    <div>
      <div className='card'>
        <div className='img'>
            <img className='cards-img' src={props.img} alt="" />
        </div>

        <div>
            <h1>{props.name}</h1>
            <p>{props.desc}</p>
        </div>
        <div className='btn-div'>
            <button className='button'>More Details</button>
        </div>
      </div>
    </div>
  )
}
