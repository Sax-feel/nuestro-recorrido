import React from 'react';
import MapItem from './MapItem';
import '../styles/App.css';

const MapContainer = ({ mapItems, onDrop, onDragOver, onReorder, onReturnToCarousel, isCorrect }) => {
    
    const handleDropOnContainer = (e) => {
        e.preventDefault();
        
        // Si hay datos de arrastre, es un drop normal
        if (e.dataTransfer.types.includes('text/plain')) {
            onDrop(e);
        }
    };

    const handleDragOverContainer = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        // Si está vacío, mostrar efecto de drop
        if (mapItems.length === 0) {
            e.currentTarget.classList.add('drag-over');
        }
    };

    const handleDragLeave = (e) => {
        e.currentTarget.classList.remove('drag-over');
    };

    return (
        <div className="map-section">
            <div className="section-header">
                <h2 className="section-title">📍 Mapa de Nuestro Amor</h2>
                <p className="section-subtitle">Coloca aquí los momentos en el orden correcto de nuestra historia</p>
                <div className="progress-indicator">
                    <span>Progreso: {mapItems.length}/{6} momentos</span>
                    <div className="progress-bar">
                        <div 
                            className="progress-fill" 
                            style={{ width: `${(mapItems.length / 6) * 100}%` }}
                        ></div>
                    </div>
                </div>
            </div>
            
            <div 
                className={`map-container ${mapItems.length === 0 ? 'empty' : ''}`}
                onDragOver={handleDragOverContainer}
                onDragLeave={handleDragLeave}
                onDrop={handleDropOnContainer}
            >
                {mapItems.length === 0 ? (
                    <div className="empty-map">
                        <div className="map-placeholder">
                            <div className="map-heart">💖</div>
                            <p>Arrastra aquí los momentos especiales desde el carrusel</p>
                            <p className="map-hint">Comienza desde el primer encuentro hasta el momento más reciente</p>
                            <div className="map-grid">
                                {[...Array(6)].map((_, index) => (
                                    <div key={index} className="map-slot">
                                        <span className="slot-number">{index + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="map-items-container">
                        {mapItems.map((item, index) => (
                            <MapItem
                                key={item.id}
                                item={item}
                                index={index}
                                totalItems={mapItems.length}
                                onReorder={onReorder}
                                onReturnToCarousel={onReturnToCarousel}
                            />
                        ))}
                    </div>
                )}
                
                {isCorrect && mapItems.length === 6 && (
                    <div className="map-complete-indicator">
                        <span className="complete-icon">✅</span>
                        <span>¡Orden correcto! Nuestra historia está completa</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MapContainer;