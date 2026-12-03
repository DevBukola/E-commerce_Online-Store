import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./index.module.css";


export default function Modal({ children, show, onClose, label, variant = "dialog" }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (show && !element.open) element.showModal();
    if (!show && element.open) element.close();
  }, [show]);

  function handleCancel(event) {
    event.preventDefault(); 
    onClose();
  }

  function handleClick(event) {
    if (event.target === dialog.current) onClose();
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={`${styles.modal} ${styles[variant]}`}
      aria-label={label}
      onCancel={handleCancel}
      onClick={handleClick}
    >
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
