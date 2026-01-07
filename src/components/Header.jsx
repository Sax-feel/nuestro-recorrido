import React from 'react';
import '../styles/App.css';

const Header = ({ onInstructionsClick }) => {
    return (
        <header className="header">
            <div className="header-top">
                <button className="instructions-button" onClick={onInstructionsClick}>
                    <span className="button-icon">📋</span>
                    <span className="button-text">Instrucciones</span>
                </button>
                <div className="header-hearts">
                    <span>❤️</span>
                    <span>💕</span>
                    <span>🥰</span>
                </div>
            </div>
            
            <h1 className="title">Nuestro Recorrido</h1>
            <p className="subtitle">Un mapa interactivo de nuestro amor - Arrastra los momentos al mapa en orden cronológico</p>
            
        </header>
    );
};

export default Header;