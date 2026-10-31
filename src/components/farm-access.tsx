import { createContext, useContext } from 'react';

export const GuestAccessContext = createContext(false);
export const useGuestAccess = () => useContext(GuestAccessContext);