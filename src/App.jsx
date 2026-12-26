import Palette from './components/Palette';
import SeedPalettes from './SeedPalettes';

export default function App() {

    return (
        <Palette {...SeedPalettes[5]}/>
    );
}
