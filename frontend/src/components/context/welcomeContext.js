import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie"; 

const WelcomeContext = createContext();

export function WelcomeProvider({ children }) {
  const [hasVisitedWelcome, setHasVisitedWelcome] = useState(false);

  useEffect(() => {
    const visited = Cookies.get("hasVisitedWelcome");
    if (visited === "true") {
      setHasVisitedWelcome(true);
    }
  }, []);

  const updateWelcomeSession = () => {
    Cookies.set("hasVisitedWelcome", "true", { expires: 1 }); 
    setHasVisitedWelcome(true);
  };

  return (
    <WelcomeContext.Provider value={{ hasVisitedWelcome, updateWelcomeSession }}>
      {children}
    </WelcomeContext.Provider>
  );
}

export function useWelcomeContext() {
  return useContext(WelcomeContext);
}
