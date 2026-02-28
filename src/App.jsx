import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatAutoGives from './components/WhatAutoGives';
import './index.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <WhatAutoGives />
    </div>
  );
}

export default App;
