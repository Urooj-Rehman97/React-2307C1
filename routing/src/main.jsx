import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NavComponent from './Components/NavComponent/NavComponent.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import HomeComponent from './Components/HomeComponent/HomeComponent.jsx'
import AboutComponent from './Components/AboutComponent/AboutComponent.jsx'
import ContactComponent from './Components/ContactComponent/ContactComponent.jsx'
import AppLayout from './AppLayout.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children:[
      {
        index:true,
        Component: HomeComponent
      },
      {
        path: "/about",
        Component: AboutComponent
      },
      {
        path: "/contact",
        Component: ContactComponent
      }     
    ]
  },
 
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <NavComponent></NavComponent> */}
    <RouterProvider router={router} />

  </StrictMode>,
)

