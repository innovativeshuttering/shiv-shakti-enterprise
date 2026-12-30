import { createContext, useContext } from 'react';

export const EnquiryContext = createContext(() => {});
export const useEnquiry = () => useContext(EnquiryContext);
