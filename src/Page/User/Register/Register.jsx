import axios from 'axios';
import { useFormik } from 'formik'
import { useState } from 'react';
import * as yup from 'yup'

export default function Register() {
  const [errorMessage , setErrorMessage] = useState("");
  const schema = yup.object({
    userName:yup.string().min(5).max(10).required(),
    email:yup.string().email().required(),
    password:yup.string().min(4).max(10).required(),
  })
  const formik = useFormik({
    initialValues:{
      userName:"",
      email:"",
      password:""
    },
    onSubmit:handelRegister,
    validationSchema:schema
  });
  async function handelRegister(){

    const{data} = await axios.post(`https://smartphone-store-1.onrender.com/auth/register`,formik.values);
    console.log(data);
  }
  return (
 <div className="d-flex justify-content-center align-items-center mt-4 ">
   <form onSubmit={formik.handleSubmit} className='shadow-lg p-5 mb-5 bg-body rounded' style={{width:"600px"}}>
     {errorMessage?<div className='alert alert-warning text-center'>{errorMessage}</div>:null}
     <div className="form-floating mt-4 ">
    <input type="text" name='userName' onBlur={formik.handleBlur} value={formik.values.userName} onChange={formik.handleChange} className="form-control" id="floatingInputUserName" placeholder="userName" />
    <label htmlFor="floatingInputUserName">userName</label>
    {formik.errors.userName && formik.touched.userName?<div className='alert alert-warning'>{formik.errors.userName}</div>:null}
  </div>
  <div className="form-floating mt-4">
    <input type="email" name='email' onBlur={formik.handleBlur} value={formik.values.email} onChange={formik.handleChange} className="form-control" id="floatingInput" placeholder="name@example.com" />
    <label htmlFor="floatingInput">Email address</label>
     {formik.errors.email && formik.touched.email?<div className='alert alert-warning'>{formik.errors.email}</div>:null}
  </div>
  <div className="form-floating mt-4">
    <input type="password" name='password' onBlur={formik.handleBlur} value={formik.values.password} onChange={formik.handleChange} className="form-control" id="floatingPassword" placeholder="Password" />
    <label htmlFor="floatingPassword">Password</label>
    {formik.errors.password && formik.touched.password?<div className='alert alert-warning'>{formik.errors.password}</div>:null}
  </div>
 <div className="d-flex justify-content-center align-items-center">
   <button type='submit' className='btn btn-outline-warning mt-3'>submit</button>
 </div>
</form>
 </div>

  )
}
