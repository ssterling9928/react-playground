import { Link } from 'react-router';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';


const Grid = styled('div')({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '1rem',
    padding: '2rem',
    width: '50%',
    height: '50%',
    margin: '0 auto',
});

const PaletteCard = styled('div')(({ theme }) => ({
    position: 'relative',       // the link and button position against this
    padding: theme.spacing(1),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 8,
    '&:hover': {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        boxShadow: theme.shadows[4],
    },
}));

const CardLink = styled(Link)({
    color: 'inherit',
    textDecoration: 'none',
    '&::after': {               // invisible layer covering the card
        content: '""',
        position: 'absolute',
        inset: 0,
    },
});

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

const DeleteButton = styled(IconButton)({
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 1,                  // above the link's layer
});

export default function PaletteList({ palettes }) {
    return (
        <Grid>
            {palettes.map(p => (
                <PaletteCard key={p.id}>
                    <Preview>
                        {p.colors.map(c => (
                            <div key={c.name} style={{ backgroundColor: c.color }} />
                        ))}
                    </Preview>
                    <Title>
                        <CardLink to={`/palette/${p.id}`}>{p.paletteName}</CardLink>
                        <span>{p.emoji}</span>
                    </Title>
                    <DeleteButton aria-label={`Delete ${p.paletteName}`} onClick={() => onDelete(p.id)}>
                        <DeleteIcon />
                    </DeleteButton>
                </PaletteCard>
            ))}
        </Grid>
    );
}