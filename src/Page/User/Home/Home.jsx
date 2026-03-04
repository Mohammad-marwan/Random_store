import axios from 'axios'
import { useEffect, useState } from 'react';
import Loading from '../../../Components/User/Loading/Loading.jsx';


export default function Home() {
  const [isLoad , setLoad] = useState(true);
  const [errorMessage , setErrorMessage] = useState("error in api")
  const [products , setProducts] = useState([])
    const getProduct = async ()=>{
      try{
          const {data} = await axios.get(`https://fakestoreapi.com/products`);
          console.log(data)
        setProducts(data);
        setLoad(false);
        setErrorMessage("");

      }catch(e){
        setErrorMessage("error in api");
         setLoad(false);

      }

    }
    useEffect(()=>{
        getProduct();
    },[]);

    if(isLoad){
      return <Loading/>
    }

  return (
    <div className="container mt-4">
      {errorMessage?<div className='alert alert-danger text-center'>{errorMessage}</div>:null}
      <div className="row">
        {
          products.map((prod)=>{
            return <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={prod.id}>
              <div className="card">
                <div className="card-title">
                  <h3 className=''>{prod.title.substring(0,15)}...</h3>
                </div>
                <div className="card-body d-flex justify-content-center align-items-center">
                 <img src={prod.image} className="img-fluid" style={{ height: "200px",width: "200px", objectFit: "contain" }}/> 
                </div>
                <div className="card-footer d-flex justify-content-center align-items-center fw-bold">
                  {prod.price}$
                </div>
              </div>
            </div>
          })
        }
      </div>
    </div>
  )
}
