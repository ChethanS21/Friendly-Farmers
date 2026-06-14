import React, { useState } from 'react';
import axios from 'axios';

const DeliverySignup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async () => {
    await axios.post('http://localhost:4000/api/delivery/signup', form);
    alert('Signup successful!');
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder='Name' onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder='Email' onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type='password' placeholder='Password' onChange={e => setForm({ ...form, password: e.target.value })} />
      <button onClick={handleSubmit}>Signup</button>
    </div>
  );
};

export default DeliverySignup;
