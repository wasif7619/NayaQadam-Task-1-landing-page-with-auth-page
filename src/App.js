import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import './App.css';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); 
  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  return (
    <div className="app">
      <LandingPage onOpenAuth={openAuthModal} />
      {showAuthModal && (
        <AuthModal mode={authMode} onClose={closeAuthModal} />
      )}
    </div>
  );
}

export default App;