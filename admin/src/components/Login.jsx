import axios from 'axios'
import React, { useState } from "react";
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Login =({setToken}) => {

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin', {email,password})
            if ( response.data.success) {
                setToken(response.data.token)
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(response.message)
            
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center w-full">
            <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md">
                <h1 className="text-2xl font-bold mb-4">Farmer Panel</h1>
                <form onSubmit={onSubmitHandler}>
                    <div className="mb-3 min-w-72">
                        <p className="text-sm font-medium text-gray-700 mb-2">Email Address</p>
                        <input onChange={(e)=>setEmail(e.target.value)} value={email} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none" type="email" placeholder="your@email.com" required/>
                    </div>
                    <div className="mb-3 min-w-72">
                        <p className="text-sm font-medium text-gray-700 mb-2">Password</p>
                        <input onChange={(e)=>setPassword(e.target.value)} value={password} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none" type="password" placeholder="enter Your password" required/>
                    </div>
                    <button className="mt-2 w-full py-2 px-4 rounded-md text-white bg-black cursor-pointer" type="submit">Login</button>
                </form>
            </div>
        </div>
    )
}
export default Login
// import axios from 'axios';
// import React, { useState } from "react";
// import { backendUrl } from '../config';
// import { toast } from 'react-toastify';

// const Login = ({ setToken }) => {
//     const [isRegistered, setIsRegistered] = useState(true); // toggle login/register
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         password: ''
//     });

//     const handleChange = (e) => {
//         setFormData(prev => ({
//             ...prev,
//             [e.target.name]: e.target.value
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const endpoint = isRegistered ? "/api/farmer/login" : "/api/farmer/signup";

//         try {
//             const response = await axios.post(`${backendUrl}${endpoint}`, formData);
//             if (response.data.success) {
//                 toast.success(response.data.message);
//                 if (isRegistered) {
//                     setToken && setToken(response.data.token); // if setToken is used
//                     // Optionally redirect using navigate('/admin') if using react-router
//                 } else {
//                     setIsRegistered(true); // switch to login after registration
//                 }
//             } else {
//                 toast.error(response.data.message);
//             }
//         } catch (error) {
//             toast.error(error?.response?.data?.message || "Something went wrong");
//             console.error(error);
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center w-full">
//             <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md w-full">
//                 <h1 className="text-2xl font-bold mb-4">{isRegistered ? "Farmer Login" : "Farmer Registration"}</h1>
//                 <form onSubmit={handleSubmit}>
//                     {!isRegistered && (
//                         <div className="mb-3">
//                             <p className="text-sm font-medium text-gray-700 mb-2">Name</p>
//                             <input
//                                 type="text"
//                                 name="name"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 className="w-full px-3 py-2 border rounded-md"
//                                 placeholder="Enter Name"
//                                 required
//                             />
//                         </div>
//                     )}
//                     <div className="mb-3">
//                         <p className="text-sm font-medium text-gray-700 mb-2">Email</p>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             className="w-full px-3 py-2 border rounded-md"
//                             placeholder="your@email.com"
//                             required
//                         />
//                     </div>
//                     <div className="mb-3">
//                         <p className="text-sm font-medium text-gray-700 mb-2">Password</p>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             className="w-full px-3 py-2 border rounded-md"
//                             placeholder="Enter your password"
//                             required
//                         />
//                     </div>
//                     <button
//                         type="submit"
//                         className="mt-2 w-full py-2 px-4 rounded-md text-white bg-black">
//                         {isRegistered ? "Login" : "Register"}
//                     </button>
//                 </form>

//                 <p className="mt-4 text-center text-sm">
//                     {isRegistered ? "Don't have an account?" : "Already have an account?"}
//                     <button
//                         onClick={() => setIsRegistered(prev => !prev)}
//                         className="text-blue-500 ml-1 underline"
//                     >
//                         {isRegistered ? "Register" : "Login"}
//                     </button>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Login;
