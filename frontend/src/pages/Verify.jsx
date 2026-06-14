// import React, { useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const Verify = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Extract query parameters: success and orderId
//   const queryParams = new URLSearchParams(location.search);
//   const success = queryParams.get('success');
//   const orderId = queryParams.get('orderId');

//   useEffect(() => {
//     const verifyPayment = async () => {
//       try {
//         if (success === 'true') {
//           const res = await axios.post('http://localhost:4000/api/order/verify', { orderId });

//           if (res.data.success) {
//             toast.success('Payment successful!');
//           } else {
//             toast.error('Verification failed.');
//           }
//         } else {
//           toast.error('Payment was cancelled.');
//         }

//         // Redirect to orders page after 3 seconds
//         setTimeout(() => {
//           navigate('/orders');
//         }, 3000);
//       } catch (err) {
//         console.error(err);
//         toast.error('Error verifying payment.');
//         setTimeout(() => {
//           navigate('/orders');
//         }, 3000);
//       }
//     };

//     if (orderId) {
//       verifyPayment();
//     }
//   }, [success, orderId, navigate]);

//   return (
//     <div className="text-center mt-10">
//       <h2 className="text-xl font-semibold">Verifying your payment...</h2>
//       <p className="text-gray-500 mt-2">Please wait, you’ll be redirected shortly.</p>
//     </div>
//   );
// };

// export default Verify;

// import React from "react";
// import { useContext } from "react";
// import { ShopContext } from "../context/ShopContext";
// import { useSearchParams } from "react-router-dom";
// import { useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const Verify = () =>{

//   const { navigate , token , setCartItems,backendUrl} = useContext(ShopContext)
//   const [searchParams,setSearchParams] = useSearchParams()

//   const success=searchParams.get('success')
//   const orderId=searchParams.get('orderId')

//   const verifyPayment = async () => {
//     try {
      
//       if (!token) {
//         return null
//       }

//       const response = await axios.post(backendUrl+'/api/order/verifyStripePayment',{success,orderId},{headers:{token}})

//       if (response.data.success) {
//         setCartItems({})
//         navigate('/orders')
//       }else{
//         navigate('/cart')
//       }

//     } catch (error) {
//       console.log(error);
//       toast.error(error.message)
//     }
    
//   }

//   useEffect(()=>{
//     verifyPayment()
//   },[token])


//   return(
//     <div>

//     </div>
//   )
// }

// export default Verify

import React, { useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const Verify = () => {
  const { navigate, token, setCartItems, backendUrl } = useContext(ShopContext);
  const [searchParams] = useSearchParams();

  const session_id = searchParams.get("session_id");

  const verifyPayment = async () => {
    try {
      if (!token || !session_id) return;

      const response = await axios.post(
        backendUrl + "/api/order/verifyStripePayment",
        { session_id },
        { headers: { token } }
      );

      if (response.data.success) {
        setCartItems({});
        navigate("/orders");
      } else {
        toast.error("Payment failed or cancelled");
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong during payment verification.");
      navigate("/cart");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);

  return <div></div>;
};

export default Verify;
