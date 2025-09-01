import React from "react";
import "../styles/PopupMessage.css";

function PopupMessage({ show, message, type }) {
  if (!show) return null;
  return <div className={`popup-message ${type}`}>{message}</div>;
}

export default PopupMessage;