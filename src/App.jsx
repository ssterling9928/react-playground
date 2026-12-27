import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';
import { generatePalette } from './ColorHelpers';
import NavBar from './components/NavBar';
import { useState } from 'react';
import { colors } from '@mui/material';
import './styles/App.css';

export default function App() {

    const [level, setLevel] = useState(500);
    const [format, setFormat] = useState("hex");

    return (
        <div class="app-container">
            <NavBar level={level} setLevel={setLevel} format={format} onSetFormat={setFormat}/>
            <Palette palette={generatePalette(SeedPalettes[1])} level={level} format={format}/>
        </div>
    );
}
