import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastBannerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const styles =
          toast.kind === 'error'
            ? 'bg-[#FFE4F1] border-[#D63B88] text-[#23232A]'
            : toast.kind === 'success'
            ? 'bg-[#E1F7F4] border-[#54ACA2] text-[#23232A]'
            : 'bg-[#FFFDF7] border-[#D3B6F2] text-[#23232A]';

        const Icon =
          toast.kind === 'error'
            ? AlertCircle
            : toast.kind === 'success'
            ? CheckCircle2
            : Info;

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 px-4 py-3 rounded-2xl border-2 shadow-lg ${styles}`}
          >
            <Icon className="w-5 h-5 shrink-0 mt-0.5 text-[#23232A]" />
            <p className="text-sm font-semibold leading-snug flex-1">{toast.text}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-0.5 rounded-lg hover:bg-black/5 cursor-pointer shrink-0"
              aria-label="Cerrar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
