import React from "react";
import Slider from '@rc-component/slider';
import '@rc-component/slider/assets/index.css';
import wordLogo from './../assets/logo-wordmark.png'
import './../styles/NavBar.css';


export default function NavBar({ level, setLevel }) {
    return (
        <nav className="navbar">
            <div className="logo">
                <a href="#">
                    <img src={wordLogo} alt="Logo" />
                </a>
            </div>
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
        </nav>
    );
}