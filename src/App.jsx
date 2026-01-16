import React from 'react';
import { SettingsProvider, useSettings } from './SettingsContext';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import PreviewCard from './components/PreviewCard';
import './App.css';

// We need a wrapper component to access the context for the main div class
const MainLayout = () => {
  const { theme } = useSettings();

  return (
    <div className={`app-container ${theme}`}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
};

function App() {
  return (
    // Wrap the entire app in the Provider
    <SettingsProvider>
      <MainLayout />
    </SettingsProvider>
  );
}

export default App;