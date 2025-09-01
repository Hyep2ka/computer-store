import React from "react";
import PopupMessage from "./PopupMessage";
import { CheckCircle, XCircle, X } from "lucide-react"; // icon từ lucide-react
import "../styles/PopupDecorator.css";

function PopupDecorator({ show, message, type, onClose }) {
  if (!show) return null;

  const renderIcon = () => {
    if (type === "success") return <CheckCircle className="popup-icon success" />;
    if (type === "error") return <XCircle className="popup-icon error" />;
    return null;
  };

  return (
    <div className="popup-decorator">
      {renderIcon()}
      <PopupMessage show={true} message={message} type={type} />
      <button className="popup-close" onClick={onClose}><X /></button>
    </div>
  );
}

export default PopupDecorator;