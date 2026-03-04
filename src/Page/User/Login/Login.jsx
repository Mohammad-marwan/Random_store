import axios from 'axios'
import { useFormik } from 'formik'
import { useContext, useState } from 'react';
import * as yup from "yup"
import { UserContext } from '../../../Components/User/Context/Context.jsx';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function Login() {
  const {isLogin , setIsLogin ,userName , setUserName} = useContext(UserContext);
  const [errorMessage , setErrorMessage] = useState("");
  const navigat = useNavigate()
  const schema = yup.object({
    email:yup.string().email().required(),
    password:yup.string().min(4).max(10).required(),
  })
  const formik = useFormik({
    initialValues:{
      email:"",
      password:""
    },onSubmit:handleLogin,
    validationSchema:schema
  })
  async function handleLogin(){
  try{
      const {data} = await axios.post(`https://smartphone-store-1.onrender.com/auth/login`,formik.values);
    console.log(data)
    if(data.message == "success"){
      localStorage.setItem("userToken",data.token);
      const decoded = jwtDecode(data.token);
      console.log(decoded)
      setUserName(decoded);
      setIsLogin(true);
      setErrorMessage("")
       navigat("/");

    }
  }catch(error){
    setErrorMessage("error in api")

  }
  }
  return (
    <div className="d-flex justify-content-center align-items-center mt-5">
    <form onSubmit={formik.handleSubmit} className='shadow-lg p-5 mb-5 bg-body rounded' style={{width:"600px"}}>
       {errorMessage?<div className='alert alert-warning text-center'>{errorMessage}</div>:null}
  <div className="form-floating mt-4  ">
    <input type="email" name='email' onBlur={formik.handleBlur} value={formik.values.email} onChange={formik.handleChange} className="form-control" id="floatingInput" placeholder="name@example.com" />
    <label htmlFor="floatingInput">Email address</label>
    {formik.errors.email && formik.touched.email?<div className='alert alert-warning'>{formik.errors.email}</div>:null}
  </div>
  <div className="form-floating mt-4">
    <input type="password" name='password' onBlur={formik.handleBlur} value={formik.values.password} onChange={formik.handleChange} className="form-control" id="floatingPassword" placeholder="Password" />
    <label htmlFor="floatingPassword">Password</label>
    {formik.errors.password && formik.touched.password?<div className='alert alert-warning'>{formik.errors.password}</div>:null}
  </div>
 <div className="d-flex justify-content-center align-items-center mt-4">
   <button type="submit" className='btn btn-outline-warning '>submit</button>
 </div>
</form>
</div>
  )
}
