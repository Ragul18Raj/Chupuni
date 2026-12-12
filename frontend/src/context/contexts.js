import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);
export const ToastContext = createContext(null);

/* const { user, login, register, logout } = useAuth(); */
export const useAuth = () => useContext(AuthContext);

/* const toast = useToast();  toast('Saved.'); */
export const useToast = () => useContext(ToastContext);
