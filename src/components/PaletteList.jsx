import { Link } from 'react-router';
import { styled } from '@mui/material/styles';


const Grid = styled('div')({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '1rem',
    padding: '2rem',
    width: '50%',
    height: '50%',
    margin: '0 auto',
});

const PaletteCard = styled(Link)(({ theme }) => ({
    padding: theme.spacing(1),
    border: '1px solid $(theme.palette.divider)',
    borderRadius: 8,
    textDecoration: 'none',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    color: 'inherit',
    '&:hover': {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        boxShadow: theme.shadows[4],
    }
}));

const Preview = styled('div')({
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    height: 120,
    borderRadius: 4,
    overflow: 'hidden',
});

const Title = styled('div')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: theme.spacing(1),
}));

export default function PaletteList({ palettes }) {
    return (
        <Grid>
            {palettes.map(p => (
                <PaletteCard key={p.id} to={`/palette/${p.id}`}>
                    <Preview>
                        {p.colors.map(c => (
                            <div key={c.name} style={{ backgroundColor: c.color }} />
                        ))}
                    </Preview>
                    <Title>
                        <span>{p.paletteName}</span>
                        <span>{p.emoji}</span>
                    </Title>
                </PaletteCard>
            ))}
        </Grid>
    );
}