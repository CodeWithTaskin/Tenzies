// context/AppContext.jsx
import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [gameNum, setGameNum] = useState(null);
  const [idx, setIdx] = useState([]);

  return (
    <AppContext.Provider value={{ gameNum, setGameNum, idx, setIdx }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
