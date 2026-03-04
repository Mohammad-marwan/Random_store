import { createBrowserRouter } from "react-router-dom";
import Root from "../Root.jsx";
import Home from "../Page/User/Home/Home.jsx";
import Login from "../Page/User/Login/Login.jsx";
import Register from "../Page/User/Register/Register.jsx";
import  { ProductedRouter, PublicRouter } from "../Components/ProductedRouter/ProductedRouter.jsx";

const router = createBrowserRouter([
    {
        path:"/",
        element:<Root/>,
        children:[
            {
                path:"/",
                element:
                <ProductedRouter>
                  <Home/>  
                </ProductedRouter>
                
            },
           {
             path:"/Login",
            element:
            <PublicRouter>
              <Login/>
            </PublicRouter>
            
        },
        {
            path:"/Register",
            element:
             <PublicRouter>
                <Register/>
             </PublicRouter>
            
        }
        ]
    }
]);

export default router;