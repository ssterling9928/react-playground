import React, { useState } from "react";
import ColorBox from "./ColorBox";
import './../styles/Palette.css';

export default function Palette({ palette, level, format }) {

    const colorBoxes = palette.colors[level].map(color => (
        <ColorBox key={color.id} color={color[format]} name={color.name} />
    ));

    return (
        <div className="palette">
            <div className="palette-colors">
                {colorBoxes}
            </div>
            <div className="palette-footer">
                {palette.paletteName}
                <span className="emoji">{palette.emoji}</span>
            </div>
        </div>
    );

}