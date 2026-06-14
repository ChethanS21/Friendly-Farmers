// src/components/ChatBox.jsx
import React, { useState } from "react";
import MessageItem from "./MessageItem";

const ChatBox = ({ messages, onSendMessage, userId }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage({ text, userId });
      setText("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
        {messages.map((msg, index) => (
          <MessageItem key={index} message={msg} isOwn={msg.userId === userId} />
        ))}
      </div>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", borderTop: "1px solid #ccc", padding: "10px" }}
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
