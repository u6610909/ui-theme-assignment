import React from 'react';
import { useSettings } from '../SettingsContext';

const Header = () => {
  const { language } = useSettings();

  const text = {
    en: "Welcome",
    th: "ยินดีต้อนรับ"
  };

  return (
    <header style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
      <h1>{text[language]}</h1>
    </header>
  );
};

export default Header;