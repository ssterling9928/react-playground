import React, { useState } from "react";
import './styles/Palette.css';
import ColorBox from "./ColorBox";
import Slider from '@rc-component/slider';
import '@rc-component/slider/assets/index.css';

export default function Palette({ palette }) {

    const [level, setLevel] = useState(500);

    return (
        <div className="palette">
            <Slider
                defaultValue={500}
                value={level}
                min={100}
                max={900}
                step={100}
                onChange={setLevel}
            />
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