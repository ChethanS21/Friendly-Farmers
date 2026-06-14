// admin/src/pages/FarmerLogin.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FarmerLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:4000/api/farmer/login", formData);
      if (response.data.success) {
        localStorage.setItem("farmerToken", response.data.token);
        navigate("/add"); // Redirect to Add.jsx
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Farmer Login</h2>
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-4"
          onChange={handleInputChange}
          value={formData.email}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-4"
          onChange={handleInputChange}
          value={formData.password}
          required
        />
        <button type="submit" className="bg-black text-white px-4 py-2 w-full">Login</button>
      </form>
    </div>
  );
};

export default FarmerLogin;
