import React from 'react';
import './styles/ColorBox.css'

export function ColorBox({ color, name }) {

  return (
    <div className="color-box" style={{ backgroundColor: color }}>
        <div className="copy-container">
            <div className="box-content">
                <span>{name}</span>
            </div>
            <button className="copy-button">Copy</button>
        </div>
        <span className="see-more">More</span>
    </div>
  );
}

export default ColorBox;
