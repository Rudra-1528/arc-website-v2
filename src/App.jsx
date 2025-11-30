import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConditionalBackground from './components/ConditionalBackground';

// Pages
import Home from './pages/Home';
import Applications from './pages/Applications';
import News from './pages/News';
import Team from './pages/Team';
import Thoughts from './pages/Thoughts';

function App() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        
        <ConditionalBackground isDark={isDark} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/news" element={<News />} />
            <Route path="/team" element={<Team />} />
            <Route path="/thoughts" element={<Thoughts />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;