import React from 'react'
import './ButtonComponent.css'
import Button from '@mui/material/Button'
import DeleteIcon from '@mui/icons-material/Delete'

const ButtonComponent = () => {
    function msg(){
        alert('Thank you...')
    }
  return (
    <div className='mybtn'>
      {/* <button>Click Me</button> */}
      <Button onClick={()=>{
        msg()
      }}
      color="success"
    //   variant="contained"
      variant="outlined"
      size="small"
      endIcon={<DeleteIcon />}
      >
        ClickMe
      </Button>
    </div>
  )
}

export default ButtonComponent
