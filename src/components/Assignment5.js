import React, { useState } from 'react';
import './styles/Assignment5.css';

const Assignment5 = () => {
  const [activeStyle, setActiveStyle] = useState('css');

  return (
    <div className="main-container">
      <h1 className="main-title">Assignment 5 - React CSS Styling</h1>
      
      <div className="button-group">
        <button onClick={() => setActiveStyle('css')} className="nav-button">
          CSS Classes
        </button>
        <button onClick={() => setActiveStyle('hover')} className="nav-button">
          Hover Effects
        </button>
        <button onClick={() => setActiveStyle('animation')} className="nav-button">
          Animations
        </button>
      </div>

      {activeStyle === 'css' && (
        <div className="css-container">
          <h3 className="css-title">CSS Classes</h3>
          <p className="css-text">
            This uses external CSS classes
          </p>
          <button className="css-button">Styled Button</button>
        </div>
      )}

      {activeStyle === 'hover' && (
        <div className="hover-container">
          <h3 className="hover-title">Hover Effects</h3>
          <p className="hover-text">
            Hover over elements to see effects
          </p>
          <button className="hover-button">Hover Me</button>
        </div>
      )}

      {activeStyle === 'animation' && (
        <div className="animation-container">
          <h3 className="animation-title">CSS Animations</h3>
          <p className="animation-text">
            This demonstrates CSS animations
          </p>
          <div className="animated-box">Animated Box</div>
        </div>
      )}

      <div className={`dynamic-section ${activeStyle}`}>
        <h3>Dynamic Section</h3>
        <p>Style changes based on selection: {activeStyle}</p>
      </div>
    </div>
  );
};

export default Assignment5;