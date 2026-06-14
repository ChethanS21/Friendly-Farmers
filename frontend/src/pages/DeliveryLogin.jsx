import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DeliveryLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:4000/api/delivery/login', form);
      if (res.data.success) {
        // Save token and partnerId in localStorage
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('partnerId', res.data.partner._id);

        alert('Login successful!');
        navigate('/delivery-dashboard'); // redirect to dashboard
      } else {
        setError(res.data.message || 'Login failed');
      }
    } catch (err) {
      setError('Server error or network error');
    }
  };

  return (
    <div>
      <h2>Delivery Partner Login</h2>
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={handleSubmit}>Login</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default DeliveryLogin;
