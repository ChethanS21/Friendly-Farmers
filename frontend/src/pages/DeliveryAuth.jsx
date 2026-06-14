import React, { useState } from 'react';
import axios from 'axios';

const DeliveryAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async () => {
    const url = isLogin
      ? 'http://localhost:4000/api/delivery/login'
      : 'http://localhost:4000/api/delivery/signup';

    try {
      const res = await axios.post(url, form);

      if (res.data.success) {
        if (isLogin) {
          // Login success
          localStorage.setItem('partnerToken', res.data.token);
          localStorage.setItem('partnerId', res.data.partner._id);
          alert('Login successful!');
          window.location.href = '/delivery-dashboard'; // redirect to dashboard
        } else {
          // Signup success - now switch to login view
          alert('Signup successful! Please login.');
          setIsLogin(true); // switch to login form
          setForm({ name: '', email: '', password: '' }); // reset form
        }
      } else {
        alert(res.data.message || `${isLogin ? 'Login' : 'Signup'} failed`);
      }
    } catch (err) {
      alert('Server error. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center mb-4">
          {isLogin ? 'Delivery Partner Login' : 'Delivery Partner Signup'}
        </h2>

        {!isLogin && (
          <input
            className="w-full p-2 mb-4 border rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
          onClick={handleSubmit}
        >
          {isLogin ? 'Login' : 'Signup'}
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <span
            className="text-blue-500 cursor-pointer underline"
            onClick={() => {
              setIsLogin(!isLogin);
              setForm({ name: '', email: '', password: '' }); // reset form on toggle
            }}
          >
            {isLogin ? 'Signup' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default DeliveryAuth;
