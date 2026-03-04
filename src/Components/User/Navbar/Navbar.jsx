import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../Context/Context.jsx'
import { ShoppingCart  } from "lucide-react";

export default function Navbar() {

  const {isLogin , setIsLogin , userName ,setUserName} = useContext(UserContext);
  const navigate = useNavigate()
  const handleLogin=()=>{
    localStorage.removeItem("userToken");
    setUserName({});
    setIsLogin(false);
    navigate("/Login")
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"> <ShoppingCart  size={24} /> Random store</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav m-auto mb-2 mb-lg-0">
        {
          isLogin?
          <>
           <li className="nav-item">
          <Link className="nav-link active fw-bold fs-5" aria-current="page" to={'/'}>Home</Link>
        </li> 
          <li className="nav-item">
          <a className="nav-link active fw-bold fs-5" aria-current="page">welcom {userName.userName}</a>
        </li> 
         <li className="nav-item">
          <button onClick={handleLogin} className="nav-link active text-danger fw-bold fs-5 border border-3 rounded-pill" aria-current="page">LogOut </button>
        </li> 
          </>
          :
          <>
            <li className="nav-item">
          <Link className="nav-link active fw-bold fs-5" aria-current="page" to={'/Login'}>Login</Link>
        </li> 
         <li className="nav-item">
          <Link className="nav-link active fw-bold fs-5" aria-current="page" to={'/Register'}>Register</Link>
        </li> 
          
          </>
        }
       
       
      </ul>
      
    </div>
  </div>
</nav>

  )
}
