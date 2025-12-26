import { useState } from "react";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-[320px] text-center">
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        <Counter />
      </div>
    </div>
  );
}

export default App;

