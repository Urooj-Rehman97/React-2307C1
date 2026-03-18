import React from 'react'
import p1 from '../../assets/images/p1.jpg'
import './PropsComponent.css'

const PropsComponent = (props) => {
  return (
    <div>
      <div className='card1'>
        <div className='img1'>
        <img src={props.img} alt="" className='card-img1'/>

        </div>
        <h1>{props.name}</h1>
        <p>{props.desc}</p>
          
      <div className='btn-div1'>
            <button className='button1'>More Details</button>
        </div>
      </div>
    
    </div>
  )
}

export default PropsComponent
