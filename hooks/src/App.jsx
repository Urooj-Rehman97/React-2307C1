import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import UseStateComponent from './Components/UseStateComponent/UseStateComponent'
import UseRefComponent from './Components/UseRefComponent/UseRefComponent'
import UseEffectComponent from './Components/UseEffectComponent/UseEffectComponent'
import FormComponent from './Components/FormComponent/FormComponent'
import FormValidationComponent from './Components/FormValidationComponent/FormValidationComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <UseStateComponent></UseStateComponent> */}
      {/* <UseRefComponent></UseRefComponent> */}
      {/* <UseEffectComponent></UseEffectComponent> */}
      {/* <FormComponent></FormComponent> */}
      <FormValidationComponent></FormValidationComponent>
    </>
  )
}

export default App
