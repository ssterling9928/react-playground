import React from 'react';
import './styles/ColorBox.css'

export function ColorBox({ color, name }) {

  return (
    <div className="color-box" style={{ backgroundColor: color }}>
        <span>{name}</span>
        <span>MORE</span>
    </div>
  );
}

export default ColorBox;
