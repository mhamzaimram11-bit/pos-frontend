import { createContext, useContext, useState, useCallback } from "react";
import Toast from "../components/Toast";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, status = 200) => {
    if (toasts.length > 0) return;

    const id = Date.now();

    const text = Array.isArray(message) ? message.join(", ") : message;

    let type;
    if (status >= 200 && status < 300) {
  type = "success";
} else if (status >= 400 && status < 500) {
  type = "error"; 
} else if (status >= 500 && status < 600) {
  type = "error"; 
}

    setToasts([{ id, message: text, type }]);


    setTimeout(() => {
      setToasts([]);
    }, 3000);
  }, [toasts]); 
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
