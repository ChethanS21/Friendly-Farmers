// src/components/MessageItem.jsx
import React from "react";

const MessageItem = ({ message, isOwn }) => {
  return (
    <div
      style={{
        alignSelf: isOwn ? "flex-end" : "flex-start",
        background: isOwn ? "#DCF8C6" : "#FFF",
        padding: "10px",
        margin: "5px 0",
        borderRadius: "10px",
        maxWidth: "60%",
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
      }}
    >
      <p style={{ margin: 0 }}>{message.text}</p>
    </div>
  );
};

export default MessageItem;
