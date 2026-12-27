import { Link } from 'react-router';

export default function PaletteList({ palettes }) {
    return (
        <ul>
            {palettes.map(p => (
                <li key={p.id}>
                    <Link to={`/palette/${p.id}`}>{p.emoji} {p.paletteName}</Link>
                </li>
            ))}
        </ul>
    );
}