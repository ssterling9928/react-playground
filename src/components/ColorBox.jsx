import React, { useState } from 'react';
import './../styles/ColorBox.css'
import { Link } from 'react-router';
import { CopyToClipboard } from 'react-copy-to-clipboard';

export function ColorBox({ color, name, paletteId, colorId }) {

    const [copied, setCopied] = useState(false);
    const backgroundColor = { backgroundColor: color };

    function changeCopyState() {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    }

    return (
        <CopyToClipboard text={color} onCopy={changeCopyState}>
            <div className="color-box" style={backgroundColor}>
                <div className={`copy-overlay ${copied && "show"}`}
                    style={backgroundColor} >
                </div>
                <div className={`copy-message ${copied && "show"}`}>
                    <h1>Copied!</h1>
                    <p>{color}</p>
                </div>
                <div className="copy-container">
                    <div className="box-content">
                        <span>{name}</span>
                    </div>
                    <button className="copy-button">Copy</button>
                </div>
                {colorId && (
                    <span><Link to={`/palette/${paletteId}/${colorId}`}
                        className="see-more"
                        onClick={(e) => e.stopPropagation()}>More</Link>
                    </span>
                )}
            </div>
        </CopyToClipboard>
    );
}

export default ColorBox;
