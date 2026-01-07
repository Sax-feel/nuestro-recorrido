import React, { useState } from 'react';
import '../styles/App.css';

const MapItem = ({ item, index, totalItems, onReorder, onReturnToCarousel }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [dragPosition, setDragPosition] = useState(null);

    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', item.id);
        e.dataTransfer.effectAllowed = 'move';
        
        // Crear un elemento fantasma más pequeño
        const dragImage = document.createElement('div');
        dragImage.className = 'map-drag-ghost';
        dragImage.innerHTML = `
            <div style="background-color: ${item.color}; padding: 8px; border-radius: 8px; font-size: 14px;">
                <strong>${item.title}</strong>
            </div>
        `;
        document.body.appendChild(dragImage);
        e.dataTransfer.setDragImage(dragImage, 0, 0);
        
        setTimeout(() => {
            document.body.removeChild(dragImage);
        }, 0);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        const rect = e.currentTarget.getBoundingClientRect();
        const relativeY = e.clientY - rect.top;
        const height = rect.height;
        
        if (relativeY < height / 2) {
            setDragPosition('top');
        } else {
            setDragPosition('bottom');
        }
        
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
        setDragPosition(null);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        setDragPosition(null);
        
        const draggedId = e.dataTransfer.getData('text/plain');
        if (draggedId && onReorder) {
            const targetIndex = index;
            const position = dragPosition;
            
            // Determinar la nueva posición basada en la posición del drop
            let newIndex = targetIndex;
            if (position === 'bottom') {
                newIndex = targetIndex + 1;
            }
            
            onReorder(draggedId, newIndex);
        }
    };

    const handleDragEnd = () => {
        setIsDragOver(false);
        setDragPosition(null);
    };

    // Función para devolver al carrusel - SIN CONFIRM
    const handleReturnClick = () => {
        if (onReturnToCarousel) {
            onReturnToCarousel(item.id);
        }
    };  

    return (
        <div 
            className={`map-item ${isDragOver ? 'drag-over' : ''} ${dragPosition ? `drag-${dragPosition}` : ''}`}
            draggable="true"
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            style={{ borderColor: item.color }}
        >
            
            <div className="map-item-content">
                <div className="map-item-image">
                    <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="map-image"
                    />
                </div>
                <div className="map-item-info">
                    <h3 className="map-item-title">{item.title}</h3>
                    <div className="map-item-drag-hint">
                        <span>{item.description}</span>
                    </div>
                    <div className="map-item-drag-hint">
                        <strong>↕️ Arrastra para reordenar</strong>
                    </div>
                </div>
                <span className="number-circle">{index + 1}</span>
            </div>
            
            {isDragOver && (
                <div className={`drop-indicator ${dragPosition}`}>
                    <div className="indicator-line"></div>
                    <div className="indicator-text">
                        {dragPosition === 'top' ? 'Mover antes' : 'Mover después'}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MapItem;