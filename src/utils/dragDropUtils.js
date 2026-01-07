// Utilidades para arrastrar y soltar
export const handleDragStart = (e, placeId) => {
    e.dataTransfer.setData('text/plain', placeId);
    e.currentTarget.classList.add('dragging');
};

export const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
};

// Función para mover un elemento en un array
export const moveItem = (array, fromIndex, toIndex) => {
    const newArray = [...array];
    const [movedItem] = newArray.splice(fromIndex, 1);
    newArray.splice(toIndex, 0, movedItem);
    return newArray;
};