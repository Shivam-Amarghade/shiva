import React from 'react';

const AlertMessage = ({ type, message, onClose }) => {
    if (!message) return null;

    let baseClasses = "mb-6 flex items-start gap-3 p-4 rounded-r-lg border-l-4 shadow-sm transition-all duration-300 relative";
    let typeClasses = "";
    let Icon = null;

    switch (type) {
        case 'success':
            typeClasses = "bg-green-50 border-green-500 text-green-800";
            Icon = () => (
                <svg className="w-5 h-5 text-green-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            );
            break;
        case 'error':
            typeClasses = "bg-red-50 border-red-500 text-red-800";
            Icon = () => (
                <svg className="w-5 h-5 text-red-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            );
            break;
        case 'warning':
            typeClasses = "bg-yellow-50 border-yellow-500 text-yellow-800";
            Icon = () => (
                <svg className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
            );
            break;
        case 'info':
        default:
            typeClasses = "bg-blue-50 border-blue-500 text-blue-800";
            Icon = () => (
                <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            );
            break;
    }

    return (
        <div className={`${baseClasses} ${typeClasses}`} role="alert">
            <Icon />
            <div className="flex-1">
                <p className="text-sm font-semibold leading-relaxed">{message}</p>
            </div>
            {onClose && (
                <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors ml-4 focus:outline-none"
                    aria-label="Close alert"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            )}
        </div>
    );
};

export default AlertMessage;
