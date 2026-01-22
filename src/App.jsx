import { useState } from "react";
import Extension from "./components/Extension";
import Header from "./components/Header";


function App() {
  // Theme state: toggles between dark and light modes
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <div className={isDarkMode ? "dark-body" : "light-body"}>
      <Header
        isDarkMode={isDarkMode} // Current theme state
        setIsDarkMode={setIsDarkMode} // Setter to toggle theme
      />
      <Extension
        isDarkMode={isDarkMode} // Pass theme for styling down the tree
      />
    </div>
  );
}

export default App;
