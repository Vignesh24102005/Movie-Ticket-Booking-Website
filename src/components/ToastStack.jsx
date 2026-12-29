import React from 'react';
import { CloseIcon } from './Icons.jsx';

export default function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="cb-toast-stack no-print" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`cb-toast d-flex justify-content-between align-items-start gap-2 ${
            toast.type === 'success' ? 'toast-success' : toast.type === 'error' ? 'toast-error' : ''
          }`}
        >
          <span className="small">{toast.message}</span>
          <button
            type="button"
            className="btn btn-link btn-sm p-0 text-muted-cb"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
