import React, { useEffect, useState } from 'react';
import '../styles/App.css';

const ConfettiCelebration = ({ onClose }) => {
    const [confetti, setConfetti] = useState([]);

    useEffect(() => {
        // Crear confeti de emojis
        const emojis = ['❤️', '💖', '💕', '😍', '🥰', '💑', '💏', '🎉', '✨', '🌟', '💝', '💘'];
        const newConfetti = [];
        
        for (let i = 0; i < 80; i++) {
            newConfetti.push({
                id: i,
                emoji: emojis[Math.floor(Math.random() * emojis.length)],
                left: Math.random() * 100,
                animationDelay: Math.random() * 3,
                fontSize: Math.random() * 25 + 20,
                fallDuration: Math.random() * 3 + 2,
                swingDuration: Math.random() * 2 + 1
            });
        }
        
        setConfetti(newConfetti);
        
        // NO cerramos automáticamente - solo con el botón
    }, []); // Removemos onClose de las dependencias para que no se cierre solo

    if (confetti.length === 0) return null;

    return (
        <div className="confetti-celebration">
            <div className="celebration-content">
                <h2 className="celebration-title">¡Historia Completa!</h2>
                <p className="celebration-message">Has ordenado perfectamente nuestro recorrido de amor</p>
                
                <div className="confetti-container">
                    {confetti.map((piece) => (
                        <div 
                            key={piece.id}
                            className="confetti-piece"
                            style={{
                                left: `${piece.left}%`,
                                animationDelay: `${piece.animationDelay}s`,
                                fontSize: `${piece.fontSize}px`,
                                animationDuration: `${piece.fallDuration}s`,
                                animationName: piece.id % 2 === 0 ? 'confettiFall' : 'confettiFall2'
                            }}
                        >
                            {piece.emoji}
                        </div>
                    ))}
                </div>
                
                <div className="final-message-container">
                    <p className="final-quote">"Aún quedan muchos lugares por marcar contigo."</p>
                    
                    <div className="success-message">
                        <p>🎉 ¡Felicidades! Has recordado cada momento especial en el orden correcto.</p>
                        <p>Envía esta pantalla a tu hombre :D Recibirás una recompensa</p>
                    </div>
                    
                    <button className="continue-button" onClick={onClose}>
                        Continuar Nuestro Viaje ❤️
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfettiCelebration;