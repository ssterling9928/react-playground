import React, { useState } from "react";
import ColorBox from "./ColorBox";
import './../styles/Palette.css';

export default function Palette({ palette, level }) {

    return (
        <div className="palette">
            <div className="palette-colors">
                {palette.colors[level].map(color =>
                    <ColorBox key={color.id} color={color.hex} name={color.name} />
                )}
            </div>
            <div className="palette-footer">
                
            </div>
        </div>
    );

}