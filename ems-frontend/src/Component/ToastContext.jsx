import React, { createContext, useContext, useState, useEffect } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const [theme, setTheme] = useState(() => localStorage.getItem('app-theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('app-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const addToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            removeToast(id);
        }, 4000);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast, theme, toggleTheme }}>
            {children}
            {/* Toast Container */}
            <div 
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    zIndex: 9999,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                }}
            >
                {toasts.map(toast => (
                    <div 
                        key={toast.id}
                        className={`alert alert-${toast.type === 'success' ? 'success' : toast.type === 'danger' ? 'danger' : 'info'} alert-dismissible fade show shadow-lg mb-0`}
                        role="alert"
                        style={{ minWidth: '280px', borderRadius: '8px' }}
                    >
                        <strong>{toast.type === 'success' ? '✅ Success' : toast.type === 'danger' ? '❌ Error' : 'ℹ️ Info'}: </strong>
                        {toast.message}
                        <button type="button" className="btn-close" onClick={() => removeToast(toast.id)}></button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
