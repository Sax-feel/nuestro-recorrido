import React, { useState, useRef, useEffect, useCallback } from 'react';
import DraggableImage from './DraggableImage';
import '../styles/App.css';

const ImageCarousel = ({ images, onDragStart }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isSticky, setIsSticky] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [scrollDirection, setScrollDirection] = useState('none');
    const [lastScrollY, setLastScrollY] = useState(0);
    
    const carouselRef = useRef(null);
    const carouselSectionRef = useRef(null);
    const observerRef = useRef(null);
    const rafIdRef = useRef(null);

    // Detectar si es mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    // Configurar Intersection Observer para el sticky behavior
    useEffect(() => {
        if (isMobile || !carouselSectionRef.current) return;

        const handleScroll = () => {
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current);
            }

            rafIdRef.current = requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                
                // Determinar dirección del scroll
                if (Math.abs(currentScrollY - lastScrollY) > 5) {
                    const direction = currentScrollY > lastScrollY ? 'down' : 'up';
                    setScrollDirection(direction);
                    setLastScrollY(currentScrollY);
                }

                // Activar sticky solo en scroll descendente y cuando el carrusel está cerca del top
                if (carouselSectionRef.current) {
                    const rect = carouselSectionRef.current.getBoundingClientRect();
                    const isNearTop = rect.top < 100 && rect.top > -rect.height;
                    
                    if (scrollDirection === 'down' && isNearTop) {
                        setIsSticky(true);
                    } else if (scrollDirection === 'up' && currentScrollY < lastScrollY) {
                        setIsSticky(false);
                    }
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current);
            }
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY, scrollDirection, isMobile]);

    // Actualizar posición sticky cuando cambia el estado
    useEffect(() => {
        if (!carouselSectionRef.current || isMobile) return;

        if (isSticky) {
            carouselSectionRef.current.style.position = 'fixed';
            carouselSectionRef.current.style.top = '20px';
            carouselSectionRef.current.style.right = '20px';
            carouselSectionRef.current.style.width = 'calc(100% - 40px)';
            carouselSectionRef.current.style.maxWidth = '350px';
            carouselSectionRef.current.style.zIndex = '1000';
            carouselSectionRef.current.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.2)';
            carouselSectionRef.current.style.transition = 'all 0.3s ease';
        } else {
            carouselSectionRef.current.style.position = '';
            carouselSectionRef.current.style.top = '';
            carouselSectionRef.current.style.right = '';
            carouselSectionRef.current.style.width = '';
            carouselSectionRef.current.style.maxWidth = '';
            carouselSectionRef.current.style.zIndex = '';
            carouselSectionRef.current.style.boxShadow = '';
        }
    }, [isSticky, isMobile]);

    // Limpiar efectos al desmontar
    useEffect(() => {
        return () => {
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current);
            }
            
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, []);

    // Si las imágenes cambian, asegurarse de que el índice sea válido
    useEffect(() => {
        if (images.length > 0 && currentIndex >= images.length) {
            setCurrentIndex(Math.max(0, images.length - 1));
        }
    }, [images, currentIndex]);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => 
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    }, [images.length]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    }, [images.length]);

    const goToSlide = useCallback((index) => {
        setCurrentIndex(index);
    }, []);

    return (
        <div 
            ref={carouselSectionRef}
            className={`carousel-section ${isSticky ? 'sticky-active' : ''} ${isMobile ? 'mobile-view' : ''}`}
        >
            <div className="section-header">
                <h2 className="section-title">📸 Nuestros Momentos Especiales</h2>
                <p className="section-subtitle">Arrastra las imágenes al mapa para ordenar nuestra historia</p>
                <div className="carousel-indicators">
                    <span>{images.length > 0 ? `${currentIndex + 1} / ${images.length}` : '0 / 0'}</span>
                    <span className="available-count">{images.length} disponibles</span>
                    {!isMobile && isSticky && (
                        <span className="sticky-badge">📌 Fijo</span>
                    )}
                </div>
            </div>
            
            <div className="carousel-container" ref={carouselRef}>
                {images.length > 0 ? (
                    <>
                        <button className="carousel-button prev" onClick={prevSlide}>
                            ‹
                        </button>
                        
                        <div className="carousel-track-container">
                            <div 
                                className="carousel-track"
                                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                            >
                                {images.map((image, index) => (
                                    <div 
                                        key={image.id} 
                                        className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
                                    >
                                        <DraggableImage 
                                            image={image} 
                                            isActive={index === currentIndex}
                                            onDragStart={onDragStart}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <button className="carousel-button next" onClick={nextSlide}>
                            ›
                        </button>
                    </>
                ) : (
                    <div className="empty-carousel">
                        <div className="empty-carousel-content">
                            <div className="empty-icon">📸</div>
                            <h3>Todos los momentos están en el mapa</h3>
                            
                        </div>
                    </div>
                )}
            </div>
            
            {images.length > 0 && (
                <div className="carousel-dots">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Ir a imagen ${index + 1}`}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageCarousel;