import React, { useEffect, useState } from "react";
import "./Notification.css";

const Notification = ({ message, type = "success" }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={`notification ${type}`}>
      <span className="notification-icon">
        {type === "success" ? "✅" : "⚠️"}
      </span>
      <span className="notification-message">{message}</span>
    </div>
  );
};

export default Notification;
