import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import MapContainer from './components/MapContainer';
import ImageCarousel from './components/ImageCarousel';
import InstructionsModal from './components/InstructionsModal';
import ConfettiCelebration from './components/ConfettiCelebration';
import { getShuffledPlaces, checkOrder } from './data/placesData';
import './styles/App.css';

function App() {
    const [availablePlaces, setAvailablePlaces] = useState([]);
    const [mapPlaces, setMapPlaces] = useState([]);
    const [isCorrect, setIsCorrect] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);

    // Inicializar lugares disponibles
    useEffect(() => {
        const shuffledPlaces = getShuffledPlaces();
        setAvailablePlaces(shuffledPlaces);
    }, []);

    // Verificar el orden cuando cambia mapPlaces
    useEffect(() => {
        if (mapPlaces.length === 6) {
            const correct = checkOrder(mapPlaces);
            setIsCorrect(correct);
            
            if (correct) {
                setShowCelebration(true);
            }
        } else {
            setIsCorrect(false);
        }
    }, [mapPlaces]);

    // Manejar inicio de arrastre
    const handleDragStart = useCallback((placeId) => {
        setIsDragging(true);
    }, []);

    // Manejar soltar en el mapa
    const handleDropOnMap = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        
        const placeId = e.dataTransfer.getData('text/plain');
        const place = availablePlaces.find(p => p.id.toString() === placeId);
        
        if (place && !mapPlaces.find(p => p.id === place.id)) {
            setMapPlaces([...mapPlaces, place]);
            setAvailablePlaces(availablePlaces.filter(p => p.id !== place.id));
        }
    }, [availablePlaces, mapPlaces]);

    // Manejar arrastrar sobre el mapa
    const handleDragOverMap = useCallback((e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }, []);

    // Reordenar items en el mapa
    const handleReorderMap = useCallback((draggedId, newIndex) => {
        const draggedIndex = mapPlaces.findIndex(p => p.id.toString() === draggedId);
        
        if (draggedIndex !== -1 && draggedIndex !== newIndex) {
            const newPlaces = [...mapPlaces];
            const [draggedItem] = newPlaces.splice(draggedIndex, 1);
            
            const adjustedIndex = newIndex > draggedIndex ? newIndex - 1 : newIndex;
            newPlaces.splice(adjustedIndex, 0, draggedItem);
            setMapPlaces(newPlaces);
        }
    }, [mapPlaces]);

    // Devolver un item al carrusel
    const handleReturnToCarousel = useCallback((placeId) => {
        const place = mapPlaces.find(p => p.id.toString() === placeId);
        
        if (place) {
            const newMapPlaces = mapPlaces.filter(p => p.id.toString() !== placeId);
            setMapPlaces(newMapPlaces);
            setAvailablePlaces([...availablePlaces, place]);
            
            if (showCelebration) {
                setShowCelebration(false);
            }
        }
    }, [mapPlaces, availablePlaces, showCelebration]);

    // Reiniciar juego
    const resetGame = useCallback(() => {
        const shuffledPlaces = getShuffledPlaces();
        setAvailablePlaces(shuffledPlaces);
        setMapPlaces([]);
        setIsCorrect(false);
        setShowCelebration(false);
    }, []);

    // Verificar orden
    const checkOrderClick = useCallback(() => {
        if (mapPlaces.length === 6) {
            const correct = checkOrder(mapPlaces);
            setIsCorrect(correct);
            
            if (correct) {
                setShowCelebration(true);
            } else {
                showErrorMessage(
                    '¡El orden no es correcto!', 
                    'Inténtalo de nuevo. Recuerda el orden cronológico de nuestra historia.'
                );
            }
        } else {
            showErrorMessage(
                '¡Faltan momentos!', 
                `Necesitas colocar todos los momentos en el mapa primero.\nTienes ${mapPlaces.length} de 6 momentos colocados.`
            );
        }
    }, [mapPlaces]);

    // Función para mostrar mensajes de error
    const showErrorMessage = useCallback((title, message) => {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 30px;
                border-radius: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                text-align: center;
                z-index: 1000;
                border: 3px solid #f8d7da;
                animation: fadeIn 0.3s ease;
                max-width: 400px;
                width: 90%;
            ">
                <h3 style="color: #e9b4b9; margin-bottom: 15px; font-family: 'Dancing Script', cursive; font-size: 2rem;">${title}</h3>
                <p style="margin-bottom: 20px; line-height: 1.5; color: #666;">${message}</p>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: #e9b4b9;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-family: 'Poppins', sans-serif;
                    font-weight: 500;
                    transition: all 0.3s ease;
                " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">Entendido</button>
            </div>
        `;
        document.body.appendChild(errorMsg);
        
        setTimeout(() => {
            if (errorMsg.parentElement) {
                errorMsg.remove();
            }
        }, 5000);
    }, []);

    // Cerrar celebración
    const handleCloseCelebration = useCallback(() => {
        setShowCelebration(false);
        resetGame();
    }, [resetGame]);

    // Mostrar/ocultar instrucciones
    const toggleInstructions = useCallback(() => {
        setShowInstructions(prev => !prev);
    }, []);

    return (
        <div className="app-container">
            <Header onInstructionsClick={toggleInstructions} />
            
            <div className="main-container">
                
                <MapContainer 
                    mapItems={mapPlaces}
                    onDrop={handleDropOnMap}
                    onDragOver={handleDragOverMap}
                    onReorder={handleReorderMap}
                    onReturnToCarousel={handleReturnToCarousel}
                    isCorrect={isCorrect}
                />
                
                <ImageCarousel 
                    images={availablePlaces}
                    onDragStart={handleDragStart}
                />
            </div>
            
            <div className="controls">
                <button className="control-button reset-button" onClick={resetGame}>
                    <span>🔄</span> Reiniciar Juego
                </button>
                <button className="control-button check-button" onClick={checkOrderClick}>
                    <span>✓</span> Verificar Orden
                </button>
            </div>
            
            <InstructionsModal 
                isOpen={showInstructions}
                onClose={toggleInstructions}
            />
            
            {showCelebration && (
                <ConfettiCelebration onClose={handleCloseCelebration} />
            )}
        </div>
    );
}

export default App;