import React, { createContext, useContext, ReactNode } from 'react';
import { useTriageFlow } from '../hooks/useTriageFlow';

type TriageContextType = ReturnType<typeof useTriageFlow>;

const TriageContext = createContext<TriageContextType | undefined>(undefined);

export const TriageProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const triageFlow = useTriageFlow();

  return (
    <TriageContext.Provider value={triageFlow}>
      {children}
    </TriageContext.Provider>
  );
};

export const useTriageContext = (): TriageContextType => {
  const context = useContext(TriageContext);
  if (context === undefined) {
    throw new Error('useTriageContext must be used within a TriageProvider');
  }
  return context;
};

