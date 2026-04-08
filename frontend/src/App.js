import React from "react";
import Home from "./pages/Home"
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center">Notes App</h1>
      <Home />
    </div>
  );
}

export default App;
