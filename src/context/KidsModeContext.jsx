// Author: Princewill Ilomechine (A00478406)
/**
 * @file KidsModeContext.jsx
 * @description Manages the global child-friendly UI mode
 * across the Woodland website.
 */

import React, { createContext, useContext, useState } from 'react';

const KidsModeContext = createContext(null);

export function KidsModeProvider({ children }) {
  const [kidsMode, setKidsMode] = useState(false);

  const toggleKidsMode = () => {
    setKidsMode(previousMode => !previousMode);
  };

  return (
    <KidsModeContext.Provider value={{ kidsMode, toggleKidsMode }}>
      {children}
    </KidsModeContext.Provider>
  );
}

export function useKidsMode() {
  const context = useContext(KidsModeContext);

  if (!context) {
    throw new Error('useKidsMode must be used within KidsModeProvider');
  }

  return context;
}
