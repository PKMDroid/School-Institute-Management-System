import { useContext } from 'react';
import { createContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export { AuthContext };
