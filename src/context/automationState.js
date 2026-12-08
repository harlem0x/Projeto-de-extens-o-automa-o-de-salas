import { createContext, useContext } from 'react';

export const AutomationContext = createContext(null);

export function useAutomation() {
  const context = useContext(AutomationContext);
  if (!context) {
    throw new Error('useAutomation deve ser utilizado dentro de um AutomationProvider.');
  }
  return context;
}
