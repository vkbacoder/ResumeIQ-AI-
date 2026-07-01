// File: src/App.jsx
import React from 'react';
import Home from './pages/Home';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Home />
      </main>
    </div>
  );
}

export default App;