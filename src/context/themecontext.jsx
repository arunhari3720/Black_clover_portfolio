// src/context/themecontext.jsx

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import themeManager from "../animations/manager/themeManager";
import { themes } from "./themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    themeManager.getTheme()
  );

  useEffect(() => {
    const unsubscribe = themeManager.subscribe(
      (newTheme) => {
        setTheme(newTheme);
      }
    );

    return unsubscribe;
  }, []);

  const changeTheme = (newTheme) => {
    themeManager.changeTheme(newTheme);
  };

  const currentTheme = themes[theme];

  return (
    <ThemeContext.Provider
      value={{
        theme,
        currentTheme,

        changeTheme,

        isAsta: theme === "asta",
        isYuno: theme === "yuno",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}