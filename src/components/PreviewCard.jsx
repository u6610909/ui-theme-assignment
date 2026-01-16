import React from 'react';
import { useSettings } from '../SettingsContext';

const PreviewCard = () => {
  const { theme, language } = useSettings();

  const text = {
    en: "This is your preference preview.",
    th: "นี่คือหน้าตัวอย่างการตั้งค่า"
  };

  return (
    <div className={`preview-card ${theme}`} style={{ padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h2>Preview Card</h2>
      <p><strong>Current Theme:</strong> {theme.toUpperCase()}</p>
      <p><strong>Current Language:</strong> {language.toUpperCase()}</p>
      <hr />
      <p style={{ fontSize: '1.2em', fontStyle: 'italic' }}>
        "{text[language]}"
      </p>
    </div>
  );
};

export default PreviewCard;