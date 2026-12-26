import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';
import { generatePalette } from './ColorHelpers';

export default function App() {

    console.log(generatePalette(SeedPalettes[4]))
    return (
        <Palette {...SeedPalettes[5]}/>
    );
}
