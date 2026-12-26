import React from "react";
import './styles/Palette.css';
import ColorBox from "./ColorBox";

export default function Palette({ colors }) {

    return (
        <div className="palette">
            <div className="palette-colors">
                {colors.map(color =>
                    <ColorBox key={color.name} color={color.color} name={color.name} />
                )}
            </div>
            <div className="palette-footer">
                
            </div>
        </div>
    );

}