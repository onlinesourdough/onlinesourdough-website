import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useTheme } from "../hooks/use-theme";

type ThemeContextValue = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useTheme("onlinesourdough-theme");
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useBakeryTheme() {
  return useContext(ThemeContext);
}
