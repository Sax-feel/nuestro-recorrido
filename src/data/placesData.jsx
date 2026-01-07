// Datos de los lugares especiales - fácilmente personalizables
const placesData = [
    {
        id: 1,
        title: "Nuestra primera cita",
        description: "Aquel día donde salimos por primera vez solo los dos juntos",
        correctOrder: 1,
        imageUrl: `${process.env.PUBLIC_URL}/images/PIPIRIPI.jpg`,
        color: "#f8d7da",
    },
    {
        id: 2,
        title: "Gran confesión!",
        description: "Saliendo de clases algo tan inesperado pero que me llenó de alegría",
        correctOrder: 2,
        imageUrl: `${process.env.PUBLIC_URL}/images/teleferico.jpeg`,
        color: "#d1ecf1",
    },
    {
        id: 3,
        title: "Nuestro primer beso",
        description: "Tanta tensión que se sentía en aquel momento",
        correctOrder: 3,
        imageUrl: `${process.env.PUBLIC_URL}/images/killi.jpg`,
        color: "#d4edda",
    },
    {
        id: 4,
        title: "Salida al Parque de las Culturas",
        description: "Algo sumamente especial para mí",
        correctOrder: 4,
        imageUrl: `${process.env.PUBLIC_URL}/images/parqueCulturas.jpeg`,
        color: "#f8d7da",
    },
    {
        id: 5,
        title: "Festejando San Valentin juntos",
        description: "Una tarde soleada donde tuvimos nuestro primer picnic",
        correctOrder: 5,
        imageUrl: `${process.env.PUBLIC_URL}/images/jardinBotanico.jpg`,
        color: "#d1ecf1",
    },
    {
        id: 6,
        title: "Primera salida al Cine juntos",
        description: "Aunque no salió como debió fue un gran recuerdo que espero repitamos",
        correctOrder: 6,
        imageUrl: `${process.env.PUBLIC_URL}/images/cinebol.jpeg`,
        color: "#d4edda",
    },
];

// Función para mezclar aleatoriamente el orden
export const getShuffledPlaces = () => {
    return [...placesData].sort(() => Math.random() - 0.5);
};

// Función para verificar el orden
export const checkOrder = (orderedPlaces) => {
    return orderedPlaces.every((place, index) => place.correctOrder === index + 1);
};

export default placesData;