import React, { useState } from "react";
import ColorBox from "./ColorBox";
import Slider from '@rc-component/slider';
import '@rc-component/slider/assets/index.css';
import './styles/Palette.css';

export default function Palette({ palette }) {

    const [level, setLevel] = useState(500);

    return (
        <div className="palette">
            <div className="slider">
                <Slider
                    defaultValue={500}
                    value={level}
                    min={100}
                    max={900}
                    step={100}
                    onChange={setLevel}
                />
            </div>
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