import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DeliveryDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/delivery/orders');
      if (res.data.success) {
        setOrders(res.data.orders);
      } else {
        setError('Failed to fetch orders');
      }
    } catch (err) {
      setError('Server error or network error');
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchOrders(); // Fetch initially

    const interval = setInterval(fetchOrders, 5000); // Poll every 5 seconds
    return () => clearInterval(interval); // Clean up on unmount
  }, []);

  const acceptOrder = async (orderId) => {
    const partnerId = localStorage.getItem('partnerId'); // ensure this is saved after login
    try {
      await axios.post('http://localhost:4000/api/delivery/orders/accept', {
        orderId,
        partnerId
      });
      fetchOrders(); // refresh orders after accepting
    } catch (err) {
      console.error('Error accepting order:', err);
    }
  };

  return (
    <div>
      <h2>Available Orders</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {orders.length === 0 ? (
        <p>No available orders</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={{ border: '1px solid black', padding: '10px', marginBottom: '10px' }}>
            <p><strong>Customer:</strong> {order.userId?.name || 'Unknown'}</p>
            <p><strong>Address:</strong> {order.address?.street}, {order.address?.city}, {order.address?.state}, {order.address?.pincode}</p>
            <button onClick={() => acceptOrder(order._id)}>Accept Order</button>
          </div>
        ))
      )}
    </div>
  );
};

export default DeliveryDashboard;
