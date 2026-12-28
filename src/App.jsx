import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';
import PaletteList from './components/PaletteList';
import NavBar from './components/NavBar';
import ColorBox from './components/ColorBox';
import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Route, Routes } from 'react-router';
import { colors } from '@mui/material';
import './styles/App.css';

export default function App() {

    const [level, setLevel] = useState(500);
    const [format, setFormat] = useState("hex");

    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <NavBar level={level} setLevel={setLevel} format={format} onSetFormat={setFormat} />
            <Routes>
                <Route path="/" element={<PaletteList palettes={SeedPalettes} />} />
                <Route path="/palette/:id" element={<Palette palettes={SeedPalettes} level={level} format={format} />} />
                <Route path="/palette/:paletteId/:colorId" element={<ColorBox color={colors[500]} name="example" />} />
            </Routes>        
        </BrowserRouter>
    );
}
