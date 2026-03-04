import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router.jsx'
import ProviderUserContext from './Components/User/Context/Context.jsx'

export default function App() {
  return (
    
    <ProviderUserContext>
      <RouterProvider router={router}/>
    </ProviderUserContext>
    
  
    
  )
}
