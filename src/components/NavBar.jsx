import React, { useState } from "react";
import Slider from '@rc-component/slider';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import '@rc-component/slider/assets/index.css';
import wordLogo from './../assets/logo-wordmark.png'
import './../styles/NavBar.css';
import { useMatch } from 'react-router';


export default function NavBar({ level, setLevel, format, onSetFormat }) {

    const isPalettePage = useMatch('/palette/:id');
    const [ openSnackbar, setOpenSnackbar ] = useState(false);

    function closeSnackbar() {
        setOpenSnackbar(false);
    }

    function handleFormatChange(event) {
        onSetFormat(event.target.value)
        setOpenSnackbar(true);
    }

    return (
        <nav className="navbar">
            <div className="logo">
                <a href={import.meta.env.BASE_URL}>
                    <img src={wordLogo} alt="Logo" />
                </a>
            </div>
            {isPalettePage && (
                <div className="slider-container">
                <span>Level: {level}</span>
                <div className="slider">
                    <Slider
                        value={level}
                        min={100}
                        max={900}
                        step={100}
                        onChange={setLevel}
                    />
                </div>
            </div>
            )}
            <div className="select-container">
                <Select value={format} onChange={handleFormatChange}>
                    <MenuItem value="hex">HEX - #ffffff</MenuItem>
                    <MenuItem value="rgb">RGB - rgb(255, 255, 255)</MenuItem>
                    <MenuItem value="rgba">RGBA - rgba(255, 255, 255, 1)</MenuItem>
                </Select>
            </div>
            <Snackbar
                anchorOrigin={{ vertical: "bottom", horizontal: "left"}}
                open={openSnackbar}
                autoHideDuration={3000}
                message={
                    <span id="message-id">
                        Format Changed To {format.toUpperCase()}
                    </span>
                }
                action={[
                    <IconButton color="inherit" aria-label="Close" onClick={closeSnackbar}>
                        <CloseIcon onClick={closeSnackbar}/>
                    </IconButton>
                ]}
                onClose={closeSnackbar}
            >
            </Snackbar>
        </nav>
    );
}