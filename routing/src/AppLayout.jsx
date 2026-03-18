import React from 'react'
import NavComponent from './Components/NavComponent/NavComponent'
import { Outlet } from 'react-router'

const AppLayout = () => {
  return (
    <div>
      <NavComponent></NavComponent>
    <Outlet></Outlet>
    </div>
  )
}

export default AppLayout
