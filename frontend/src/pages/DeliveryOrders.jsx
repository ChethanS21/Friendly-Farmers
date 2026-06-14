import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DeliveryOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.get('/api/delivery/orders');
    setOrders(res.data);
  };

  const acceptOrder = async (orderId) => {
    const partnerId = localStorage.getItem('deliveryId');
    const res = await axios.post('/api/delivery/accept', { orderId, partnerId });
    if (res.data.success) {
      alert("Order Accepted");
      fetchOrders(); // refresh
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>Pending Orders</h2>
      {orders.map(order => (
        <div key={order._id}>
          <p>Order ID: {order._id}</p>
          <p>Customer: {order.customerName}</p>
          <p>Address: {order.deliveryAddress}</p>
          <button onClick={() => acceptOrder(order._id)}>Accept Order</button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default DeliveryOrders;
