/**
 * Regional landing pages (/cuyes-reproductores/[region]). Each carries its
 * own altitude/climate notes and adaptation advice so the pages answer a real
 * question for buyers in that region instead of repeating one template.
 * Distances are approximate road distances from the city of Cusco.
 */

export type Region = {
    slug: string;
    name: string;
    cities: string[];
    altitude: string;
    distance: string;
    climate: string;
    intro: string;
    adaptation: string[];
    faqs: { question: string; answer: string }[];
};

export const REGIONS: Region[] = [
    {
        slug: "cusco",
        name: "Cusco",
        cities: ["Cusco", "Sicuani", "Urubamba", "Quillabamba", "Espinar", "Yauri"],
        altitude: "3,400 m (ciudad) – 4,100 m (Layo)",
        distance: "Nuestra sede está en San Sebastián, Cusco",
        climate: "Clima andino frío, con heladas en la noche y sol intenso en el día.",
        intro: "Criamos nuestros reproductores en Layo (Canas) a 4,100 m y los entregamos en nuestra sede de San Sebastián. Son cuyes nacidos y criados en las mismas condiciones de altura y frío de tu granja en Cusco.",
        adaptation: [
            "Los cuyes llegan adaptados al frío y a la altura de la región: no necesitan un periodo especial de aclimatación.",
            "Protege el galpón de corrientes de aire frío por la noche y de la helada; el frío extremo afecta sobre todo a las crías.",
            "Mantén el mismo tipo de alimento durante la primera semana y haz cualquier cambio de forma gradual.",
        ],
        faqs: [
            { question: "¿Dónde recojo mis reproductores en Cusco?", answer: "En nuestra sede de Cusco, a la altura del 3er paradero de San Sebastián, o coordinamos la entrega por WhatsApp. También puedes visitar la granja principal en Layo (Canas)." },
            { question: "¿Puedo ver los cuyes antes de comprarlos?", answer: "Sí. Agenda una visita por WhatsApp a la sede de Cusco o a la granja en Layo, y te enviamos fotos y videos de los ejemplares disponibles." },
        ],
    },
    {
        slug: "puno",
        name: "Puno",
        cities: ["Puno", "Juliaca", "Ayaviri", "Azángaro", "Ilave"],
        altitude: "3,800 – 4,000 m",
        distance: "Aprox. 390 km desde Cusco por la carretera Cusco – Puno",
        climate: "Altiplano frío y seco, con heladas frecuentes y fuerte radiación solar.",
        intro: "Nuestra granja de Layo está a 4,100 m, en la ruta entre Cusco y Puno. Los reproductores Saosini crecen en un clima muy parecido al del altiplano puneño, por eso se adaptan rápido a granjas de Puno y Juliaca.",
        adaptation: [
            "La altura y el frío son similares a los de nuestra granja: la adaptación suele ser rápida.",
            "En el altiplano el riesgo principal es la helada: usa galpones cerrados con buena cama y evita pozas expuestas al viento.",
            "Asegura forraje o alimento balanceado constante en época seca, cuando escasea el pasto verde.",
        ],
        faqs: [
            { question: "¿Envían cuyes reproductores a Puno y Juliaca?", answer: "Sí, enviamos al sur del Perú, incluidos Puno y Juliaca. Coordinamos el transporte por WhatsApp para que los cuyes viajen protegidos del frío." },
            { question: "¿Los cuyes de Cusco se adaptan al altiplano?", answer: "Sí. Nuestros reproductores se crían a 4,100 m, una altura y un clima muy similares a los del altiplano de Puno." },
        ],
    },
    {
        slug: "arequipa",
        name: "Arequipa",
        cities: ["Arequipa", "Cayma", "Majes", "Camaná", "Chivay"],
        altitude: "2,300 m (ciudad); hasta 3,600 m en el Colca",
        distance: "Aprox. 500 km desde Cusco",
        climate: "Clima seco y templado en la ciudad, con días soleados y noches frescas.",
        intro: "Los reproductores criados en altura llegan con buena rusticidad a Arequipa. Al bajar a un clima más templado, el cuidado principal es el calor del mediodía y la ventilación del galpón.",
        adaptation: [
            "Al bajar de 4,100 m a una zona más cálida, ofrece sombra y buena ventilación: el calor les afecta más que el frío.",
            "Agua fresca siempre disponible y alimento en las horas más frescas del día durante las primeras semanas.",
            "Evita la sobrepoblación en jaulas o pozas mientras los cuyes se adaptan a la temperatura.",
        ],
        faqs: [
            { question: "¿Envían cuyes reproductores a Arequipa?", answer: "Sí, Arequipa está dentro de nuestra zona de envíos al sur del Perú. Coordinamos el transporte y la entrega por WhatsApp." },
            { question: "¿Los cuyes de altura se adaptan al clima de Arequipa?", answer: "Sí, con cuidados básicos: sombra, ventilación y agua fresca durante las primeras semanas, porque el calor es el principal factor de estrés." },
        ],
    },
    {
        slug: "apurimac",
        name: "Apurímac",
        cities: ["Abancay", "Andahuaylas", "Chalhuanca"],
        altitude: "2,400 – 2,900 m",
        distance: "Aprox. 200 km de Cusco a Abancay",
        climate: "Valles templados con temporada de lluvias marcada.",
        intro: "Apurímac tiene una fuerte tradición en la crianza de cuyes. Nuestros reproductores de altura aportan rusticidad y buen tamaño para mejorar la genética de granjas en Abancay y Andahuaylas.",
        adaptation: [
            "En valles templados controla la humedad del galpón en temporada de lluvias: la cama húmeda favorece enfermedades.",
            "Ventila bien y evita el calor acumulado en techos de calamina.",
            "Introduce a los nuevos reproductores en pozas separadas unos días antes de juntarlos con tus animales.",
        ],
        faqs: [
            { question: "¿Envían reproductores a Abancay y Andahuaylas?", answer: "Sí, enviamos al sur del Perú. Escríbenos por WhatsApp para coordinar el transporte hacia Apurímac." },
            { question: "¿Por qué comprar reproductores para mejorar mi granja?", answer: "Introducir machos seleccionados de otra línea ayuda a mejorar el tamaño, la conversión y la prolificidad, y reduce la consanguinidad de tu plantel." },
        ],
    },
    {
        slug: "lima",
        name: "Lima",
        cities: ["Lima", "Lurín", "Pachacámac", "Huaral", "Cañete"],
        altitude: "0 – 500 m (costa)",
        distance: "Aprox. 1,100 km desde Cusco",
        climate: "Costa húmeda, templada en invierno y calurosa en verano.",
        intro: "También enviamos reproductores a Lima. Al llegar de 4,100 m a la costa, el manejo de las primeras semanas es clave: el calor y la humedad son el mayor reto para cuyes criados en altura.",
        adaptation: [
            "Recibe a los cuyes en un galpón fresco y ventilado, con sombra; en verano evita las horas de más calor.",
            "Vigila la humedad y cambia la cama con más frecuencia para prevenir problemas respiratorios.",
            "Da agua fresca a voluntad y no los juntes de inmediato con tu plantel: obsérvalos unos días por separado.",
        ],
        faqs: [
            { question: "¿Envían cuyes reproductores a Lima?", answer: "Sí. Enviamos a Lima; los envíos a ciudades principales suelen tardar entre 24 y 48 horas. Coordinamos el transporte por WhatsApp." },
            { question: "¿Los cuyes de altura se adaptan a la costa?", answer: "Sí, con un buen manejo de las primeras semanas: sombra, ventilación, agua fresca y control de la humedad, porque el calor es su principal factor de estrés." },
        ],
    },
];

export const regionBySlug = (slug: string) => REGIONS.find((r) => r.slug === slug);
