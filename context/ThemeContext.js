import { createContext } from "react";

const ThemeContext = createContext({
  colorScheme: "light",
  setColorScheme: () => {},
  theme: {
    background: "#ffffff",
    text: "#000000",
    button: "#007bff",
  },
});

export default ThemeContext;
