import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FirstComponent from './components/firstComponent/firstComponent'
import Cards from './components/Cards/Cards'
import p1 from "./assets/images/p1.jpg"
import p2 from "./assets/images/p2.jpg"
import p3 from "./assets/images/p3.jpg"
import p4 from "./assets/images/p4.jpg"
import PropsComponent from './components/PropsComponent/PropsComponent'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   {/* <FirstComponent name="Urooj Rehman" age = {28}></FirstComponent>
   <FirstComponent name="Abc" age = {20}></FirstComponent> */}
   <div className='main'>

   <Cards img={p1} name="butterfly" desc="Butterfly is a insect" />
   <Cards img={p2} name="butterfly" desc="Butterfly is a insect" />
   <Cards img={p3} name="butterfly" desc="Butterfly is a insect" />
   <Cards img={p4} name="butterfly" desc="Butterfly is a insect" />
   </div>

  <div className='main'>
    <PropsComponent img={p1} name="ButterFly" desc="Butterfly is a beautiful but sensitive insect"></PropsComponent>
    <PropsComponent img={p2} name="Yellow ButterFly" desc="Yellow Butterfly is a beautiful but sensitive insect"></PropsComponent>
    <PropsComponent img={p3} name="Blue ButterFly" desc="Blue Butterfly is a beautiful but sensitive insect"></PropsComponent>
    <PropsComponent img={p4} name="Red ButterFly" desc="Red Butterfly is a beautiful but sensitive insect"></PropsComponent>
  </div>
    </>
  )
}

export default App
