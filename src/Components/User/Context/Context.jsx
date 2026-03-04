import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";


export const UserContext = createContext();


const ProviderUserContext = ({children})=>{
    const [isLogin , setIsLogin] = useState(localStorage.getItem("userToken")?true:false);
    const [userName , setUserName] = useState({})

    useEffect(()=>{
       const token = localStorage.getItem("userToken");
       if(token){

  const decoded = jwtDecode(token);
       setUserName(decoded);
       }
    
    },[])

    return <UserContext.Provider value={{isLogin , setIsLogin ,userName , setUserName}}>
    {children}
    </UserContext.Provider>


}


export default ProviderUserContext;