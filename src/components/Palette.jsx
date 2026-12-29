import React, { useState } from "react";
import { useParams } from "react-router";
import { generatePalette } from './../ColorHelpers';
import ColorBox from "./ColorBox";
import './../styles/Palette.css';

export default function Palette({ palettes, level, format }) {

    const { id } = useParams();

    const seed = palettes.find(p => p.id === id);
    if (!seed) return <h1>Palette not found</h1>;

    const palette = generatePalette(seed);

    const colorBoxes = palette.colors[level].map(color => (
        <ColorBox key={color.id} color={color[format]} name={color.name} paletteId={id} colorId={color.id} />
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