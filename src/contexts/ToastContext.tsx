import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ToastContextType } from '../dtos/ToastContextType';
import type { Toast } from '../dtos/Toast';

const ToastContext = createContext<ToastContextType | undefined>(undefined)

type ToastProviderProps = {
  children: React.ReactNode
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children
}) => {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const addToast = useCallback((message: string, type: Toast['type'] = 'info', duration = 3000) => {
    const id = `${message.toLowerCase()}${type}`.replace(/\s+/g, '_')
    if (id === toasts[0]?.id) return

    const newToast: Toast = { id, message, type, duration }

    setToasts([newToast])

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
  }, [toasts, removeToast])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
  const context = useContext(ToastContext)

  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  return context
}