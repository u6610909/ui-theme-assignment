import React from 'react';
import { useSettings } from '../SettingsContext';

const SettingsPanel = () => {
  const { setTheme, setLanguage, resetSettings, theme, language } = useSettings();

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px' }}>
      <h3>Settings / การตั้งค่า</h3>
      
      {/* Theme Selector */}
      <div style={{ marginBottom: '10px' }}>
        <label style={{ marginRight: '10px' }}>Theme:</label>
        <button 
          onClick={() => setTheme('light')} 
          disabled={theme === 'light'}
        >
          Light
        </button>
        <button 
          onClick={() => setTheme('dark')} 
          disabled={theme === 'dark'}
          style={{ marginLeft: '5px' }}
        >
          Dark
        </button>
      </div>

      {/* Language Selector */}
      <div style={{ marginBottom: '10px' }}>
        <label style={{ marginRight: '10px' }}>Language:</label>
        <button 
          onClick={() => setLanguage('en')}
          disabled={language === 'en'}
        >
          EN
        </button>
        <button 
          onClick={() => setLanguage('th')}
          disabled={language === 'th'}
          style={{ marginLeft: '5px' }}
        >
          TH
        </button>
      </div>

      {/* Reset Button */}
      <button 
        onClick={resetSettings}
        style={{ marginTop: '10px', backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px' }}
      >
        Reset to Defaults
      </button>
    </div>
  );
};

export default SettingsPanel;