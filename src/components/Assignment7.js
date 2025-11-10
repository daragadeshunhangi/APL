import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [primaryColor, setPrimaryColor] = useState('#007bff');
  const [fontSize, setFontSize] = useState('16');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const themes = {
    light: {
      backgroundColor: '#ffffff',
      color: '#333333',
      cardBg: '#f8f9fa',
      borderColor: '#dee2e6'
    },
    dark: {
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      cardBg: '#2d2d2d',
      borderColor: '#444444'
    }
  };

  const value = {
    theme,
    toggleTheme,
    primaryColor,
    setPrimaryColor,
    fontSize,
    setFontSize,
    themes: themes[theme]
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemeControls = () => {
  const { theme, toggleTheme, primaryColor, setPrimaryColor, fontSize, setFontSize } = useTheme();

  return (
    <div style={{ padding: '20px', marginBottom: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Theme Controls</h3>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button 
          onClick={toggleTheme}
          style={{
            padding: '8px 16px',
            backgroundColor: primaryColor,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        
        <div>
          <label>Color: </label>
          <input 
            type="color" 
            value={primaryColor}
            onChange={(e) => setPrimaryColor(e.target.value)}
          />
        </div>
        
        <div>
          <label>Font Size: </label>
          <input 
            type="range" 
            min="12" 
            max="24" 
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
          />
          <span>{fontSize}px</span>
        </div>
      </div>
    </div>
  );
};

const ThemedCard = ({ title, children }) => {
  const { themes, primaryColor, fontSize } = useTheme();
  
  return (
    <div style={{
      backgroundColor: themes.cardBg,
      color: themes.color,
      padding: '20px',
      margin: '10px',
      borderRadius: '8px',
      border: `2px solid ${themes.borderColor}`,
      fontSize: `${fontSize}px`
    }}>
      <h3 style={{ color: primaryColor, marginTop: 0 }}>{title}</h3>
      {children}
    </div>
  );
};

const Assignment7 = () => {
  const { themes, primaryColor, fontSize } = useTheme();

  return (
    <div style={{
      backgroundColor: themes.backgroundColor,
      color: themes.color,
      minHeight: '100vh',
      padding: '20px',
      fontSize: `${fontSize}px`,
      transition: 'all 0.3s ease'
    }}>
      <h1 style={{ textAlign: 'center', color: primaryColor }}>
        Assignment 7 - Theme Customization
      </h1>
      
      <ThemeControls />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <ThemedCard title="Sample Card 1">
          <p>This card adapts to the current theme settings.</p>
          <button style={{
            backgroundColor: primaryColor,
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Themed Button
          </button>
        </ThemedCard>
        
        <ThemedCard title="Sample Card 2">
          <p>Font size and colors change dynamically.</p>
          <ul>
            <li>Dynamic theming</li>
            <li>Color customization</li>
            <li>Font size control</li>
          </ul>
        </ThemedCard>
        
        <ThemedCard title="Sample Card 3">
          <p>All components use the theme context.</p>
          <div style={{
            padding: '10px',
            backgroundColor: primaryColor,
            color: 'white',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            Primary Color Preview
          </div>
        </ThemedCard>
      </div>
    </div>
  );
};

const Assignment7WithProvider = () => {
  return (
    <ThemeProvider>
      <Assignment7 />
    </ThemeProvider>
  );
};

export default Assignment7WithProvider;