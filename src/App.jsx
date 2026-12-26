import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';
import { generatePalette } from './ColorHelpers';

export default function App() {

    return (
        <Palette palette={generatePalette(SeedPalettes[4])}/>
    );
}
