import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ComboBox from './Components/ComboBox/ComboBox'
import NavbarComponent from './Components/NavbarComponent/NavbarComponent'
import CardComponent from './Components/CardComponent/CardComponent'
import ButtonComponent from './Components/ButtonComponent/ButtonComponent'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavbarComponent></NavbarComponent>
      <div className='cards'>
        <CardComponent letter="R" title="ReactJs" desc="React is the library for web and native user interfaces. Build user interfaces out of individual pieces called components written in JavaScript."></CardComponent>
        <CardComponent letter="V" title="VueJs" desc="The Progressive JavaScript Framework · Approachable. Builds on top of standard HTML, CSS and JavaScript with intuitive API and world-class documentation."></CardComponent>
        <CardComponent></CardComponent>
      </div>
      
      <ButtonComponent></ButtonComponent>
    </>
  )
}

export default App
