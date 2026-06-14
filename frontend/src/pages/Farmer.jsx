import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Farmer = () => {
    const navigate = useNavigate();
    const [isRegistered, setIsRegistered] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:4000/api/farmer/signup", formData);
            if (response.data.success) {
                alert("Registration successful. Please login.");
                setIsRegistered(true);
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Signup failed:", error);
            alert("Error during signup. Try again.");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:4000/api/farmer/login", {
                email: formData.email,
                password: formData.password,
            });

            if (response.data.success) {
                localStorage.setItem("farmerToken", response.data.token); // store token
                navigate("/admin/dashboard"); // redirect
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Login failed:", error);
            alert("Error during login. Try again.");
        }
    };

    return (
        <div className="flex flex-col items-center p-5">
            {!isRegistered ? (
                <form onSubmit={handleRegister} className="w-full max-w-md">
                    <h2 className="text-xl font-bold mb-4">Farmer Registration</h2>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full p-2 border mb-4"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-2 border mb-4"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full p-2 border mb-4"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-green-500 text-white px-4 py-2 rounded">
                        Register
                    </button>
                </form>
            ) : (
                <form onSubmit={handleLogin} className="w-full max-w-md">
                    <h2 className="text-xl font-bold mb-4">Farmer Login</h2>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-2 border mb-4"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full p-2 border mb-4"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded">
                        Login
                    </button>
                </form>
            )}
        </div>
    );
};

export default Farmer;
