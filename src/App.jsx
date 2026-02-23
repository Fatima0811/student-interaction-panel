import { useState, useEffect } from "react";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-br from-blue-100 to-purple-100 text-gray-800"
      }`}
    >
      <div className="w-full max-w-lg p-8 rounded-2xl shadow-2xl backdrop-blur-md bg-white/70 dark:bg-gray-900/70 transition-all duration-500">

        <h1 className="text-3xl font-bold text-center mb-8">
          🎓 Student Interaction Panel
        </h1>

        {/* Login Section */}
        <div className="mb-6 p-4 rounded-xl bg-gray-100 dark:bg-gray-800 shadow">
          <h2 className="text-lg font-semibold mb-2">
            {isLoggedIn ? "✅ User Logged In" : "❌ User Logged Out"}
          </h2>

          <button
            onClick={() => setIsLoggedIn(!isLoggedIn)}
            className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition duration-300 shadow-md hover:shadow-lg"
          >
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>

        {/* Click Counter */}
        <div className="mb-6 p-4 rounded-xl bg-gray-100 dark:bg-gray-800 shadow">
          <h2 className="text-lg font-semibold mb-2">
            Total Clicks: <span className="text-green-500">{count}</span>
          </h2>

          <button
            onClick={() => setCount(count + 1)}
            className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition duration-300 shadow-md hover:shadow-lg"
          >
            Click Me
          </button>
        </div>

        {/* Theme Switcher */}
        <div className="mb-6 text-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-6 py-2 rounded-full bg-purple-500 hover:bg-purple-600 text-white transition duration-300 shadow-md hover:shadow-lg"
          >
            Switch to {darkMode ? "Light ☀️" : "Dark 🌙"} Mode
          </button>
        </div>

        {/* Feedback Input */}
        <div className="p-4 rounded-xl bg-gray-100 dark:bg-gray-800 shadow">
          <input
            type="text"
            placeholder="Enter feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />

          <p className="mt-3 text-sm">
            Your Feedback: <span className="font-semibold">{feedback}</span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;