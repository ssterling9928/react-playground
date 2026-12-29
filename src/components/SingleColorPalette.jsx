import React, { useState } from 'react';
import { Link, useParams } from 'react-router';
import { generatePalette } from '../ColorHelpers';
import ColorBox from './ColorBox';
import './../styles/Palette.css';

const SingleColorPalette = ({ palettes, format }) => {

  const { paletteId, colorId } = useParams();

  const seed = palettes.find(p => p.id === paletteId);
  if (!seed) return <h1>Palette not found</h1>;

  const palette = generatePalette(seed);

  const shades = Object.values(palette.colors)
    .flat()
    .filter(color => color.id === colorId)
    .slice(1);

  if (shades.length === 0) return <h1>Color not found</h1>;



  return (
    <div className="palette">
      <div className="palette-colors">
        {shades.map(shade => (
          <ColorBox key={shade.name} color={shade[format]} name={shade.name} />
        ))}
        <div className="back-box">
          <Link to={`/palette/${paletteId}`}>Go back</Link>
        </div>
      </div>
    </div>
  );
};
export default SingleColorPalette;