import React from "react";
import  ThemeProvider from "./components/provider/ThemeProvider";
import useTheme from "./useTheme";
import CV from "./components/CV";
import "./styles.css";

function InnerApp() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}` }   >
      <h1>Penggunaan Theme Dark dan Light pada CV</h1>
      <button onClick={toggleTheme}>
        {theme === "dark" ? "🌞 Switch to Light" : "🌙 Switch to Dark"}
      </button>
            {/* ✅ render CV */}
      <CV />
    </div>
  );
}

// Bungkus dengan ThemeProvider
export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}