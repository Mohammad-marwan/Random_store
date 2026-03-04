import React from 'react'
import { Navigate } from 'react-router-dom';

export  function ProductedRouter({children}) {
    
    const token = localStorage.getItem("userToken");
    if(!token){
        return <Navigate to={"/Login"}/>
    }
  return children
}


export function PublicRouter({children}) {
    
    const token = localStorage.getItem("userToken");
    if(token){
        return <Navigate to={"/"}/>
    }
  return children
}
