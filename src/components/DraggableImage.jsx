import React, { useState } from 'react';
import '../styles/App.css';

const DraggableImage = ({ image, isActive, onDragStart }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragStart = (e) => {
        setIsDragging(true);
        e.dataTransfer.setData('text/plain', image.id);
        e.dataTransfer.effectAllowed = 'move';
        
        // Crear un elemento fantasma personalizado
        const dragImage = document.createElement('div');
        dragImage.className = 'drag-ghost';
        dragImage.innerHTML = `
            <div style="background-color: ${image.color}; padding: 10px; border-radius: 10px;">
                <strong>${image.title}</strong>
            </div>
        `;
        document.body.appendChild(dragImage);
        e.dataTransfer.setDragImage(dragImage, 0, 0);
        
        setTimeout(() => {
            document.body.removeChild(dragImage);
        }, 0);
        
        if (onDragStart) {
            onDragStart(image.id);
        }
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    return (
        <div 
            className={`draggable-image ${isActive ? 'active' : ''} ${isDragging ? 'dragging' : ''}`}
            draggable="true"
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="image-wrapper">
                <img 
                    src={image.imageUrl} 
                    alt={image.title}
                    className="carousel-image"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                    }}
                />
                <div className="image-overlay">
                    <h3 className="image-title">{image.title}</h3>
                    <p className="image-description">{image.description}</p>
                    <div className="image-date">{image.date}</div>
                    <div className="drag-hint">
                        <span className="drag-icon">↔️</span>
                        <span>Arrastra al mapa</span>
                    </div>
                </div>
                {isDragging && <div className="drag-overlay">Suelta en el mapa</div>}
            </div>
        </div>
    );
};

export default DraggableImage;