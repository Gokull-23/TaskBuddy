import { useEffect } from 'react';

export default function ToastNotification({ message, show, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000); // Auto close after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    show && (
      <div className='toast-notification'>
        <div className='toast-content'>
          <span className='toast-icon'></span>
          <p>{message}</p>
        </div>
      </div>
    )
  );
}