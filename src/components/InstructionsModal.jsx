import React, { useEffect } from 'react';
import '../styles/App.css';

const InstructionsModal = ({ isOpen, onClose }) => {
    // Cerrar modal con Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="instructions-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">📋 Cómo Jugar</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>
                
                <div className="modal-content">
                    <div className="instructions-list">
                        <div className="instruction-step">
                            <div className="step-number">1</div>
                            <div className="step-content">
                                <h3>Explora el Carrusel</h3>
                                <p>Desliza para ver todos nuestros momentos especiales en la parte inferior</p>
                            </div>
                        </div>
                        
                        <div className="instruction-step">
                            <div className="step-number">2</div>
                            <div className="step-content">
                                <h3>Arrastra al Mapa</h3>
                                <p>Toma una imagen del carrusel y arrástrala al mapa central</p>
                                <div className="drag-demo">
                                    <span className="drag-target">Mapa</span>
                                    <span className="arrow">←</span>
                                    <span className="drag-source">Carrusel</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="instruction-step">
                            <div className="step-number">3</div>
                            <div className="step-content">
                                <h3>Ordena Cronológicamente</h3>
                                <p>Coloca los momentos en el orden correcto de nuestra historia</p>
                            </div>
                        </div>
                        
                        <div className="instruction-step">
                            <div className="step-number">4</div>
                            <div className="step-content">
                                <h3>Completa el Mapa</h3>
                                <p>Cuando todos estén en orden, ¡celebraremos juntos con una sorpresa especial!</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="tips-section">
                        <h3>💡 Consejos</h3>
                        <ul className="tips-list">
                            <li>Puedes reordenar los momentos en el mapa arrastrándolos entre sí</li>
                            <li>Usa el botón "Verificar Orden" cuando creas que está todo correcto</li>
                            <li>Presiona "Reiniciar Juego" para empezar desde cero</li>
                        </ul>
                    </div>
                    
                    <div className="romantic-message">
                        <p>Este juego recorre algunos momentos de nuestra historia de amor. Cada momento es especial y único. ¡Disfruta recordando cada instante!</p>
                    </div>
                </div>
                
                <div className="modal-footer">
                    <button className="start-button" onClick={onClose}>
                        ¡Empezar a Jugar! ❤️
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InstructionsModal;