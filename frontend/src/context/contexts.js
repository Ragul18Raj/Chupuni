import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);
export const ToastContext = createContext(null);

/* const { user, ready, login, register, logout } = useAuth();
   ready is false until the server has said who is logged in. */
export const useAuth = () => useContext(AuthContext);

/* const toast = useToast();  toast('Saved.'); */
export const useToast = () => useContext(ToastContext);
