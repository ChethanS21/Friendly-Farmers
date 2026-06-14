import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

const socket = io("http://localhost:4000"); // Backend socket URL

const Chat = ({ currentUserId }) => {
  const [messages, setMessages] = useState([]);
  const [receiverId, setReceiverId] = useState(""); // farmer or customer ID
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    if (currentUserId && receiverId) {
      axios.get(`/api/messages/get?senderId=${currentUserId}&receiverId=${receiverId}`)
        .then(res => setMessages(res.data));
    }
  }, [currentUserId, receiverId]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, []);

  const sendMessage = () => {
    const messageData = {
      senderId: currentUserId,
      receiverId,
      message: newMsg
    };

    socket.emit("send_message", messageData);
    axios.post("/api/messages/send", messageData);
    setNewMsg("");
  };

  return (
    <div>
      <h2>Chat</h2>
      <select onChange={(e) => setReceiverId(e.target.value)}>
        {/* Dynamically populate farmer/customer list here */}
        <option value="">Select user to chat</option>
        <option value="FARMER_USER_ID_1">Farmer A</option>
        <option value="CUSTOMER_USER_ID_1">Customer B</option>
      </select>

      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div key={idx}>
            <strong>{msg.senderId === currentUserId ? "You" : "Them"}:</strong> {msg.message}
          </div>
        ))}
      </div>
      

      <input value={newMsg} onChange={(e) => setNewMsg(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
