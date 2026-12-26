import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';
import { generatePalette } from './ColorHelpers';
import NavBar from './components/NavBar';
import { useState } from 'react';

export default function App() {

    const [level, setLevel] = useState(500);

    return (
        <>
            <NavBar level={level} setLevel={setLevel} />
            <Palette palette={generatePalette(SeedPalettes[4])} level={level} />
        </>
    );
}
