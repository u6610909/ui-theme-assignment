import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the Context
const SettingsContext = createContext();

// Create the Provider
export const SettingsProvider = ({ children }) => {
  // Default State
  const defaultSettings = {
    theme: 'light',
    language: 'en',
  };

  const [settings, setSettings] = useState(defaultSettings);

  // Requirement 2: Load from localStorage (useEffect)
  useEffect(() => {
    const savedSettings = localStorage.getItem('app-settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []); // Empty dependency array = runs once on mount

  // Requirement 3: Save to localStorage (useEffect)
  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
  }, [settings]); // Runs whenever 'settings' changes

  // Actions
  const setTheme = (theme) => {
    setSettings((prev) => ({ ...prev, theme }));
  };

  const setLanguage = (language) => {
    setSettings((prev) => ({ ...prev, language }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider
      value={{
        theme: settings.theme,
        language: settings.language,
        setTheme,
        setLanguage,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

// Custom hook for easy access
export const useSettings = () => useContext(SettingsContext);