// Datos detallados para todos los departamentos de Colombia

interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

interface TourPlan {
  name: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  includes: string[];
  itinerary: ItineraryDay[];
}

interface Restaurant {
  name: string;
  type: string;
  priceRange: string;
  description: string;
  image: string;
  specialties?: string[];
  rating?: number;
}

interface GastronomyItem {
  name: string;
  description: string;
  image: string;
  price: string;
}

interface Gastronomy {
  description: string;
  typicalDishes: GastronomyItem[];
  drinks: GastronomyItem[];
  desserts: GastronomyItem[];
}

interface Hotel {
  name: string;
  category: string;
  location: string;
  price: string;
  promo: string;
  description: string;
  image: string;
  amenities: string[];
  rating: number;
}

interface TouristSite {
  name: string;
  description: string;
  image: string;
  hours: string;
  price: string;
  duration: string;
  highlights?: string[];
  tips?: string[];
}

interface DetailedInfo {
  history: string;
  climate: string;
  bestTime: string;
  population: string;
}

export interface DepartmentDetail {
  name: string;
  region: string;
  description: string;
  price: string;
  image: string;
  gallery: string[];
  highlights: string[];
  detailedInfo: DetailedInfo;
  tourPlans: TourPlan[];
  restaurants: Restaurant[];
  gastronomy: Gastronomy;
  hotels: Hotel[];
  touristSites: TouristSite[];
}

export const detailedDepartments: Record<string, DepartmentDetail> = {
  'Bogotá D.C.': {
    name: 'Bogotá D.C.',
    region: 'Distrito Capital',
    description: 'Capital vibrante con museos de clase mundial, gastronomía diversa e historia colonial.',
    price: 'Desde $450.000 COP',
    image: 'https://cdn.pixabay.com/photo/2019/03/22/02/32/bogota-4072370_1280.jpg',
    gallery: [
      'https://colombia.co/sites/default/files/articles/banner-bogota-colombia.webp',
      'https://www.ciencuadras.com/blog/wp-content/uploads/2022/06/Destacado_Que-tanto-sabes-de-tu-barrio.jpg',
      'https://imagenes.portafolio.co/files/image_1200_600/uploads/2025/04/25/680bf7616c630.jpeg'
    ],
    highlights: ['Museo del Oro', 'Monserrate', 'Candelaria', 'Zona T'],

    // Información detallada
    detailedInfo: {
      history: 'Bogotá, fundada en 1538, es la capital de Colombia y el corazón político, económico y cultural del país. Ubicada a 2,640 metros sobre el nivel del mar, ofrece una mezcla única de modernidad y tradición colonial.',
      climate: 'Clima frío de montaña, temperatura promedio de 14°C',
      bestTime: 'Todo el año, especialmente diciembre-febrero y julio-agosto',
      population: '8 millones de habitantes'
    },

    // Planes turísticos
    tourPlans: [
      {
        name: 'Bogotá Histórica y Cultural',
        duration: '3 días / 2 noches',
        price: '$450.000 COP',
        description: 'Explora el corazón histórico de Bogotá visitando museos icónicos, barrios coloniales y miradores espectaculares.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.-BofdVTgxBwqQVz_bdGZbQHaEz?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Alojamiento 2 noches', 'Desayunos', 'Tours guiados', 'Entradas a museos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada y Centro Histórico',
            activities: [
              'Recepción en el aeropuerto',
              'Check-in hotel en La Candelaria',
              'Tour guiado por el barrio histórico de La Candelaria',
              'Visita al Museo del Oro (250 años de historia)',
              'Cena en restaurante típico',
            ]
          },
          {
            day: 2,
            title: 'Monserrate y Zona Norte',
            activities: [
              'Desayuno en el hotel',
              'Ascenso al Cerro de Monserrate en teleférico',
              'Almuerzo con vista panorámica',
              'Tour por la Zona Rosa y Parque de la 93',
              'Cena libre',
            ]
          },
          {
            day: 3,
            title: 'Gastronomía y Despedida',
            activities: [
              'Desayuno típico',
              'Tour gastronómico por Paloquemao',
              'Visita a cafetería de especialidad',
              'Traslado al aeropuerto',
            ]
          },
        ],
      },
      {
        name: 'Bogotá Gastronómica Premium',
        duration: '2 días / 1 noche',
        price: '$580.000 COP',
        description: 'Descubre los sabores de Bogotá en los mejores restaurantes y mercados de la ciudad.',
        image: 'https://viajandox.com.co/uploads/attractive_9.jpg',
        includes: ['Hotel boutique', 'Todas las comidas', 'Chef guía', 'Transporte privado'],
        itinerary: [
          {
            day: 1,
            title: 'Experiencia Gastronómica',
            activities: [
              'Tour por mercado de Paloquemao',
              'Clase de cocina colombiana',
              'Almuerzo en restaurante gourmet',
              'Cata de café colombiano',
              'Cena en restaurante de autor',
            ]
          },
          {
            day: 2,
            title: 'Sabores Tradicionales',
            activities: [
              'Desayuno colombiano completo',
              'Visita a panaderías artesanales',
              'Almuerzo en La Puerta Falsa',
              'Dulces y postres tradicionales',
            ]
          },
        ],
      },
      {
        name: 'Experiencia de Fin de Semana en Bogotá',
        duration: '2 días / 1 noche',
        price: '$350.000 COP',
        description: 'Plan ideal para un fin de semana explorando los mercados, parques y la escena culinaria de Bogotá.',
        image: 'https://cdn.colombia.com/sdi/2013/11/27/parque-de-la-93-1141869.jpg',
        includes: ['Hotel boutique', 'Desayunos', 'Tour Usaquén', 'Clase de cocina', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Sábado Cultural',
            activities: [
              'Check-in en hotel en Usaquén',
              'Mercado de pulgas de Usaquén',
              'Almuerzo en restaurante de la zona',
              'Parque de la 93 y Zona G gastronómica',
              'Ciclovía por la ciudad',
              'Cena en restaurante gourmet',
            ]
          },
          {
            day: 2,
            title: 'Domingo Gastronómico',
            activities: [
              'Clase de cocina colombiana',
              'Preparación de ajiaco y arepas',
              'Almuerzo con lo preparado',
              'Visita a cafetería de especialidad',
              'Traslado al aeropuerto',
            ]
          },
        ],
      },
      {
        name: 'Bogotá Nocturna y Vida Social',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Descubre la vibrante vida nocturna bogotana, desde bares de salsa hasta clubes electrónicos.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.pjAgzhajabCNQYkqCHyTMwHaEm?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel en Zona T', 'Desayunos', 'Tour nocturno', 'Cover clubes', 'Transporte privado'],
        itinerary: [
          {
            day: 1,
            title: 'Rumba Bogotana',
            activities: [
              'Check-in hotel Zona T',
              'Tarde libre para descansar',
              'Cena en Zona G',
              'Bar de salsa en Chapinero',
              'Club electrónico en Parque 93',
            ]
          },
          {
            day: 2,
            title: 'Brunch y Compras',
            activities: [
              'Brunch dominical',
              'Centro comercial Andino',
              'Cafetería de especialidad',
              'Check-out',
            ]
          },
        ],
      },
      {
        name: 'Arte y Cultura Alternativa',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Recorre los espacios de arte urbano, galerías independientes y teatros de Bogotá.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/cf/93/c0/outside.jpg?w=1000&h=-1&s=1',
        includes: ['Guía especializado', 'Entradas a galerías', 'Almuerzo', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Bogotá Urbana',
            activities: [
              'Grafitis de La Candelaria',
              'Museo de Arte Moderno',
              'Almuerzo en café cultural',
              'Galerías independientes Chapinero',
              'Teatro alternativo (función)',
            ]
          },
        ],
      },
      {
        name: 'Escapada a la Naturaleza Cercana',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Explora los páramos y lagunas cercanos a Bogotá en una experiencia de ecoturismo.',
        image: 'https://www.thesingledose.com/wp-content/uploads/2023/06/Paramo_de_Oceta-1536x1017.jpg',
        includes: ['Transporte 4x4', 'Guía de montaña', 'Almuerzo campestre', 'Equipo'],
        itinerary: [
          {
            day: 1,
            title: 'Páramo de Sumapaz',
            activities: [
              'Salida temprano hacia Sumapaz',
              'Caminata por páramo de frailejones',
              'Lagunas glaciares',
              'Almuerzo típico',
              'Regreso a Bogotá',
            ]
          },
        ],
      },
    ],

    // Restaurantes
    restaurants: [
      {
        name: 'Andrés Carne de Res',
        type: 'Parrilla y comida colombiana',
        priceRange: 'Desde aproximadamente $13.000 hasta $405.000 COP',
        description: 'Experiencia única de comida, música y decoración extravagante. Famoso por sus carnes y ambiente festivo.',
        image: 'https://viajandox.com.co/uploads/attractive_9.jpg',
        specialties: ['Lomo al trapo', 'Posta cartagenera', 'Bandeja paisa'],
        rating: 4.5,
      },
      {
        name: 'La Puerta Falsa',
        type: 'Comida tradicional',
        priceRange: 'Desde $6.000 hasta $60.000 COP',
        description: 'Restaurante histórico desde 1816, famoso por el chocolate con queso y tamales.',
        image: 'https://www.worldmoments.org/wp-content/uploads/2018/03/bogota_puerta_falsa1-1024x576.jpg',
        specialties: ['Chocolate santafereño', 'Tamales', 'Ajiaco'],
        rating: 4.7,
      },
      {
        name: 'Leo Cocina y Cava',
        type: 'Alta cocina colombiana',
        priceRange: 'Desde $38.000 hasta $580.000 COP',
        description: 'Restaurante gourmet del chef Leonor Espinosa, destacado internacionalmente.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.cAE0HKU0jpZDuBRfWbv-iAHaEF?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Menú degustación', 'Cocina de regiones', 'Maridaje de vinos'],
        rating: 4.9,
      },
    ],

    // Gastronomía típica
    gastronomy: {
      description: 'La gastronomía bogotana refleja la riqueza culinaria de los Andes colombianos, con platos contundentes perfectos para el clima frío.',
      typicalDishes: [
        {
          name: 'Ajiaco Santafereño',
          description: 'Sopa espesa de tres tipos de papa, pollo, mazorca, alcaparras y guascas. Se sirve con crema de leche, arroz blanco y aguacate.',
          image: 'https://cenafacil.com/wp-content/uploads/2023/04/ajiaco-santafereno.jpeg',
          price: '$18.000 - $35.000 COP'
        },
        {
          name: 'Chocolate Santafereño',
          description: 'Chocolate caliente con queso, servido con almojábanas o pan. Tradición de 200 años.',
          image: 'https://www.allrecipes.com/thmb/EoJIqTJZ6Wl67yy1PpFjY12Ke_U=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/8717923-Chocolate-Santafereno-Colombian-Style-Hot-Chocolate-Allrecipes-Magazine-4x3-9ab52ab3a3024151b2802d8bac1ea386.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Tamal Bogotano',
          description: 'Masa de maíz rellena de carne de cerdo y pollo, garbanzos, zanahoria y huevo, envuelta en hojas de plátano.',
          image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/node/article/field_image/COLP_EXT_117734.jpg',
          price: '$12.000 - $25.000 COP'
        },
        {
          name: 'Changua',
          description: 'Sopa de leche con huevo, cebolla larga y cilantro. Desayuno tradicional bogotano.',
          image: 'https://vecinavegetariana.com/wp-content/uploads/2022/09/Changua-Colombiana-Colombian-Milk-and-Eggs-Breakfast-Soup-2.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Fritanga',
          description: 'Surtido de carnes fritas: chicharrón, chorizo, morcilla, papa criolla, plátano y mazorca.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2021/01/fritanga-768x512.jpg',
          price: '$25.000 - $45.000 COP'
        },
      ],
      drinks: [
        {
          name: 'Chicha de maíz',
          description: 'Bebida fermentada ancestral de maíz morado con panela y especias. Herencia indígena muisca que se consume fría y refrescante.',
          image: 'https://gastronomiadecolombia.com/wp-content/uploads/2024/05/chicha-de-maiz.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Masato de arroz',
          description: 'Bebida dulce y cremosa de arroz fermentado con panela, canela y clavo. Refrescante y nutritiva, popular en Bogotá.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.gqWRJN8PcWE6FvjZvwRsQwHaEw?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.500 - $7.000 COP'
        },
        {
          name: 'Aguapanela con limón',
          description: 'Bebida caliente o fría de panela disuelta en agua con limón. Energizante natural, perfecta para el clima frío bogotano.',
          image: 'https://imag.bonviveur.com/aguapanela-con-limon.jpg',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Café de origen Cundinamarca',
          description: 'Café premium de las montañas cercanas a Bogotá, tostado artesanalmente. Notas cítricas y chocolatadas.',
          image: 'https://th.bing.com/th/id/R.e957d797cc023b5261fbc8fe7e57134f?rik=1y0HxFtdR15ang&pid=ImgRaw&r=0',
          price: '$4.000 - $12.000 COP'
        },
        {
          name: 'Guarapo de caña',
          description: 'Jugo fresco de caña de azúcar recién molida. Dulce natural y energizante, popular en mercados bogotanos.',
          image: 'https://tecolotito.elsiglodedurango.com.mx/cdn-cgi/image/format=auto,width=1024/i/2022/08/1092514.jpeg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Avena caliente con canela',
          description: 'Bebida cremosa de avena cocida con leche, panela, canela y clavo. Reconfortante para las mañanas frías.',
          image: 'https://mui.kitchen/__export/1669848676131/sites/muikitchen/img/2022/11/30/img_0224.jpg_554688468.jpg',
          price: '$3.500 - $7.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Obleas con arequipe',
          description: 'Dos obleas delgadas y crujientes rellenas con arequipe, queso, mora y brevas. Postre callejero icónico de Bogotá.',
          image: 'https://i.pinimg.com/originals/25/81/5c/25815c0de9172395680fb2b7840bf847.jpg',
          price: '$3.000 - $8.000 COP'
        },
        {
          name: 'Arequipe artesanal',
          description: 'Dulce de leche espeso y cremoso, cocido lentamente durante horas. Se usa en postres o se come solo.',
          image: 'https://uploads.vibra.co/1/2020/12/como-hacer-arequipe-1200x729.png',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Cuajada con melao',
          description: 'Queso fresco cuajado servido con miel de panela. Contraste perfecto entre lo salado y lo dulce.',
          image: 'https://medellinguru.com/wp-content/uploads/2020/06/cuajada-con-melao-768x512.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Brevas con arequipe',
          description: 'Higos verdes cocidos en almíbar de panela, servidos con arequipe. Postre tradicional bogotano desde la colonia.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2023/04/brevas-con-arequipe.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Esponjado de curuba',
          description: 'Postre cremoso y espumoso hecho con curuba (fruta andina), clara de huevo y azúcar. Textura de mousse.',
          image: 'https://misrecetascolombia.com/wp-content/uploads/2021/03/Esponjado-de-Curuba.jpg',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Torta de natas',
          description: 'Bizcocho húmedo con natas de leche, cubierto con arequipe. Tradición de panaderías bogotanas.',
          image: 'https://lacocinadefrabisa.lavozdegalicia.es/wp-content/uploads/2018/05/torta-de-nata-5-ok.jpg',
          price: '$8.000 - $15.000 COP'
        }
      ],
    },

    // Hoteles
    hotels: [
      {
        name: 'Hotel Boutique Casa Deco',
        category: '4 estrellas',
        location: 'La Candelaria',
        price: '$250.000 COP/noche',
        promo: '15% descuento reservas +3 noches',
        description: 'Hotel boutique en casa republicana restaurada, ubicado en el corazón histórico de Bogotá.',
        image: 'https://www.cohicatravel.com/uploads/4/4/2/3/44231203/4389323_orig.jpg',
        amenities: ['WiFi gratis', 'Desayuno incluido', 'Terraza panorámica', 'Bar', 'Restaurante'],
        rating: 4.6,
      },
      {
        name: 'JW Marriott Bogotá',
        category: '5 estrellas',
        location: 'Zona T',
        price: '$450.000 COP/noche',
        promo: '20% descuento + desayuno gratis',
        description: 'Hotel de lujo en la zona comercial y gastronómica más exclusiva de Bogotá.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.WDMgnjHzsdAS3Owy0vhWngHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Spa', 'Piscina', 'Gimnasio', '3 Restaurantes', 'Room service 24h'],
        rating: 4.8,
      },
      {
        name: 'Hotel Casa Platypus',
        category: 'Boutique',
        location: 'Chapinero Alto',
        price: '$180.000 COP/noche',
        promo: '10% descuento + tour gratis',
        description: 'Hotel ecológico con ambiente bohemio y arte contemporáneo.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/38/0d/02/casa-platypus.jpg?w=1200&h=1200&s=1',
        amenities: ['Jardín', 'Café organic', 'Galería de arte', 'WiFi', 'Bicicletas'],
        rating: 4.7,
      },
      {
        name: 'Hotel Click Clack Bogotá',
        category: '5 estrellas',
        location: 'Zona Rosa',
        price: '$520.000 COP/noche',
        promo: 'Rooftop bar incluido',
        description: 'Hotel de diseño contemporáneo con rooftop y vistas panorámicas a los cerros bogotanos.',
        image: 'https://www.we-heart.com/upload-images/clickclackhotelbogota8.jpg',
        amenities: ['Rooftop bar', 'Piscina', 'Spa', 'Restaurante gourmet', 'WiFi', 'Gimnasio'],
        rating: 4.7,
      },
      {
        name: 'Ibis Bogotá Usaquén',
        category: '3 estrellas',
        location: 'Usaquén',
        price: '$160.000 COP/noche',
        promo: 'Desayuno buffet + parking',
        description: 'Hotel moderno y funcional en el tranquilo barrio de Usaquén, cerca de restaurantes y tiendas.',
        image: 'https://th.bing.com/th/id/R.867e4f7b6f948917b09b9bf5e61440ce?rik=3bjZozEgoD6dDg&riu=http%3a%2f%2fwww.ahstatic.com%2fphotos%2f7318_ho_04_p_2048x1536.jpg&ehk=2AuFKyT7IV3kSAophMhIQwWMLlMPVLDNjzJ3%2bikLU0U%3d&risl=&pid=ImgRaw&r=0',
        amenities: ['WiFi gratis', 'Desayuno buffet', 'Parking', 'Bar', 'Business center'],
        rating: 4.2,
      },
      {
        name: 'Hostal Fatima Bogotá',
        category: 'Hostal',
        location: 'La Candelaria',
        price: '$85.000 COP/noche',
        promo: 'Tour La Candelaria gratis',
        description: 'Hostal acogedor en el corazón histórico de Bogotá, ideal para mochileros y viajeros.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-p/25/2f/d1/51/caption.jpg',
        amenities: ['Cocina compartida', 'WiFi', 'Sala común', 'Bicicletas', 'Tours gratis'],
        rating: 4.4,
      },
    ],

    // Sitios turísticos detallados
    touristSites: [
      {
        name: 'Museo del Oro',
        description: 'Colección de más de 34.000 piezas de oro precolombino. Uno de los museos más importantes de América Latina.',
        image: 'https://d3nmwx7scpuzgc.cloudfront.net/sites/default/files/pagina_basica/museo-de-oro-bogota-fachada-2021-640x400.jpg',
        hours: 'Mar-Sáb: 9am-6pm, Dom: 10am-4pm',
        price: '$4.000 COP (Gratis domingos)',
        duration: '2-3 horas',
        highlights: ['34,000 piezas de oro', 'Arte precolombino', 'Balsa Muisca', 'Exposiciones temporales'],
        tips: ['Llega temprano para evitar multitudes', 'Los domingos la entrada es gratuita', 'Toma el tour guiado gratuito']
      },
      {
        name: 'Cerro de Monserrate',
        description: 'Santuario a 3,152 metros de altura con vistas panorámicas de toda la ciudad.',
        image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/node/article/field_image/MONSERRATE.jpg',
        hours: 'Lun-Sáb: 6:30am-6pm, Dom: 5:30am-6pm',
        price: '$28.000 COP teleférico, $24.000 funicular',
        duration: '3-4 horas',
        highlights: ['Vista 360° de Bogotá', 'Santuario del Señor Caído', 'Restaurantes de altura', 'Sendero ecológico'],
        tips: ['Ve en día despejado para mejor vista', 'Lleva abrigo, hace frío en la cima', 'Prueba el chocolate con queso']
      },
      {
        name: 'La Candelaria',
        description: 'Barrio histórico colonial con calles empedradas, museos, iglesias y arte urbano.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/8d/0f/9a/descubre-en-nuestros.jpg?w=1200&h=1200&s=1',
        hours: 'Libre acceso',
        price: 'Gratis (tours guiados desde $30.000)',
        duration: '2-4 horas',
        highlights: ['Arquitectura colonial', 'Grafiti y arte urbano', 'Plaza Bolívar', 'Cafés y tiendas'],
        tips: ['Haz un tour gratuito a pie', 'Visita el Chorro de Quevedo', 'Cuida tus pertenencias']
      },
      {
        name: 'Plaza de Bolívar',
        description: 'Corazón político de Colombia, rodeada de edificios históricos como el Capitolio Nacional y la Catedral Primada.',
        image: 'https://live.staticflickr.com/3220/5770632336_5804cc0b53_b.jpg',
        hours: 'Libre acceso 24/7',
        price: 'Gratis',
        duration: '1-2 horas',
        highlights: ['Catedral Primada', 'Capitolio Nacional', 'Palacio de Justicia', 'Alimentar palomas'],
        tips: ['Visita en días laborables para ver actividad política', 'Toma fotos desde diferentes ángulos', 'Cuidado con vendedores insistentes']
      },
      {
        name: 'Museo Botero',
        description: 'Museo con la mayor colección de obras de Fernando Botero y otros artistas internacionales.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/05/44/de/f9/museo-di-botero.jpg',
        hours: 'Mié-Lun: 9am-7pm',
        price: 'Gratis',
        duration: '1.5-2 horas',
        highlights: ['123 obras de Botero', 'Arte internacional', 'Entrada gratuita', 'Casa colonial restaurada'],
        tips: ['Martes cerrado', 'Combina con visita a La Candelaria', 'Fotografía permitida sin flash']
      },
      {
        name: 'Parque Simón Bolívar',
        description: 'El parque urbano más grande de Bogotá, ideal para actividades al aire libre y eventos culturales.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.SuUjKnhkkFW1BVy-9HPaLwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Diario 6am-6pm',
        price: 'Gratis',
        duration: '2-4 horas',
        highlights: ['400 hectáreas', 'Lago para botes', 'Ciclovías', 'Eventos y conciertos'],
        tips: ['Renta bicicleta o bote', 'Ideal para domingo de Ciclovía', 'Lleva picnic']
      },
      {
        name: 'Zona T y Parque de la 93',
        description: 'Zona moderna con restaurantes, bares, tiendas y vida nocturna vibrante.',
        image: 'https://imgmd.net/images/c_limit%2Cw_2400/v1/guia/3074646/zona-rosa-de-bogota-zona-t.jpg',
        hours: 'Comercios: 10am-10pm',
        price: 'Gratis (gastos en locales)',
        duration: '2-3 horas',
        highlights: ['Gastronomía internacional', 'Vida nocturna', 'Compras', 'Ambiente moderno'],
        tips: ['Reserva en restaurantes populares', 'Visita de noche para ambiente completo', 'Buen lugar para souvenirs']
      },
      {
        name: 'Catedral de Sal de Zipaquirá',
        description: 'Maravilla arquitectónica a 180 metros bajo tierra en una mina de sal. Una de las iglesias subterráneas más grandes del mundo.',
        image: 'https://estaticos-cdn.prensaiberica.es/clip/13dc1c52-63e6-4f52-8ef6-faac66adb64d_alta-aspect-ratio_default_0.jpg',
        hours: 'Diario 9am-5:40pm',
        price: '$25.000-$95.000 COP',
        duration: '2-3 horas (+ 1 hora traslado)',
        highlights: ['Catedral subterránea', 'Esculturas de sal', 'Iluminación espectacular', 'Vía crucis'],
        tips: ['A 50 km de Bogotá', 'Lleva chaqueta, hace frío', 'Toma el tour guiado']
      },
      {
        name: 'Jardín Botánico José Celestino Mutis',
        description: 'Oasis verde en la ciudad con colecciones de flora colombiana, orquideario y lagos.',
        image: 'https://www.elespectador.com/resizer/v2/WPXDDWIKFNEJ7FRUNOLFQMJYEI.jpeg?auth=4c4883410a804bf0a61457e49d1bbba68b42902628859da1271c95bd1d7c3287&width=920&height=613&smart=true&quality=60',
        hours: 'Mar-Dom: 8am-5pm',
        price: '$3.700 COP',
        duration: '2-3 horas',
        highlights: ['20 hectáreas', 'Orquideario', 'Jardín de rosas', 'Biodiversidad'],
        tips: ['Cierra los lunes', 'Ideal para fotografía de naturaleza', 'Actividades educativas los fines de semana']
      },
      {
        name: 'Usaquén y su Mercado de Pulgas',
        description: 'Pintoresco barrio colonial con mercado artesanal dominical, restaurantes y ambiente bohemio.',
        image: 'https://www.revistacompensar.com/wp-content/uploads/2017/12/shutterstock_463295174.jpg',
        hours: 'Mercado: Domingos 9am-5pm',
        price: 'Gratis (compras variables)',
        duration: '2-4 horas',
        highlights: ['Mercado artesanal', 'Arquitectura colonial', 'Restaurantes gourmet', 'Ambiente familiar'],
        tips: ['Mejor día: domingo', 'Llega temprano al mercado', 'Prueba comida callejera']
      },
    ],
  },

  // Datos para Tolima 
  'Tolima': {
    name: 'Tolima',
    region: 'Tolima',
    description: 'Nevado del Tolima, termales naturales y paisajes andinos espectaculares.',
    price: 'Desde $400.000 COP',
    image: 'https://c8.alamy.com/comp/2F9JHH1/ibague-tolima-colombia-november-05-2016-center-of-the-city-called-the-musical-capital-of-colombia-2F9JHH1.jpg',
    gallery: [
      'https://cdn.baquianos.com/img/blog/2021/28/-3fex640.jpg',
      'https://imagenes2.eltiempo.com/files/image_1200_535/uploads/2022/11/23/637eb1bf464a9.jpeg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmMwpIalpnelS7zjJVaa_asZ-6wFlf2_wNwA&s '
    ],
    highlights: ['Ibagué', 'Nevado del Tolima', 'Termales', 'Honda'],

    detailedInfo: {
      history: 'El Tolima, tierra de contrastes y belleza natural incomparable, se extiende desde las cálidas orillas del río Magdalena hasta las nieves perpetuas del majestuoso Nevado del Tolima, que con sus 5,215 metros domina el horizonte. Este departamento andino es un paraíso para los amantes de la aventura y la naturaleza, ofreciendo desde termales naturales escondidas en el Cañón del Combeima hasta paisajes de páramo salpicados de frailejones. Ibagué, su capital musical, vibra con el ritmo del Sanjuanero Huilense durante el Festival Folclórico, mientras que pueblos coloniales como Honda, la "Ciudad de los Puentes", cuentan historias de la época dorada del río Magdalena. El café del sur del Tolima, reconocido internacionalmente, completa la riqueza de esta tierra donde cada rincón ofrece una aventura única, desde el trekking de alta montaña hasta la relajación en aguas termales medicinales.',
      climate: 'Varía según altura: cálido en valle (28-32°C), templado en montañas, frío en páramos',
      bestTime: 'Junio-agosto y diciembre-enero (temporada seca para nevado)',
      population: '1.4 millones de habitantes'
    },

    tourPlans: [
      {
        name: 'Aventura Nevado del Tolima',
        duration: '4 días / 3 noches',
        price: '$850.000 COP',
        description: 'Trekking al Nevado del Tolima, uno de los picos más hermosos de Colombia.',
        image: 'https://www.globalnationalparks.com/es/wp-content/uploads/Volcan-Nevado-del-Tolima-1024x683.jpg',
        includes: ['Guía profesional', 'Camping', 'Alimentación completa', 'Transporte', 'Seguro'],
        itinerary: [
          {
            day: 1,
            title: 'Inicio de la aventura',
            activities: [
              'Salida de Ibagué',
              'Llegada a Juntas',
              'Inicio caminata hacia campamento base',
              'Cena y descanso',
            ]
          },
          {
            day: 2,
            title: 'Ascenso al nevado',
            activities: [
              'Madrugada: inicio ascenso',
              'Cumbre del Nevado del Tolima (5,215 msnm)',
              'Descenso a campamento',
              'Celebración',
            ]
          },
          {
            day: 3,
            title: 'Termales y relajación',
            activities: [
              'Descenso a Cañón del Combeima',
              'Visita a termales',
              'Regreso a Ibagué',
            ]
          },
          {
            day: 4,
            title: 'Despedida',
            activities: [
              'Desayuno',
              'City tour Ibagué',
              'Traslado',
            ]
          },
        ],
      },
      {
        name: 'Termales y Café del Tolima',
        duration: '3 días / 2 noches',
        price: '$480.000 COP',
        description: 'Relájate en termales naturales y visita fincas cafeteras del Tolima.',
        image: 'https://www.semana.com/resizer/v2/T7VZNNLFLZDHDG2EC2OORQSXZY.jpg?auth=8f5f590f5f081d65a38b3f3ef88791302a221f50b0299c5f6f51bf4b413918f9&smart=true&quality=75&width=1280&fitfill=false',
        includes: ['Hotel termal', 'Todas las comidas', 'Entrada termales', 'Tour café', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada y Termales',
            activities: [
              'Llegada a Ibagué',
              'Traslado al Cañón del Combeima',
              'Check-in en hotel termal',
              'Tarde en aguas termales',
              'Cena en el hotel',
            ]
          },
          {
            day: 2,
            title: 'Ruta del Café',
            activities: [
              'Desayuno',
              'Visita a finca cafetera del Tolima',
              'Proceso del café de la A a la Z',
              'Catación de cafés especiales',
              'Almuerzo campestre',
              'Regreso a termales',
            ]
          },
          {
            day: 3,
            title: 'Naturaleza y Despedida',
            activities: [
              'Última sesión de termales',
              'Caminata a cascadas cercanas',
              'Almuerzo típico tolimense',
              'Regreso a Ibagué',
            ]
          },
        ],
      },
      {
        name: 'Honda Colonial y Río Magdalena',
        duration: '2 días / 1 noche',
        price: '$320.000 COP',
        description: 'Explora Honda, ciudad de los puentes, y el río Magdalena.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.xvVhDPgUz-HhaXnXNK3zKQHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel colonial', 'Desayunos', 'Tour guiado', 'Paseo en lancha', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Honda Histórica',
            activities: [
              'Llegada a Honda',
              'Tour por el centro histórico',
              'Visita a los puentes coloniales',
              'Museo del Río Magdalena',
              'Cena en restaurante típico',
            ]
          },
          {
            day: 2,
            title: 'Río y Naturaleza',
            activities: [
              'Paseo en lancha por el Magdalena',
              'Visita a islas',
              'Pesca artesanal',
              'Almuerzo a orilla del río',
              'Regreso',
            ]
          },
        ],
      },
      {
        name: 'Parque Nacional Los Nevados desde Tolima',
        duration: '2 días / 1 noche',
        price: '$550.000 COP',
        description: 'Explora el Parque Nacional desde el lado del Tolima con lagunas y frailejones.',
        image: 'https://www.parquesnacionales.gov.co/wp-content/uploads/2024/04/Nevado-del-Tolima-WalterV-1024x683.jpeg',
        includes: ['Alojamiento', 'Alimentación', 'Guía de montaña', 'Entrada parque', 'Transporte 4x4'],
        itinerary: [
          {
            day: 1,
            title: 'Ascenso al Páramo',
            activities: [
              'Salida temprano de Ibagué',
              'Ascenso en 4x4',
              'Llegada al páramo',
              'Caminata entre frailejones',
              'Laguna Verde',
              'Alojamiento refugio',
            ]
          },
          {
            day: 2,
            title: 'Exploración y Regreso',
            activities: [
              'Amanecer en el páramo',
              'Visita a más lagunas',
              'Avistamiento de cóndores',
              'Descenso',
              'Regreso a Ibagué',
            ]
          },
        ],
      },
      {
        name: 'Aventura en Mariquita',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Visita Mariquita, cuna de la Expedición Botánica, con historia y naturaleza.',
        image: 'https://caracoltv.brightspotcdn.com/dims4/default/7f30236/2147483647/strip/true/crop/1280x768+0+0/resize/1024x614!/quality/75/?url=http:%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F3f%2F53%2Fb72d30ef45c38f2ecc594d1ad2ae%2Fmariquita-1.jpg',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Mariquita Histórica',
            activities: [
              'Salida de Ibagué',
              'Llegada a Mariquita',
              'Museo de Arte Religioso',
              'Ermita y arquitectura colonial',
              'Jardín Botánico y cascadas',
              'Almuerzo típico',
              'Regreso',
            ]
          },
        ],
      },
      {
        name: 'Festival Folclórico y Cultural Ibagué',
        duration: '3 días / 2 noches',
        price: '$420.000 COP',
        description: 'Vive el Festival Folclórico Colombiano con desfiles, reinado y música típica.',
        image: 'https://www.paparazzitolima.com/assets/Desfile-Folclor-Ibague-01-1.jpg',
        includes: ['Hotel en Ibagué', 'Desayunos', 'Palcos desfiles', 'Entrada eventos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Apertura del Festival',
            activities: [
              'Llegada a Ibagué',
              'Check-in hotel',
              'Desfile inaugural',
              'Comparsas y danzas folclóricas',
              'Presentación Sanjuanero Huilense',
            ]
          },
          {
            day: 2,
            title: 'Reinado y Eventos',
            activities: [
              'Concurso de bambuco',
              'Almuerzo típico',
              'Reinado Nacional del Folclor',
              'Rumba folclórica nocturna',
            ]
          },
          {
            day: 3,
            title: 'Clausura',
            activities: [
              'Festival de orquestas',
              'Almuerzo de despedida',
              'Compras artesanías',
              'Traslado',
            ]
          },
        ],
      },
    ],

    restaurants: [
      {
        name: 'La Fogata Tolimense',
        type: 'Comida tradicional',
        priceRange: 'Desde $15.000 hasta $50.000 COP',
        description: 'Especialidad en lechona tolimense y tamal.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.HWBcHGTB_OB4T0swvyxdPAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Lechona', 'Tamal tolimense', 'Viudo de pescado'],
        rating: 4.6,
      },
    ],

    gastronomy: {
      description: 'La gastronomía tolimense destaca por la lechona, el tamal y platos con pescado de río.',
      typicalDishes: [
        {
          name: 'Lechona Tolimense',
          description: 'Cerdo relleno de arroz, arveja y especias, asado durante horas. Plato emblemático del departamento.',
          image: 'https://elcronista.co/assets/media/dia-de-la-lechona-tolimense.jpg',
          price: '$35.000 - $50.000 COP'
        },
        {
          name: 'Tamal Tolimense',
          description: 'Masa de arroz y maíz con cerdo, pollo, garbanzos y huevo. Más húmedo que otros tamales.',
          image: 'https://encolombia.com/wp-content/uploads/2021/03/Tamal-tolimense-696x396.jpg',
          price: '$15.000 - $25.000 COP'
        },
        {
          name: 'Viudo de Pescado',
          description: 'Sopa espesa de pescado de río con yuca, plátano y papa.',
          image: 'https://i.ytimg.com/vi/KMyWQ52-Jk8/maxresdefault.jpg',
          price: '$20.000 - $35.000 COP'
        },
      ],
      drinks: [
        {
          name: 'Masato Tolimense',
          description: 'Bebida fermentada de arroz con panela y especias, muy refrescante.',
          image: 'https://th.bing.com/th/id/R.87da1dad897dd6e2cd7e715754f86c8f?rik=3vtUwwBGf0B%2bkw&pid=ImgRaw&r=0',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo de caña de azúcar fresco, dulce y energizante.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.A5PyVR73svnNV9ZGEUQdSQHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Chicha de Maíz',
          description: 'Bebida tradicional fermentada de maíz con sabor agridulce.',
          image: 'https://th.bing.com/th/id/R.590d963e6aa6ae69281e25e88e2e80ad?rik=NKp%2fOUGnihcMLA&riu=http%3a%2f%2fwww.mycolombianrecipes.com%2fwp-content%2fuploads%2f2014%2f02%2fchicha-de-maiz.jpg&ehk=UQOBm8ebf5JuZ1CsQyRyR5XSFLP7p44wf%2bHxFh7eSV8%3d&risl=&pid=ImgRaw&r=0',
          price: '$4.000 - $7.000 COP'
        },
        {
          name: 'Café del Tolima',
          description: 'Café de altura del sur del Tolima, reconocido mundialmente.',
          image: 'https://diariolaeconomia.com/images/articulos/contenidos/tomemos-cafe/cafe-del-tolima.jpeg',
          price: '$4.000 - $12.000 COP'
        },
      ],
      desserts: [
        {
          name: 'Achiras del Huila-Tolima',
          description: 'Galletas crujientes de almidón de achira, típicas de la región.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.PFFe3TAYouEoH4Z69QpAcgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Pandeyucas',
          description: 'Pan de yuca y queso, esponjoso y salado-dulce.',
          image: 'https://i.pinimg.com/originals/4c/92/ff/4c92ff6a77ba93f7a6c8a14c16fe99aa.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Bizcochos Tolimenses',
          description: 'Bizcochos secos tradicionales, perfectos para el café.',
          image: 'https://rtvc-assets-radionacional-v2.s3.amazonaws.com/s3fs-public/images/dsc_2356.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Quesillo',
          description: 'Postre cremoso de leche con melado, tradicional del Tolima.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.zSlmtQb-mwxzggDqCbor6wHaFS?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$8.000 - $15.000 COP'
        },
      ],
    },

    hotels: [
      {
        name: 'Hotel Campestre Los Búcaros',
        category: '3 estrellas',
        location: 'Ibagué',
        price: '$180.000 COP/noche',
        promo: '2x1 en spa',
        description: 'Hotel campestre con piscinas termales y vistas a las montañas.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/402727409.jpg?k=1e8530f89389c7877a20d441cf83f52d4c5b7084446eecaad515a9f6d4f5e28e&o=',
        amenities: ['Piscinas termales', 'Spa', 'Restaurante', 'Zonas verdes'],
        rating: 4.4,
      },
      {
        name: 'Termales El Rancho',
        category: 'Resort termal',
        location: 'Cañón del Combeima',
        price: '$250.000 COP/noche',
        promo: 'Todo incluido fin de semana',
        description: 'Resort con aguas termales naturales en medio de las montañas.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.jsvJgBHQT1jvlqnoW559fQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Termales naturales', 'Restaurante', 'Spa', 'Senderos ecológicos', 'Bar'],
        rating: 4.7,
      },
      {
        name: 'Hotel Colonial Plaza',
        category: '3 estrellas',
        location: 'Honda',
        price: '$150.000 COP/noche',
        promo: 'Desayuno incluido',
        description: 'Hotel en casa colonial en el centro histórico de Honda.',
        image: 'https://hotel-paraiso-colonial-honda-co.hotelmix.es/data/Photos/OriginalPhoto/9672/967283/967283263/Hotel-Paraiso-Colonial-Honda-Exterior.JPEG',
        amenities: ['Arquitectura colonial', 'WiFi', 'Restaurante', 'Terraza', 'Aire acondicionado'],
        rating: 4.3,
      },
      {
        name: 'Eco Hotel Montaña',
        category: 'Eco-lodge',
        location: 'Cerca al Nevado',
        price: '$220.000 COP/noche',
        promo: 'Tours de montaña incluidos',
        description: 'Lodge ecológico para montañistas y amantes de la naturaleza.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.9Esg6JlNZjh05d6CR_D4qAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Vista a montañas', 'Guías de montaña', 'Restaurante', 'Chimenea', 'Energía solar'],
        rating: 4.6,
      },
      {
        name: 'Hacienda Cafetera San Andrés',
        category: 'Boutique',
        location: 'Zona cafetera',
        price: '$280.000 COP/noche',
        promo: 'Tour de café gratis',
        description: 'Hacienda cafetera convertida en hotel boutique.',
        image: 'https://lanotapositiva.com/wp-content/uploads/2015/10/121644097_3724192844286547_6870237075309969493_o.jpg',
        amenities: ['Finca cafetera', 'Piscina', 'Tours de café', 'Restaurante', 'Jardines'],
        rating: 4.8,
      },
      {
        name: 'Hotel Lusitania',
        category: '4 estrellas',
        location: 'Ibagué centro',
        price: '$200.000 COP/noche',
        promo: 'Upgrade de habitación',
        description: 'Hotel moderno en el centro de Ibagué con todas las comodidades.',
        image: 'https://z.cdrst.com/foto/hotel-sf/bf0ec/granderesp/hotel-lusitania-exterior-6e12090.jpg',
        amenities: ['Piscina', 'Gimnasio', 'Restaurante', 'WiFi gratis', 'Salas de eventos'],
        rating: 4.5,
      },
    ],

    touristSites: [
      {
        name: 'Nevado del Tolima',
        description: 'Majestuoso volcán nevado de 5,215 metros de altura, uno de los picos más altos de Colombia. Trekking de alta montaña de 3-4 días atravesando páramos, lagunas glaciares, bosques de frailejones y nieves perpetuas. Desafío para montañistas experimentados. Vistas espectaculares del Parque Los Nevados.',
        image: 'https://senderismocol.com/wp-content/uploads/2018/08/Nevadodeltolima.jpg',
        hours: 'Temporada seca dic-mar y jun-ago',
        price: 'Tour desde $850.000 - $1.200.000 COP',
        duration: '3-4 días',
        highlights: ['Cumbre 5,215m', 'Lagunas glaciares', 'Páramo de frailejones', 'Nieves perpetuas'],
        tips: ['Requiere buena condición física', 'Aclimatación obligatoria', 'Guía certificado necesario', 'Equipo de alta montaña']
      },
      {
        name: 'Cañón del Combeima y Termales',
        description: 'Valle montañoso espectacular con termales naturales de aguas sulfurosas medicinales, cascadas, ríos cristalinos y paisajes de montaña. Termales El Rancho, Termales Cañón y otros con diferentes temperaturas. Relajación en medio de naturaleza exuberante. Portal al Nevado del Tolima.',
        image: 'https://laotraverdad.co/wp-content/uploads/2022/06/Canon-del-Combeima_4.jpg',
        hours: 'Termales: diario 8am-6pm',
        price: 'Entrada termales $15.000-$40.000 COP',
        duration: '1 día o fin de semana',
        highlights: ['Termales medicinales', 'Cascadas naturales', 'Paisajes de montaña', 'Restaurantes locales'],
        tips: ['Mejor entre semana (menos gente)', 'Lleva traje de baño', 'Prueba truchas del río', 'Puedes hospedarte en zona']
      },
      {
        name: 'Honda - Ciudad de los Puentes',
        description: 'Pueblo colonial histórico conocido como "Ciudad de los Puentes" con arquitectura del siglo XVII-XIX sobre el río Magdalena. Fue el puerto más importante del interior de Colombia. 23 puentes históricos, calle de las Trampas, catedral, casas coloniales. Patrimonio arquitectónico excepcional.',
        image: 'https://i1.wp.com/www.renunciamosyviajamos.com/wp-content/uploads/2014/12/Honda-Tolima-Renunciamos-y-Viajamos.jpg?fit=1024%2C679&ssl=1',
        hours: 'Acceso libre 24h',
        price: 'Gratis (tours guiados $30.000 COP)',
        duration: 'Medio día',
        highlights: ['23 puentes históricos', 'Arquitectura colonial', 'Catedral de Honda', 'Calle de las Trampas'],
        tips: ['Tour guiado recomendado', 'Clima caluroso, lleva agua', 'Visita el Museo del Río', 'Almuerzaen restaurante típico']
      },
      {
        name: 'Parque Nacional Natural Los Nevados',
        description: 'Parque de alta montaña (4,000-5,300 msnm) con cinco nevados, lagunas de origen glaciar, páramos de frailejones, aguas termales y biodiversidad única. Compartido con Caldas, Quindío y Risaralda. Laguna del Otún, Laguna Verde, nevados Santa Isabel y Ruiz. Ecosistema de páramo.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.uMBd3EA8M-Ee9ji1ttTUpwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Tours especializados todo el año',
        price: 'Entrada $15.000 + tours $400.000 - $800.000 COP',
        duration: '1-3 días',
        highlights: ['5 nevados', 'Lagunas glaciares', 'Páramos de frailejones', 'Ecosistema único'],
        tips: ['Aclimatación necesaria', 'Ropa térmica indispensable', 'Guía obligatorio', 'Temporada seca recomendada']
      },
      {
        name: 'Mariquita y Cascadas',
        description: 'Pueblo histórico sede de la Real Expedición Botánica del siglo XVIII. Jardín Botánico Alejandro Humboldt, cascadas del río Gualí, arquitectura colonial, iglesias históricas, clima cálido. Conexión con la historia científica de Colombia. Cascadas y pozos naturales para nadar.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.c8Pas9EceUk1Qni-u-SzYAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 8am-5pm',
        price: '$10.000 - $20.000 COP',
        duration: 'Medio día',
        highlights: ['Jardín Botánico histórico', 'Cascadas del Gualí', 'Arquitectura colonial', 'Expedición Botánica'],
        tips: ['Combina pueblo y cascadas', 'Lleva traje de baño', 'Visita el museo', 'Clima cálido, hidrátate']
      },
      {
        name: 'Represa de Prado - Lago Artificial',
        description: 'Embalse gigante formado por la represa hidroeléctrica, convertido en destino de deportes acuáticos, pesca deportiva de dorado y bagre, paseos en lancha, y recreación familiar. Playas artificiales, restaurantes de pescado fresco, ambiente de descanso. El "mar de agua dulce" del Tolima.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.jtB8Rfk5E7yMnepJaWJG0AHaF1?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre todos los días',
        price: 'Actividades desde $20.000 - $80.000 COP',
        duration: '1 día o fin de semana',
        highlights: ['Deportes acuáticos', 'Pesca deportiva', 'Playas artificiales', 'Paseos en lancha'],
        tips: ['Mejor fines de semana', 'Alquila lancha o kayak', 'Prueba pescado frito local', 'Lleva bloqueador']
      },
      {
        name: 'Ibagué - Capital Musical',
        description: 'Capital del Tolima, conocida como "Ciudad Musical de Colombia" por su Festival Folclórico y tradición del bambuco y sanjuanero. Conservatorio del Tolima, Jardín Botánico San Jorge, Panóptico (museo), Parque de la Música. Puerta de entrada al Nevado del Tolima y Combeima.',
        image: 'https://fontur.com.co/sites/default/files/2024-06/shutterstock_1280554819_11zon.jpg',
        hours: 'Ciudad: acceso libre',
        price: 'Gratis (museos $5.000-$10.000)',
        duration: '1-2 días',
        highlights: ['Conservatorio del Tolima', 'Jardín Botánico', 'Panóptico histórico', 'Festival Folclórico'],
        tips: ['Base para excursiones', 'Visita en junio (Festival Folclórico)', 'Prueba tamal tolimense', 'Clima templado agradable']
      },
      {
        name: 'Nevado de Santa Isabel',
        description: 'Nevado de 5,100 metros, el menos técnico de los nevados colombianos. Ascenso más accesible que Tolima para montañistas intermedios. Glaciar, lagunas, páramos. Vista de todo el Parque Los Nevados desde la cumbre. Aventura de alta montaña con menor dificultad técnica.',
        image: 'https://th.bing.com/th/id/R.ade8617089455004c18b2141d665cb0c?rik=QyYOesS1cQiy9Q&pid=ImgRaw&r=0',
        hours: 'Temporada seca recomendada',
        price: 'Tour $600.000 - $900.000 COP',
        duration: '2-3 días',
        highlights: ['Cumbre 5,100m', 'Menos técnico', 'Glaciar accesible', 'Vista panorámica'],
        tips: ['Aclimatación 1-2 días', 'Guía certificado necesario', 'Mejor opción para primer nevado', 'Equipo de montaña básico']
      },
      {
        name: 'Ambalema - Pueblo del Tabaco',
        description: 'Pueblo colonial histórico a orillas del Magdalena, antigua capital del tabaco en Colombia. Arquitectura colonial perfectamente conservada, calles empedradas, casas señoriales del siglo XVIII, iglesia colonial. Pueblo fantasma revivido. Calor intenso y ambiente del río Magdalena.',
        image: 'https://th.bing.com/th/id/R.db74d1a3291ed02a89738cfd80ca082c?rik=qzg9KfeiS1iLJg&riu=http%3a%2f%2f2.bp.blogspot.com%2f-fayByu0im0w%2fUGhfFTJF0GI%2fAAAAAAAAAKs%2fpJ0wLA2P4b4%2fs1600%2fimg0011.jpg&ehk=3uO8IrDljs%2ftO4qjbAguu%2bruUwtA1BOYmJ%2b2zZ96gvQ%3d&risl=&pid=ImgRaw&r=0',
        hours: 'Acceso libre',
        price: 'Gratis (tours $25.000 COP)',
        duration: 'Medio día',
        highlights: ['Arquitectura colonial', 'Historia del tabaco', 'Río Magdalena', 'Pueblo patrimonio'],
        tips: ['Clima muy caluroso', 'Mejor en la mañana', 'Fotogénico para arquitectura', 'Poca infraestructura turística']
      },
      {
        name: 'Cañón del Río Cucuana',
        description: 'Cañón espectacular con formaciones rocosas, cascadas, pozos naturales para nadar, senderos ecológicos y biodiversidad. Aventura de canyoning, rapel en cascadas, trekking y naturaleza virgen. Menos conocido que Combeima, más salvaje y auténtico. Ideal para aventureros.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.-70RAH7zdODG8jOrjw-tagHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Tours organizados',
        price: '$80.000 - $150.000 COP',
        duration: '1 día',
        highlights: ['Canyoning y rapel', 'Cascadas vírgenes', 'Pozos naturales', 'Aventura extrema'],
        tips: ['Guía necesario', 'Buen estado físico', 'Equipo incluido en tour', 'Lleva cambio de ropa']
      }
    ],
  },

  // Antioquia
  'Antioquia': {
    name: 'Antioquia',
    region: 'Antioquia',
    description: 'Tierra paisa con Medellín, cultura cafetera y paisajes montañosos.',
    price: 'Desde $380.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.PAwgUTXG580mxifbDArj_wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://colombia.co/sites/default/files/2024-12/banner-antioquia.jpg',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/8e/0a/63/colombia-and-experience.jpg?w=600&h=400&s=1',
      'https://images.trvl-media.com/place/6100414/19e02f13-b4cb-496a-97bd-2b19a64a936b.jpg '
    ],
    highlights: ['Medellín', 'Guatapé', 'Santa Fe de Antioquia', 'Jardín'],

    detailedInfo: {
      history: 'Antioquia, tierra paisa por excelencia, es un departamento de montañas verdes, valles cafeteros y una cultura emprendedora que ha conquistado al mundo. Medellín, su capital, se ha transformado de manera extraordinaria, convirtiéndose en un ejemplo global de innovación urbana con su sistema de metrocable que conecta las comunas, bibliotecas parque en los barrios más vulnerables, y el arte urbano que colorea la Comuna 13. Más allá de la ciudad, Antioquia ofrece pueblos patrimonio como Jardín y Santa Fe de Antioquia, donde las calles empedradas y las casas coloniales conservan la esencia paisa. Guatapé deslumbra con sus zócalos pintados a mano y la imponente Piedra del Peñol. El café antioqueño, cultivado en las laderas de sus montañas, es reconocido mundialmente, mientras que la gastronomía paisa, con su emblemática bandeja, refleja la generosidad de su gente. La cultura antioqueña, forjada en la arriería y el comercio, se expresa en su acento característico, su música de carrilera y su espíritu emprendedor que no conoce límites.',
      climate: 'Templado en Medellín (17-28°C), variado según altitud: cálido en valles, frío en montañas',
      bestTime: 'Todo el año; diciembre-marzo y julio-agosto (menos lluvia); agosto (Feria de las Flores)',
      population: '6.5 millones de habitantes'
    },

    tourPlans: [
      {
        name: 'Medellín Ciudad Innovadora',
        duration: '4 días / 3 noches',
        price: '$520.000 COP',
        description: 'Descubre la transformación de Medellín: metrocable, Comuna 13, museos y cultura paisa.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.OHkU_PH53a8wfHoTsx2A3QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel 3 noches', 'Desayunos', 'Tours guiados', 'Transporte', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada y Centro',
            activities: [
              'Recepción en aeropuerto',
              'Check-in hotel en Poblado',
              'Tour por Parque Botero',
              'Visita al Museo de Antioquia',
              'Cena en restaurante típico paisa'
            ]
          },
          {
            day: 2,
            title: 'Comuna 13 y Metrocable',
            activities: [
              'Tour Comuna 13 con graffiti',
              'Escaleras eléctricas',
              'Metrocable a Santo Domingo',
              'Almuerzo con vista panorámica',
              'Parque Arví'
            ]
          },
          {
            day: 3,
            title: 'Guatapé',
            activities: [
              'Salida a Guatapé',
              'Subida a la Piedra del Peñol',
              'Paseo en lancha por embalse',
              'Almuerzo en pueblo colorido',
              'Regreso a Medellín'
            ]
          },
          {
            day: 4,
            title: 'Cultura y Despedida',
            activities: [
              'Museo El Castillo',
              'Pueblito Paisa',
              'Compras en El Poblado',
              'Traslado aeropuerto'
            ]
          }
        ]
      },
      {
        name: 'Ruta del Café Antioqueño',
        duration: '3 días / 2 noches',
        price: '$480.000 COP',
        description: 'Explora fincas cafeteras tradicionales en los municipios del suroeste antioqueño.',
        image: 'https://isakhotel.com/wp-content/uploads/2024/12/Isak-Hotel-y-Golf-Aeropuerto.jpg',
        includes: ['Hospedaje en finca', 'Alimentación completa', 'Tours cafeteros', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Jardín',
            activities: [
              'Traslado a Jardín',
              'Check-in finca cafetera',
              'Tour por el pueblo',
              'Cueva del Esplendor',
              'Cena típica'
            ]
          },
          {
            day: 2,
            title: 'Proceso del Café',
            activities: [
              'Tour por cafetal',
              'Recolección de café',
              'Proceso completo: despulpado, secado, tostado',
              'Cata de café',
              'Avistamiento de aves'
            ]
          },
          {
            day: 3,
            title: 'Jericó y Despedida',
            activities: [
              'Visita a Jericó',
              'Museo Madre Laura',
              'Degustación de dulces',
              'Regreso a Medellín'
            ]
          }
        ]
      },
      {
        name: 'Aventura en Santa Fe de Antioquia',
        duration: '2 días / 1 noche',
        price: '$350.000 COP',
        description: 'Ciudad colonial, puente de occidente y aguas termales.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.mUa3cLri0DPZS4nnocBCNgHaE4?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel colonial', 'Desayunos', 'Tours', 'Entrada termales'],
        itinerary: [
          {
            day: 1,
            title: 'Santa Fe Colonial',
            activities: [
              'Recorrido calles coloniales',
              'Puente de Occidente',
              'Catedral Basílica',
              'Museo Juan del Corral',
              'Cena típica'
            ]
          },
          {
            day: 2,
            title: 'Termales y Regreso',
            activities: [
              'Termales de San Jerónimo',
              'Relajación y spa natural',
              'Almuerzo campestre',
              'Regreso a Medellín'
            ]
          }
        ]
      },
      {
        name: 'Pueblos Patrimonio de Antioquia',
        duration: '3 días / 2 noches',
        price: '$420.000 COP',
        description: 'Recorre los pueblos patrimonio: Jericó, Jardín y Santa Fe de Antioquia.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.TO0O1i9eysF2oiAa1f4ONQHaFJ?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte', 'Hoteles', 'Desayunos', 'Guías locales'],
        itinerary: [
          {
            day: 1,
            title: 'Jericó - Pueblo de Santos',
            activities: [
              'Traslado a Jericó',
              'Tour centro histórico',
              'Museo Madre Laura',
              'Teleférico al morro',
              'Dulces artesanales',
            ]
          },
          {
            day: 2,
            title: 'Jardín - Naturaleza y Cultura',
            activities: [
              'Llegada a Jardín',
              'Plaza principal colorida',
              'Cueva del Esplendor',
              'Cascadas',
              'Avistamiento de gallitos de roca',
            ]
          },
          {
            day: 3,
            title: 'Santa Fe de Antioquia',
            activities: [
              'Calles empedradas coloniales',
              'Puente de Occidente',
              'Catedral Metropolitana',
              'Regreso a Medellín',
            ]
          },
        ],
      },
      {
        name: 'Parapente y Aventura',
        duration: '1 día',
        price: '$280.000 COP',
        description: 'Vuela en parapente sobre el Valle de Aburrá desde San Félix.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.LDjaX2aRx8sI90xSb7I8-wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte', 'Vuelo en parapente', 'Instructor certificado', 'Seguro', 'Video GoPro'],
        itinerary: [
          {
            day: 1,
            title: 'Vuelo sobre Medellín',
            activities: [
              'Traslado a San Félix',
              'Briefing de seguridad',
              'Vuelo en parapente (15-20 min)',
              'Vista panorámica del valle',
              'Almuerzo en zona',
              'Regreso',
            ]
          },
        ],
      },
      {
        name: 'Experiencia en Hacienda Cafetera',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Día completo en finca cafetera tradicional con proceso completo del café.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.WMeMGr9ThqZLvm-9RvFDbQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte', 'Tour cafetero', 'Almuerzo campestre', 'Cata de café', 'Bolsa de café de regalo'],
        itinerary: [
          {
            day: 1,
            title: 'De la Semilla a la Taza',
            activities: [
              'Llegada a hacienda',
              'Recorrido por el cafetal',
              'Recolección manual',
              'Proceso de despulpado y secado',
              'Tostión y molida',
              'Catación profesional',
              'Almuerzo típico',
            ]
          },
        ],
      },
    ],

    restaurants: [
      {
        name: 'Hacienda - Junín',
        type: 'Comida paisa tradicional',
        priceRange: 'Desde $10.000 hasta $130.000 COP',
        description: 'Restaurante emblemático de Medellín con bandeja paisa auténtica.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/bb/da/9d/caption.jpg?w=1100&h=1100&s=1',
        specialties: ['Bandeja paisa', 'Mondongo', 'Sancocho antioqueño'],
        rating: 4.7
      },
      {
        name: 'Carmen',
        type: 'Alta cocina colombiana',
        priceRange: 'Desde aproximadamente $50.000 hasta $580.000 COP',
        description: 'Restaurante gourmet con ingredientes locales y presentación moderna.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.muiSt4QWE0BkXjMsZdRszQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Menú degustación', 'Trucha local', 'Postres de autor'],
        rating: 4.9
      },
      {
        name: 'Mondongos',
        type: 'Comida tradicional',
        priceRange: 'Desde $35.000 hasta $70.000 COP',
        description: 'Especialistas en mondongo y sancocho desde hace décadas.',
        image: 'https://http2.mlstatic.com/D_NQ_NP_724796-MCO100276235848_122025-O.webp',
        specialties: ['Mondongo', 'Sancocho', 'Bandeja paisa'],
        rating: 4.5
      },
      {
        name: 'El Herbario',
        type: 'Cocina de autor',
        priceRange: 'Desde $24.800 hasta $70.000 COP',
        description: 'Experiencia gastronómica con hierbas y vegetales de huerta propia.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/5a/1a/c9/herbario.jpg?w=1800&h=1000&s=1',
        specialties: ['Platos vegetarianos', 'Infusiones', 'Cocina molecular'],
        rating: 4.8
      }
    ],

    gastronomy: {
      description: 'La gastronomía antioqueña es contundente y llena de sabor, destacando la bandeja paisa como plato insignia de Colombia.',
      typicalDishes: [
        {
          name: 'Bandeja Paisa',
          description: 'Plato completo con frijoles, arroz, carne molida, chicharrón, chorizo, huevo frito, aguacate, arepa y plátano maduro.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.AnZh6QS4zdQ4kJugYnBTGgHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$25.000 - $40.000 COP'
        },
        {
          name: 'Mondongo Antioqueño',
          description: 'Sopa de panza de res con verduras, especias y servida con arroz y aguacate.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.pNYy5sO35U_xZbjjXk3M6wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$18.000 - $30.000 COP'
        },
        {
          name: 'Sancocho Antioqueño',
          description: 'Sopa espesa con carne, plátano, yuca, mazorca, papa y cilantro.',
          image: 'https://www.mycolombianrecipes.com/wp-content/uploads/2014/11/Sancocho-Paisa-Paisa-Region-Soup.jpg',
          price: '$20.000 - $35.000 COP'
        },
        {
          name: 'Arepa de Chócolo',
          description: 'Arepa dulce de maíz tierno, asada y servida con queso.',
          image: 'https://elcampesino.co/wp-content/uploads/2018/11/arepa-de-choclo.jpg',
          price: '$5.000 - $12.000 COP'
        },
        {
          name: 'Frijoles Antioqueños',
          description: 'Frijoles rojos cocidos con cerdo, plátano maduro, aguacate y arroz.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2023/03/frijoles-antioquenos.jpg',
          price: '$15.000 - $25.000 COP'
        },
        {
          name: 'Chicharrón Antioqueño',
          description: 'Piel de cerdo frita crujiente, servido con arepa y limón.',
          image: 'https://tofuu.getjusto.com/orioneat-local/resized2/Yn6DZEcMbeJjs9L7J-2400-x.webp',
          price: '$12.000 - $22.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Aguapanela con Limón',
          description: 'Bebida caliente de panela con limón, perfecta para el clima fresco de la montaña.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.vAxebaJTspQmt5oBVSioMwHaE1?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Café Paisa',
          description: 'Café de las montañas antioqueñas, fuerte y aromático.',
          image: 'https://i.pinimg.com/originals/6b/03/72/6b03723b2b3391eb153ed93817b1c877.jpg',
          price: '$3.500 - $10.000 COP'
        },
        {
          name: 'Mazamorra con Panela',
          description: 'Bebida espesa de maíz blanco servida con panela y leche.',
          image: 'https://thumbs.dreamstime.com/b/mazamorra-de-comida-t%C3%ADpica-colombiana-con-panela-un-trozo-foto-sobre-fondo-madera-230943267.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Guarapo',
          description: 'Jugo de caña de azúcar recién exprimido, dulce y refrescante.',
          image: 'https://th.bing.com/th/id/R.56b108564abae03fa17b1ed9b9191615?rik=IL5eKGgvXflB6A&pid=ImgRaw&r=0',
          price: '$3.000 - $6.000 COP'
        },
      ],
      desserts: [
        {
          name: 'Natilla Antioqueña',
          description: 'Postre cremoso de maíz y panela, tradicional en diciembre.',
          image: 'https://elcomercio.pe/resizer/v2/3SA6BKQSFVDI7CRQFC4JMUFRZA.jpg?auth=278abc8f4a6efad1c6659145637977ad0e8582ee2428b53e59ca2d35bbe09db7&width=5867&height=3911&quality=75&smart=true',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Buñuelos',
          description: 'Bolas fritas de masa de maíz y queso, crujientes por fuera.',
          image: 'https://caracol.com.co/resizer/Dj6OVFN9i5r4YCiL8Z-gGBvxru8=/768x576/filters:format(jpg):quality(70)/cloudfront-us-east-1.images.arcpublishing.com/prisaradioco/XH4CAUPCSBBFREEO6AISDAZEQU.jpg',
          price: '$1.500 - $3.000 COP c/u'
        },
        {
          name: 'Arequipe Antioqueño',
          description: 'Dulce de leche tradicional, cremoso y dulce.',
          image: 'https://misrecetascolombia.com/wp-content/uploads/2020/12/Arequipe-Colombiano.jpg',
          price: '$8.000 - $15.000 COP (frasco)'
        },
        {
          name: 'Brevas con Queso',
          description: 'Higos confitados acompañados de queso fresco.',
          image: 'https://th.bing.com/th/id/R.0917c8261b536a64886a34fe1abd841e?rik=AKvzyb37ykXa9w&riu=http%3a%2f%2f1.bp.blogspot.com%2f-9bF4Gu6LkTo%2fU5Se54RzQ1I%2fAAAAAAAAJhg%2ftPiqsqRS5Eg%2fs1600%2f20140608_132202.jpg&ehk=7ZIWyFkzKT%2b4FOvm%2fH71sAlZMHyCdxqg3%2fUkJ1o1dvQ%3d&risl=&pid=ImgRaw&r=0',
          price: '$6.000 - $12.000 COP'
        },
      ],
    },

    hotels: [
      {
        name: 'Hotel Poblado Plaza',
        category: '5 estrellas',
        location: 'El Poblado, Medellín',
        price: '$380.000 COP/noche',
        promo: '3x2 noches + desayuno gratis',
        description: 'Hotel moderno en el corazón de El Poblado, zona exclusiva de Medellín.',
        image: 'https://image-tc.galaxy.tf/wijpeg-1gw5iue0t1mwvfdihdfnp7nyr/fachada-pp-actualizada-baja.jpg?width=1920',
        amenities: ['Rooftop bar', 'Piscina', 'Spa', 'Restaurante gourmet', 'Gimnasio'],
        rating: 4.7
      },
      {
        name: 'Hotel Boutique Vivre',
        category: '4 estrellas boutique',
        location: 'Laureles, Medellín',
        price: '$250.000 COP/noche',
        promo: '15% descuento + upgrade gratis',
        description: 'Hotel boutique con diseño contemporáneo y servicio personalizado.',
        image: 'https://th.bing.com/th/id/R.39800b0768347f8859f9a71b9f3c0806?rik=4WMpzjqd7nuZBA&riu=http%3a%2f%2fcdn.precioyviajes.com%2f02%2f13%2f02%2f02130299_gp.jpg&ehk=nhbsq7JLN4xFrFra9fAveV5UfxzkfDmcB63fUQtBQG0%3d&risl=&pid=ImgRaw&r=0',
        amenities: ['WiFi gratis', 'Desayuno artesanal', 'Terraza', 'Bar', 'Concierge'],
        rating: 4.8
      },
      {
        name: 'Finca Hotel Los Girasoles',
        category: 'Hotel rural',
        location: 'Guatapé',
        price: '$200.000 COP/noche',
        promo: '20% descuento estancia 3+ noches',
        description: 'Finca cafetera con vistas al embalse de Guatapé.',
        image: 'https://mifinka.com/backnode/fincas/277/General/2773866.png',
        amenities: ['Vista al embalse', 'Tour cafetero', 'Piscina', 'Restaurante', 'Kayaks'],
        rating: 4.6
      },
      {
        name: 'Casa Kiwi Hostel',
        category: 'Hostal boutique',
        location: 'El Poblado, Medellín',
        price: '$80.000 COP/noche',
        promo: 'Free walking tour incluido',
        description: 'Hostal acogedor con ambiente social y tours diarios.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/cd/43/52/casa-kiwi-hostel-medellin.jpg?w=700&h=-1&s=1',
        amenities: ['Cocina compartida', 'Bar', 'Tours gratis', 'WiFi', 'Terraza'],
        rating: 4.7
      },
      {
        name: 'Hotel Dann Carlton Medellín',
        category: '5 estrellas',
        location: 'El Poblado, Medellín',
        price: '$420.000 COP/noche',
        promo: 'Club ejecutivo con upgrade',
        description: 'Hotel de lujo con servicio ejecutivo y ubicación premium.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/6776399.jpg?k=9b0ac0bb93b0cef4473be54a0269eb5ec083ce06388602c5cadb3804df5da5ff&o=&hp=1',
        amenities: ['Piscina rooftop', 'Spa completo', 'Gimnasio', '3 Restaurantes', 'Salones eventos'],
        rating: 4.8
      },
      {
        name: 'Hacienda Balandú',
        category: 'Hotel rural boutique',
        location: 'Carmen de Viboral',
        price: '$320.000 COP/noche',
        promo: 'Actividades de granja incluidas',
        description: 'Hacienda tradicional con experiencia rural completa.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/7f/3e/56/hotel-hacienda-balandu.jpg?w=700&h=-1&s=1',
        amenities: ['Granja', 'Caballos', 'Restaurante orgánico', 'Senderos', 'Fogata'],
        rating: 4.9
      },
    ],

    touristSites: [
      {
        name: 'Piedra del Peñol (El Peñón de Guatapé)',
        description: 'Monolito granítico gigante de 220 metros de altura con 740 escalones en zigzag tallados en la roca. Vista panorámica 360° del embalse de Guatapé con sus islas, montañas verdes y pueblos. Uno de los iconos de Colombia. La subida es desafiante pero la vista vale cada escalón.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.HfTpgnf--jb5yQ3yqYTUVgHaKX?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 8am-6pm',
        price: '$25.000 COP',
        duration: '2-3 horas',
        highlights: ['740 escalones', 'Vista panorámica embalse', 'Fotos espectaculares', 'Tiendas artesanías arriba'],
        tips: ['Sube temprano para evitar multitudes', 'Lleva agua', 'No apto para personas con movilidad reducida', 'Combina con Guatapé pueblo']
      },
      {
        name: 'Comuna 13 - Graffiti Tour',
        description: 'Barrio que pasó de ser el más peligroso de Medellín a un símbolo de transformación social. Escaleras eléctricas que conectan la comuna, murales espectaculares de arte urbano, música hip hop, breakdance en las calles. Historia de resiliencia contada a través del arte.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.FKWc5t_HZMU-9YIe-EU85gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Tours diarios 10am, 2pm, 4pm',
        price: 'Tours guiados $25.000 - $40.000 COP',
        duration: '2-3 horas',
        highlights: ['Escaleras eléctricas', 'Murales de arte urbano', 'Shows de hip hop', 'Historia de transformación'],
        tips: ['Mejor con guía local', 'No vayas solo, ve en tour organizado', 'Lleva efectivo para artesanías', 'Respeta la comunidad']
      },
      {
        name: 'Parque Arví',
        description: 'Reserva natural de 16,000 hectáreas en las montañas sobre Medellín, accesible por metrocable panorámico. Senderos ecológicos, mercado campesino orgánico los fines de semana, bosques nativos, avistamiento de aves. Escape perfecto del bullicio de la ciudad.',
        image: 'https://www.sitiosturisticoscolombia.com/wp-content/uploads/lago-parque-arvi.jpg',
        hours: 'Mar-Dom 9am-5pm',
        price: 'Entrada $10.000 + metrocable $10.000',
        duration: '4-6 horas',
        highlights: ['Metrocable panorámico', 'Senderos ecológicos', 'Mercado orgánico domingos', 'Bosque nativo'],
        tips: ['Lleva ropa abrigada', 'Visita en domingo para el mercado', 'Combina con Comuna 13', 'Prueba la comida campesina']
      },
      {
        name: 'Museo de Antioquia y Plaza Botero',
        description: 'Museo de arte más importante de Antioquia con la mayor colección de obras de Fernando Botero. Plaza Botero frente al museo exhibe 23 esculturas monumentales del maestro. Arte colombiano, precolombino y latinoamericano. Edificio histórico art déco.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.pnJcrfGQnas_hSRwUvlc7QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Lun-Sáb 10am-5:30pm, Dom 10am-4:30pm',
        price: '$18.000 COP (gratis domingos)',
        duration: '2-3 horas',
        highlights: ['Obras de Botero', '23 esculturas en plaza', 'Arte precolombino', 'Entrada gratis domingos'],
        tips: ['Lunes cerrado', 'Fotos permitidas sin flash', 'Tour guiado gratuito', 'Visita la plaza primero']
      },
      {
        name: 'Guatapé - Pueblo de Zócalos',
        description: 'Pueblo más colorido de Colombia con zócalos pintados a mano en cada fachada representando oficios, tradiciones y símbolos paisas. Calles empedradas, malecón sobre el embalse, paseos en lancha, ambiente familiar. Complemento perfecto de la Piedra del Peñol.',
        image: 'https://elturismoencolombia.com/wp-content/uploads/2023/01/colorful-street-in-guatape-colombia.jpg',
        hours: 'Pueblo: acceso libre 24h',
        price: 'Tours desde $150.000 COP (incluye Piedra)',
        duration: 'Día completo',
        highlights: ['Zócalos pintados únicos', 'Malecón del embalse', 'Paseos en lancha', 'Artesanías'],
        tips: ['Combina con Piedra del Peñol', 'Paseo en lancha imperdible', 'Almuerza trucha local', 'Hospédate 1 noche si puedes']
      },
      {
        name: 'Pueblito Paisa',
        description: 'Réplica de pueblo antioqueño típico construida en el Cerro Nutibara. Arquitectura tradicional con plaza, iglesia, alcaldía y tiendas artesanales. Vista panorámica de 360° de todo Medellín. Perfecto para entender la cultura paisa y tener la mejor foto de la ciudad.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.3lhrIxeYEQV5eGzFCdXefQHaEy?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 9am-10pm',
        price: 'Gratis',
        duration: '1-2 horas',
        highlights: ['Vista panorámica de Medellín', 'Arquitectura paisa tradicional', 'Tiendas artesanías', 'Atardecer espectacular'],
        tips: ['Ve al atardecer para mejores fotos', 'Acceso en carro o taxi', 'Combina con Museo El Castillo', 'Venta de souvenirs']
      },
      {
        name: 'Jardín - Pueblo Patrimonio',
        description: 'Pueblo patrimonio en el suroeste antioqueño con arquitectura colonial perfecta, plaza central con faroles y sillas de colores, paisajes cafeteros, cascadas, Cueva del Esplendor y avistamiento del Gallito de Roca. Antioquia auténtica y tranquila.',
        image: 'https://colombia.travel/sites/default/files/jardin_antioquia%20%281%29.png',
        hours: 'Pueblo: acceso libre',
        price: 'Tours cueva $80.000 - $120.000 COP',
        duration: '2 días recomendado',
        highlights: ['Cueva del Esplendor', 'Gallito de roca', 'Café de altura', 'Arquitectura colonial'],
        tips: ['Mínimo 2 días para disfrutar', 'Cueva del Esplendor imperdible', 'Tour al amanecer para gallitos', 'Finca cafetera recomendada']
      },
      {
        name: 'Santa Fe de Antioquia',
        description: 'Primera capital de Antioquia, ciudad colonial Monumento Nacional con calles empedradas, iglesias coloniales, casas blancas con balcones. Puente de Occidente histórico sobre el río Cauca. Clima cálido, arquitectura perfecta, tradición paisa pura.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.SxrW32QhRDtTAJLcf-EavAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre',
        price: 'Gratis (tours $30.000 COP)',
        duration: '1 día o fin de semana',
        highlights: ['Puente de Occidente histórico', 'Arquitectura colonial', 'Iglesias del siglo XVIII', 'Clima cálido'],
        tips: ['Escapa caluroso de Medellín', 'Visita el Puente de Occidente', 'Dulces tradicionales', 'Hospédate en hotel colonial']
      },
      {
        name: 'Metrocable de Medellín',
        description: 'Sistema de transporte por cable integrado al Metro, primero en usarse como transporte público masivo. Vista aérea de Medellín, comunas y montañas. Líneas K y L te llevan a barrios populares y Parque Arví. Símbolo de transformación social de la ciudad.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/11/f6/c5/42/medellin-metrocable.jpg',
        hours: 'Lun-Sáb 5am-11pm, Dom 5am-10pm',
        price: '$3.000 - $10.000 COP',
        duration: '1-2 horas (ida y vuelta)',
        highlights: ['Vista panorámica de Medellín', 'Experiencia única', 'Acceso a Parque Arví', 'Innovación social'],
        tips: ['Compra tarjeta Cívica en estaciones', 'Línea L va a Parque Arví', 'Evita hora pico (6-9am, 5-7pm)', 'Fotos espectaculares']
      },
      {
        name: 'Parque Explora y Planetario',
        description: 'Museo interactivo de ciencia y tecnología más grande de América Latina. Acuario con peces del Amazonas y Pacífico, vivario con reptiles, sala de dinosaurios, experimentos interactivos. Planetario con shows de astronomía. Perfecto para familias.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/62/61/c5/nuestro-museo-esta-en.jpg?w=1200&h=-1&s=1',
        hours: 'Mar-Vie 8:30am-5:30pm, Sáb-Dom 10am-6:30pm',
        price: '$30.000 COP adultos, $20.000 niños',
        duration: '3-4 horas',
        highlights: ['Acuario Amazonas', 'Vivario reptiles', 'Experimentos interactivos', 'Shows planetario'],
        tips: ['Ideal para niños y familias', 'Compra entrada online', 'Planea medio día completo', 'Zona de Botanical Garden al lado']
      }
    ]
  },

  // Cartagena - Bolívar
  'Bolívar': {
    name: 'Bolívar',
    region: 'Bolívar',
    description: 'Cartagena colonial, playas del Caribe y patrimonio histórico.',
    price: 'Desde $550.000 COP',
    image: 'https://regions.colombia.travel/sites/default/files/inline-images/Bolivar%201000px_0.png',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ96rsOsPkenbPYBlTFq387D1J2zbq6iwDqtw&s',
      'https://imagenes2.eltiempo.com/files/image_414_314/uploads/2017/06/15/5942ba5ee2d91.jpeg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9zgOKjXI0qpk3wruLH0rKMgMejuDm2DogDQ&s '
    ],
    highlights: ['Cartagena', 'Islas del Rosario', 'Mompox', 'Playa Blanca'],

    detailedInfo: {
      history: 'Bolívar es el corazón del Caribe colombiano, donde la historia colonial cobra vida en cada piedra de Cartagena de Indias, joya arquitectónica declarada Patrimonio de la Humanidad. Fundada en 1533, Cartagena fue el puerto más importante del imperio español en América, protegido por murallas imponentes y fortalezas como el Castillo de San Felipe de Barajas. Hoy, sus calles empedradas, balcones coloniales cubiertos de buganvilias y plazas llenas de vida nocturna hacen de esta ciudad un destino romántico sin igual. Pero Bolívar es mucho más: las Islas del Rosario ofrecen playas de postal con aguas cristalinas, Mompox, declarada también Patrimonio de la Humanidad, parece detenida en el tiempo junto al río Magdalena, mientras que las playas vírgenes de Isla Barú invitan al descanso absoluto. La gastronomía caribeña, con sus sabores a coco, mariscos frescos y sazón palenquera, refleja la mezcla cultural afrodescendiente, española e indígena que define a Bolívar. Cada atardecer sobre el mar Caribe, cada ritmo de champeta en Getsemaní, cada paseo por las murallas, confirma que Cartagena y Bolívar son destinos que enamoran para siempre.',
      climate: 'Tropical cálido y húmedo, 28-32°C todo el año, brisa marina constante',
      bestTime: 'Diciembre-abril (temporada seca); enero (Hay Festival); noviembre (Independencia)',
      population: '2.2 millones de habitantes'
    },

    tourPlans: [
      {
        name: 'Cartagena Mágica',
        duration: '4 días / 3 noches',
        price: '$850.000 COP',
        description: 'Descubre la magia de Cartagena: ciudad amurallada, playas y cultura caribeña.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.MaJjO9NYp16A9eo-T46RZQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel en ciudad amurallada', 'Desayunos', 'Tours', 'Transporte', 'Islas'],
        itinerary: [
          {
            day: 1,
            title: 'Ciudad Amurallada',
            activities: [
              'Llegada y check-in',
              'Tour por el centro histórico',
              'Plaza Santo Domingo',
              'Catedral de Cartagena',
              'Cena en restaurante colonial'
            ]
          },
          {
            day: 2,
            title: 'Islas del Rosario',
            activities: [
              'Salida en lancha',
              'Snorkeling en arrecifes',
              'Almuerzo en isla',
              'Playa y relax',
              'Regreso atardecer'
            ]
          },
          {
            day: 3,
            title: 'Castillo y Playa',
            activities: [
              'Visita Castillo San Felipe',
              'Convento de la Popa',
              'Tarde en Playa Blanca',
              'Sunset en las murallas'
            ]
          },
          {
            day: 4,
            title: 'Getsemaní y Despedida',
            activities: [
              'Tour por Getsemaní',
              'Arte urbano',
              'Compras de artesanías',
              'Traslado aeropuerto'
            ]
          }
        ]
      },
      {
        name: 'Cartagena Romance',
        duration: '3 días / 2 noches',
        price: '$1.200.000 COP',
        description: 'Plan romántico con cenas especiales, spa y paseos privados.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.QMKCNBaYvqj-goOUi10B1gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel boutique', 'Cenas románticas', 'Spa', 'Tours privados', 'Champagne'],
        itinerary: [
          {
            day: 1,
            title: 'Bienvenida Romántica',
            activities: [
              'Check-in con champagne',
              'Spa en pareja',
              'Cena romántica con vista al mar',
              'Paseo nocturno por murallas'
            ]
          },
          {
            day: 2,
            title: 'Isla Privada',
            activities: [
              'Yate privado a isla',
              'Picnic en playa',
              'Snorkeling',
              'Masaje en la playa',
              'Cena gourmet'
            ]
          },
          {
            day: 3,
            title: 'Último Día',
            activities: [
              'Desayuno en cama',
              'Sesión de fotos profesional',
              'Almuerzo en rooftop',
              'Traslado'
            ]
          }
        ]
      },
      {
        name: 'Mompox Colonial',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Descubre Mompox, pueblo Patrimonio de la Humanidad en el río Magdalena.',
        image: 'https://bnbcolombia.com/wp-content/uploads/2022/08/Santa-Cruz-de-Mompox.jpg',
        includes: ['Transporte', 'Hotel colonial', 'Desayunos', 'Tours', 'Paseo en canoa'],
        itinerary: [
          {
            day: 1,
            title: 'Mompox Histórica',
            activities: [
              'Traslado desde Cartagena',
              'Check-in hotel colonial',
              'Tour arquitectura colonial',
              'Iglesias históricas',
              'Talleres de filigrana',
              'Cena típica',
            ]
          },
          {
            day: 2,
            title: 'Río y Naturaleza',
            activities: [
              'Paseo en canoa río Magdalena',
              'Ciénaga observación aves',
              'Degustación productos locales',
              'Regreso a Cartagena',
            ]
          },
        ],
      },
      {
        name: 'Aventura en Isla Barú',
        duration: '2 días / 1 noche',
        price: '$550.000 COP',
        description: 'Escápate a playas paradisíacas de Isla Barú con snorkeling y kayak.',
        image: 'https://www.bachelorpartiescolombia.com/wp-content/uploads/2019/06/Cholon-Tour-Baru-Island-Cartagena-Colombia-Guide-22.jpg',
        includes: ['Hotel playa', 'Alimentación completa', 'Deportes acuáticos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Playa y Aventura',
            activities: [
              'Traslado a Isla Barú',
              'Playa Blanca',
              'Kayak y paddleboard',
              'Snorkeling en arrecife',
              'BBQ en la playa',
            ]
          },
          {
            day: 2,
            title: 'Relax Caribeño',
            activities: [
              'Yoga frente al mar',
              'Masaje en la playa',
              'Almuerzo mariscos',
              'Última tarde en playa',
              'Regreso',
            ]
          },
        ],
      },
      {
        name: 'Cartagena Cultural',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Tour cultural completo por museos, palacios y sitios históricos.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.fn_5Joe-WDzXpSpT0QwuewHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Guía experto', 'Entradas a museos', 'Transporte', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Historia y Cultura',
            activities: [
              'Palacio de la Inquisición',
              'Museo del Oro Zenú',
              'Teatro Heredia',
              'Almuerzo colonial',
              'Casa de Rafael Núñez',
              'Convento de la Popa',
            ]
          },
        ],
      },
      {
        name: 'Fiesta y Rumba Cartagenera',
        duration: '2 días / 1 noche',
        price: '$480.000 COP',
        description: 'Vive la rumba caribeña en Getsemaní y Bazurto Social Club.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.94oSAo73RaA2VgHidJkWgQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel en Getsemaní', 'Desayunos', 'Cover clubes', 'Clase de champeta', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Rumba Cartagenera',
            activities: [
              'Check-in en Getsemaní',
              'Tarde libre playa',
              'Clase de champeta',
              'Cena en El Arsenal',
              'Bazurto Social Club',
              'Alquimico cocktail bar',
            ]
          },
          {
            day: 2,
            title: 'Playa y Despedida',
            activities: [
              'Desayuno',
              'Playa Bocagrande',
              'Almuerzo mariscos',
              'Check-out',
            ]
          },
        ],
      },
    ],

    restaurants: [
      {
        name: 'La Vitrola',
        type: 'Comida caribeña',
        priceRange: 'Desde $53.000 hasta $395.000 COP',
        description: 'Restaurante icónico con música en vivo y cocina caribeña de autor.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.hDRmhiEtjpFQBEvEBIsH2QHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Pargo frito', 'Arroz con coco', 'Ceviche'],
        rating: 4.8
      },
      {
        name: 'Carmen',
        type: 'Alta cocina',
        priceRange: 'Desde $56.000 hasta $650.000 COP',
        description: 'Restaurante gourmet con menú degustación y maridaje.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.GWPttaumsdu3r040th4ihwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Menú degustación', 'Langosta caribeña', 'Postres de autor'],
        rating: 4.9
      },
      {
        name: 'La Cevichería',
        type: 'Mariscos',
        priceRange: 'Desde $35.000 hasta $320.000 COP',
        description: 'Famoso por el mejor ceviche de Cartagena.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/16/aa/88/1f/photo3jpg.jpg',
        specialties: ['Ceviche mixto', 'Tiradito', 'Causa limeña'],
        rating: 4.7
      }
    ],

    gastronomy: {
      description: 'La gastronomía cartagenera mezcla influencias africanas, españolas e indígenas con ingredientes del Caribe.',
      typicalDishes: [
        {
          name: 'Arroz con Coco',
          description: 'Arroz cocido en leche de coco con pasas y azúcar, acompañamiento típico caribeño.',
          image: 'https://www.paulinacocina.net/wp-content/uploads/2024/01/receta-arroz-con-coco-colombiano-Paulina-Cocina-Recetas.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Pargo Frito',
          description: 'Pescado entero frito servido con patacones, arroz de coco y ensalada.',
          image: 'https://www.foodandwine.com/thmb/S902-RjyjtWN8vvGEpIfUA02rm8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Whole-Fried-Snapper-with-Cashew-Nuoc-Cham-FT-RECIPE1222-367d4c5c33874b0386b322db7d230395.jpg',
          price: '$35.000 - $55.000 COP'
        },
        {
          name: 'Arepa de Huevo',
          description: 'Arepa frita rellena de huevo, típica del desayuno cartagenero.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.YteZvMLrzStUj2PFfKxZpgHaE5?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Cazuela de Mariscos',
          description: 'Sopa cremosa con langostinos, calamares, pulpo, pescado y leche de coco.',
          image: 'https://cdn7.kiwilimon.com/recetaimagen/33850/39348.jpg',
          price: '$30.000 - $50.000 COP'
        },
        {
          name: 'Sancocho de Pescado',
          description: 'Sopa espesa de pescado con yuca, plátano, ñame y cilantro.',
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/sancocho-de-pescado-1642.gif',
          price: '$20.000 - $35.000 COP'
        },
        {
          name: 'Ceviche Cartagenero',
          description: 'Pescado o mariscos marinados en limón con cebolla, cilantro y ají.',
          image: 'https://tse1.mm.bing.net/th/id/OIP._dA7zHo1-Rs-fKtn5mi-ugHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$25.000 - $45.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Limonada de Coco',
          description: 'Limonada refrescante con leche de coco, típica del Caribe colombiano.',
          image: 'https://i0.wp.com/www.pasionthermomix.co/wp-content/uploads/2022/05/captura-de-pantalla-2020-12-14-a-las-22-13-27_1.jpg?fit=1256%2C883&ssl=1',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Coco Loco',
          description: 'Cóctel en coco natural con ron, leche condensada y hielo.',
          image: 'https://www.losvinos.com.ar/wp-content/uploads/2019/05/Coco-loco-971x1024.jpg',
          price: '$15.000 - $25.000 COP'
        },
        {
          name: 'Jugo de Tamarindo',
          description: 'Bebida refrescante y agridulce de tamarindo natural.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.tYvx8K039e3uwrMfKjpkvwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Ron Caribeño',
          description: 'Ron artesanal de la región, servido solo o en cócteles.',
          image: 'https://www.elconfidencialdigital.com/asset/thumbnail,1280,720,center,center/media/elconfidencialdigital/images/2025/08/28/2025082813532830373.jpg',
          price: '$12.000 - $35.000 COP'
        },
      ],
      desserts: [
        {
          name: 'Cocadas',
          description: 'Dulce de coco rallado con panela, tradicional de las palenqueras.',
          image: 'https://www.tasteofhome.com/wp-content/uploads/2022/08/Cocadas-FT-Ericka-Sanchez-for-Taste-of-Home-JVedit.jpg?resize=1536',
          price: '$2.000 - $5.000 COP c/u'
        },
        {
          name: 'Enyucado',
          description: 'Postre de yuca, coco, queso y anís, horneado hasta dorar.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/10/enyucado-2-1024x601.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Dulce de Papaya',
          description: 'Papaya verde en almíbar con panela y especias.',
          image: 'https://cielitorosado.com/wp-content/uploads/2022/08/DULCE-DE-PAPAYA-sm-1024x853.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Arequipe con Coco',
          description: 'Dulce de leche mezclado con coco rallado, versión caribeña.',
          image: 'https://1.bp.blogspot.com/-st_183r79wY/X5rzbp4iZQI/AAAAAAAAF2g/24pFEwqCXtUctalWgxfTvP4o5C9jNPnnQCLcBGAsYHQ/s1275/IMG_20201018_071731316.jpg',
          price: '$8.000 - $16.000 COP'
        },
      ],
    },

    hotels: [
      {
        name: 'Hotel Santa Clara Sofitel',
        category: '5 estrellas lujo',
        location: 'Ciudad Amurallada',
        price: '$950.000 COP/noche',
        promo: 'Upgrade gratis + spa 20% descuento',
        description: 'Hotel de lujo en convento del siglo XVII dentro de la ciudad amurallada.',
        image: 'https://bonvivant.co.uk/journal/wp-content/uploads/2013/03/Sofitel-Legend-Santa-Clara.jpeg',
        amenities: ['Piscina', 'Spa', '3 Restaurantes', 'Bar rooftop', 'Servicio mayordomo'],
        rating: 4.9
      },
      {
        name: 'Casa San Agustín',
        category: 'Boutique 5 estrellas',
        location: 'Centro Histórico',
        price: '$750.000 COP/noche',
        promo: '3x2 noches + desayuno incluido',
        description: 'Hotel boutique en mansión colonial restaurada.',
        image: 'https://th.bing.com/th/id/R.3e7565fd1d1267b2225e9aba59f91270?rik=dapPeaKQ%2bC%2bntg&pid=ImgRaw&r=0',
        amenities: ['Piscina en patio', 'Spa', 'Restaurante gourmet', 'Bar', 'Concierge'],
        rating: 4.8
      },
      {
        name: 'Hotel Boutique Casa del Arzobispado',
        category: '4 estrellas',
        location: 'Ciudad Amurallada',
        price: '$450.000 COP/noche',
        promo: '15% descuento + tour gratis',
        description: 'Hotel colonial con terraza panorámica y atención personalizada.',
        image: 'https://pix10.agoda.net/hotelImages/367/367267/367267_1211132335008404833.jpg?s=1024x768',
        amenities: ['Rooftop con jacuzzi', 'Desayuno gourmet', 'WiFi', 'Bar', 'Tours'],
        rating: 4.7
      },
      {
        name: 'Hotel Playa Blanca Beach Resort',
        category: '4 estrellas',
        location: 'Isla Barú',
        price: '$380.000 COP/noche',
        promo: 'Todo incluido disponible',
        description: 'Resort frente a playa de arena blanca en Isla Barú.',
        image: 'https://th.bing.com/th/id/R.08ddeacd00331be09adfe5105f6d0a54?rik=SSkBk0wt2HvtTw&pid=ImgRaw&r=0',
        amenities: ['Playa privada', 'Piscina', '2 Restaurantes', 'Deportes acuáticos', 'Spa'],
        rating: 4.5
      },
      {
        name: 'Hotel Caribe by Faranda',
        category: '4 estrellas',
        location: 'Bocagrande',
        price: '$320.000 COP/noche',
        promo: 'Todo incluido disponible',
        description: 'Hotel clásico de Cartagena con playa privada y múltiples piscinas.',
        image: 'https://cdn.hotelplanner.com/Common/Images/Hotels/564824_1.jpg',
        amenities: ['4 Piscinas', 'Playa privada', 'Restaurantes', 'Spa', 'Casino'],
        rating: 4.4
      },
      {
        name: 'Getsemaní Hostel Boutique',
        category: 'Hostal boutique',
        location: 'Getsemaní',
        price: '$90.000 COP/noche',
        promo: 'Tours gratis + desayuno',
        description: 'Hostal moderno en el corazón del barrio bohemio de Cartagena.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.QSwS6iIbX_SrVViAHf_gPQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Terraza rooftop', 'Bar', 'Tours gratis', 'WiFi', 'Cocina compartida'],
        rating: 4.6
      },
    ],

    touristSites: [
      {
        name: 'Ciudad Amurallada',
        description: 'Centro histórico colonial Patrimonio de la Humanidad con murallas del siglo XVI que rodean calles empedradas, balcones coloniales con buganvilias, plazas vibrantes, iglesias barrocas y palacios coloniales. Corazón romántico de Cartagena donde cada esquina cuenta historia.',
        image: 'https://as1.ftcdn.net/v2/jpg/04/52/04/14/1000_F_452041427_WSozjr0QPrAAkLtB1CcXdzydneKgzZsl.jpg',
        hours: 'Acceso libre 24h',
        price: 'Gratis (tours guiados desde $30.000)',
        duration: '3-4 horas (o más)',
        highlights: ['Plaza Santo Domingo', 'Catedral de Cartagena', 'Palacio de la Inquisición', 'Calles empedradas'],
        tips: ['Mejor recorrer en la mañana o al atardecer', 'Usa zapatos cómodos para caminar', 'Visita gratis las iglesias', 'Cena en Plaza Santo Domingo']
      },
      {
        name: 'Castillo San Felipe de Barajas',
        description: 'La fortaleza militar española más grande de América. Impresionante estructura del siglo XVII con túneles subterráneos, galerías secretas y sistema defensivo genial. Vista panorámica de Cartagena desde la cima. Obra maestra de ingeniería militar colonial.',
        image: 'https://www.eluniversal.com.co/resizer/v2/VVLST6DPP5BIHEFIHVLF5KKTWE.jpg?auth=23752c69c8390eb76fb8a7e5e545b76471a3007a256bcc4805691bc3ebe3d99d&smart=true&width=1200&height=800&quality=70',
        hours: 'Lun-Dom 8am-6pm',
        price: '$25.000 COP',
        duration: '2-3 horas',
        highlights: ['Túneles subterráneos', 'Galerías de comunicación', 'Vista panorámica de Cartagena', 'Sistema defensivo'],
        tips: ['Ve temprano para evitar el calor', 'Lleva agua y gorra', 'Contrata guía para entender la historia', 'Explora todos los túneles']
      },
      {
        name: 'Islas del Rosario',
        description: 'Archipiélago paradisíaco con 27 islas de playas de arena blanca, aguas cristalinas turquesa y arrecifes de coral. Parque Nacional Natural. Snorkeling espectacular, Oceanario con delfines y tortugas, playas vírgenes. Escape perfecto del bullicio de Cartagena.',
        image: 'https://www.triviantes.com/wp-content/uploads/2021/12/Tours-a-las-Islas-del-Rosario-desde-Cartagena-1.jpg',
        hours: 'Tours diarios 8am salida',
        price: 'Tour desde $120.000 - $200.000 COP',
        duration: 'Día completo',
        highlights: ['Oceanario con delfines', 'Snorkeling en arrecifes', 'Playas paradisíacas', 'Almuerzo en isla'],
        tips: ['Reserva con anticipación', 'Lleva bloqueador biodegradable', 'Sal temprano para aprovechar el día', 'Confirma qué incluye el tour']
      },
      {
        name: 'Getsemaní',
        description: 'Barrio bohemio y colorido, epicentro cultural y artístico de Cartagena. Murales espectaculares, arte urbano de clase mundial, música en vivo, bares de moda, hostales boutique. Antes marginal, hoy el barrio más trendy. Vida nocturna auténtica.',
        image: 'https://cdn.getyourguide.com/img/tour/5f35425444788.jpeg/146.jpg',
        hours: 'Acceso libre 24h',
        price: 'Gratis',
        duration: '2-3 horas',
        highlights: ['Plaza de la Trinidad', 'Arte urbano y murales', 'Bares y música en vivo', 'Café Havana'],
        tips: ['Mejor de noche para ambiente completo', 'Tour de grafiti gratuito', 'Visita Café Havana para música', 'Cuida tus pertenencias']
      },
      {
        name: 'Playa Blanca',
        description: 'La playa más famosa de Isla Barú con arena blanca fina, aguas cristalinas caribeñas y ambiente relajado. Palmeras, hamacas, restaurantes de mariscos, vendedores de cocadas. Día perfecto de sol y mar a solo 1 hora de Cartagena.',
        image: 'https://th.bing.com/th/id/R.471ff174afb07a147f7c2485c8b400cf?rik=A1lYm5pDpCfblg&pid=ImgRaw&r=0',
        hours: 'Todos los días 8am-6pm',
        price: 'Transporte desde $50.000 - $80.000 COP',
        duration: 'Día completo',
        highlights: ['Arena blanca perfecta', 'Aguas cristalinas', 'Restaurantes de mariscos', 'Ambiente relajado'],
        tips: ['Lleva efectivo (no siempre hay datáfono)', 'Negocia precio de transporte y sillas', 'Llega temprano para mejor lugar', 'Prueba el pescado frito']
      },
      {
        name: 'Convento de la Popa',
        description: 'Convento agustino del siglo XVII en la cima del cerro La Popa (150m altura). Vista panorámica 360° de toda Cartagena, bahía, mar Caribe e islas. Patio colonial con flores, capilla milagrosa, claustro con arcadas. Lugar sagrado y turístico.',
        image: 'https://cartagenacolombiarentals.com/wp-content/uploads/2015/09/convento-la-popa.jpg',
        hours: 'Lun-Dom 8:30am-5:30pm',
        price: '$15.000 COP',
        duration: '1-2 horas',
        highlights: ['Vista panorámica de Cartagena', 'Patio colonial con flores', 'Capilla de la Virgen de la Candelaria', 'Claustro agustino'],
        tips: ['Toma taxi seguro (zona peligrosa caminando)', 'Mejor vista al atardecer', 'Lleva cámara para fotos espectaculares', 'Visita la tienda de recuerdos']
      },
      {
        name: 'Palacio de la Inquisición',
        description: 'Museo en palacio barroco del siglo XVIII, antigua sede del Tribunal de la Santa Inquisición. Colección de instrumentos de tortura, historia de la Inquisición en Cartagena, arte colonial, arqueología precolombina. Arquitectura espectacular con balcones de madera.',
        image: 'https://live.staticflickr.com/1885/44157323422_05b57cf071_b.jpg',
        hours: 'Lun-Dom 9am-6pm',
        price: '$25.000 COP',
        duration: '1-2 horas',
        highlights: ['Instrumentos de tortura históricos', 'Arquitectura barroca', 'Arte colonial', 'Balcones icónicos'],
        tips: ['No apto para niños pequeños (instrumentos de tortura)', 'Toma el tour guiado incluido', 'Fotos permitidas sin flash', 'Combina con visita al Museo del Oro']
      },
      {
        name: 'Las Murallas de Cartagena',
        description: 'Sistema defensivo colonial de 11 kilómetros construido entre 1586-1796 para proteger la ciudad de piratas. Caminar sobre las murallas al atardecer es la experiencia más romántica de Cartagena. Baluartes, cañones históricos, vista al mar Caribe.',
        image: 'https://jetsemani.imgix.net/wp-content/uploads/2019/03/murallaas-de-cartagena.jpg?fit=crop&auto=format&q=50&w=undefined&h=undefined',
        hours: 'Acceso libre 24h',
        price: 'Gratis',
        duration: '1-2 horas caminata',
        highlights: ['Atardecer espectacular', 'Cañones históricos', 'Vista al mar Caribe', 'Café del Mar bar'],
        tips: ['Imperdible al atardecer', 'Lleva cámara para fotos', 'Visita Café del Mar en la muralla', 'Cuidado en la noche']
      },
      {
        name: 'Mompox (Santa Cruz de Mompox)',
        description: 'Pueblo colonial Patrimonio de la Humanidad a orillas del río Magdalena. Detenido en el tiempo desde el siglo XVIII. Arquitectura colonial perfecta, iglesias barrocas, tradición de filigrana en oro y plata. García Márquez se inspiró aquí. Viaje al pasado.',
        image: 'https://imagescdn.citix.com.co/citix/production/media/media/e1e7b2c633a24f7fcb99b74f8cd82830.jpg',
        hours: 'Acceso libre (4 horas desde Cartagena)',
        price: 'Tour desde $350.000 COP (incluye transporte)',
        duration: '2 días recomendado',
        highlights: ['Arquitectura colonial perfecta', 'Talleres de filigrana', 'Iglesia de Santa Bárbara', 'Río Magdalena'],
        tips: ['Mínimo 2 días para disfrutar', 'Compra joyería de filigrana auténtica', 'Visita Semana Santa (espectacular)', 'Hotel colonial recomendado']
      },
      {
        name: 'Bocagrande y Playas Urbanas',
        description: 'Zona moderna de Cartagena con rascacielos, hoteles, playas urbanas, restaurantes y centros comerciales. Contraste total con la ciudad colonial. Playa con oleaje, deportes acuáticos, vida nocturna moderna. Cartagena contemporánea frente al mar.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.FKE9xQ8rYWfn8Q8VQ1HaNwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre',
        price: 'Gratis (servicios de playa $20.000+)',
        duration: 'Medio día',
        highlights: ['Playas urbanas', 'Centros comerciales modernos', 'Restaurantes internacionales', 'Vida nocturna'],
        tips: ['Agua no tan cristalina como islas', 'Ideal para hospedaje económico', 'Buenos restaurantes de mariscos', 'Cuidado con vendedores insistentes']
      }
    ]
  },

  // San Andrés y Providencia
  'San Andrés y Providencia': {
    name: 'San Andrés y Providencia',
    region: 'San Andrés y Providencia',
    description: 'Islas con mar de siete colores.',
    price: 'Desde $890.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.8ru86TmiyQJ3Y8Bl4jmufgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://www.viajandoporelmundomundial.com/wp-content/uploads/2018/11/San-Andres-portada-1.jpg',
      'https://cdn.colombia.com/images/v2/turismo/sitios-turisticos/san-andres/hoteleria-en-san-andres-800.jpg',
      'https://cloudfront-us-east-1.images.arcpublishing.com/elespectador/UTQESZP4IRBHBGGOOXLO2G2EXU.jpg '
    ],
    highlights: ['San Andrés', 'Providencia', 'Johnny Cay', 'Acuario'],

    detailedInfo: {
      history: 'San Andrés, Providencia y Santa Catalina conforman el único archipiélago oceánico de Colombia, un paraíso caribeño a 700 kilómetros de la costa continental. El legendario "Mar de Siete Colores" no es un mito: las aguas que rodean estas islas despliegan una paleta cromática que va del turquesa profundo al verde esmeralda, pasando por todos los tonos de azul imaginables. La cultura raizal, única en Colombia, es el resultado de la fusión entre africanos, ingleses, españoles y piratas que hicieron de estas islas su hogar. El criollo sanandresano, inglés caribeño mezclado con español, se escucha en las calles junto al reggae y el calipso. San Andrés vibra con su zona libre de impuestos y playas como Johnny Cay, mientras que Providencia, más tranquila y auténtica, ofrece la tercera barrera de coral más grande del mundo en el Seaflower Biosphere Reserve. El Hoyo Soplador, West View, la Cueva de Morgan y los cayos vírgenes como Crab Cay completan la oferta de estas islas donde el tiempo transcurre al ritmo de las olas y cada atardecer es un espectáculo que pinta el cielo de naranja y púrpura sobre el mar infinito.',
      climate: 'Tropical marítimo, 27-30°C todo el año, brisa alisios constante, baja humedad',
      bestTime: 'Diciembre-abril (temporada seca); septiembre-noviembre (lluvia pero menos turistas)',
      population: '77,000 habitantes'
    },

    tourPlans: [
      {
        name: 'Paraíso del Mar de 7 Colores',
        duration: '5 días / 4 noches',
        price: '$1.450.000 COP',
        description: 'Explora San Andrés, Providencia y cayos con snorkeling y playas paradisíacas.',
        image: 'https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP4207595-h-o.jpg',
        includes: ['Vuelo + hotel', 'Desayunos', 'Tours a cayos', 'Snorkeling', 'Traslados'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a San Andrés',
            activities: [
              'Vuelo a San Andrés',
              'Check-in hotel frente al mar',
              'Bienvenida con coco loco',
              'Atardecer en West View',
              'Cena de mariscos'
            ]
          },
          {
            day: 2,
            title: 'Tour Acuario y Johnny Cay',
            activities: [
              'Lancha al Acuario',
              'Snorkeling con rayas',
              'Johnny Cay playa',
              'Almuerzo típico en la isla',
              'Regreso atardecer'
            ]
          },
          {
            day: 3,
            title: 'Vuelta a la Isla',
            activities: [
              'Hoyo Soplador',
              'Cueva de Morgan',
              'La Piscinita',
              'Rocky Cay',
              'Compras en centro'
            ]
          },
          {
            day: 4,
            title: 'Providencia',
            activities: [
              'Vuelo a Providencia',
              'Crab Cay snorkeling',
              'Playas vírgenes',
              'Pico del Águila',
              'Regreso a San Andrés'
            ]
          },
          {
            day: 5,
            title: 'Relax y Despedida',
            activities: [
              'Mañana libre en playa',
              'Masaje caribeño',
              'Almuerzo',
              'Vuelo de regreso'
            ]
          }
        ]
      },
      {
        name: 'Buceo en el Caribe',
        duration: '4 días / 3 noches',
        price: '$1.650.000 COP',
        description: 'Plan especializado para buceadores con certificación PADI.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.3CBpM6v-ClBxcvajLZkH8AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel buceo', 'Alimentación', '6 inmersiones', 'Equipo', 'Certificado'],
        itinerary: [
          {
            day: 1,
            title: 'Introducción',
            activities: [
              'Llegada',
              'Charla técnica',
              'Revisión de equipo',
              'Inmersión de prueba',
              'Cena grupal'
            ]
          },
          {
            day: 2,
            title: 'Barcos Hundidos',
            activities: [
              '2 inmersiones en pecios',
              'Almuerzo a bordo',
              'Nitrox disponible',
              'Video submarino'
            ]
          },
          {
            day: 3,
            title: 'Arrecifes',
            activities: [
              'Buceo en arrecifes',
              'Inmersión nocturna',
              'Vida marina diversa'
            ]
          },
          {
            day: 4,
            title: 'Última Inmersión',
            activities: [
              'Buceo matutino',
              'Certificado',
              'Tarde libre',
              'Vuelo retorno'
            ]
          }
        ]
      },
      {
        name: 'Luna de Miel en el Caribe',
        duration: '3 días / 2 noches',
        price: '$1.850.000 COP',
        description: 'Plan romántico en San Andrés con cenas privadas y experiencias VIP.',
        image: 'https://blog-paris-novios.aws.paris.cl/wp-content/uploads/2019/12/foto-4-2.jpg',
        includes: ['Hotel 5 estrellas', 'Cenas privadas', 'Spa en pareja', 'Yate privado', 'Champagne'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Romántica',
            activities: [
              'Recepción VIP',
              'Check-in con champagne',
              'Masaje en pareja',
              'Cena privada en la playa',
              'Paseo nocturno',
            ]
          },
          {
            day: 2,
            title: 'Día en Yate',
            activities: [
              'Yate privado todo el día',
              'Snorkeling en cayos',
              'Almuerzo a bordo',
              'Atardecer en el mar',
              'Cena gourmet',
            ]
          },
          {
            day: 3,
            title: 'Último Día',
            activities: [
              'Desayuno en cama',
              'Sesión de fotos profesional',
              'Compras libres de impuestos',
              'Traslado al aeropuerto',
            ]
          },
        ],
      },
      {
        name: 'Providencia Auténtica',
        duration: '3 días / 2 noches',
        price: '$1.100.000 COP',
        description: 'Descubre Providencia, la isla menos turística con playas vírgenes y cultura raizal auténtica.',
        image: 'https://aventurecolombia.com/wp-content/uploads/2021/05/Geographie-region-insulaire-Providencia-San-Andres%C2%A9MathieuPerrotBorhinger-USO-LIBRE-22-1.jpg',
        includes: ['Vuelo + hotel', 'Alimentación', 'Tours', 'Bicicleta', 'Snorkeling'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Providencia',
            activities: [
              'Vuelo desde San Andrés',
              'Hotel en Agua Mansa',
              'Bicicleta para recorrer la isla',
              'Bahía Manzanillo',
              'Atardecer en Crab Cay',
            ]
          },
          {
            day: 2,
            title: 'Snorkeling y Naturaleza',
            activities: [
              'Crab Cay snorkeling',
              'Barrera de coral tercera más grande del mundo',
              'Pico del Águila (mirador)',
              'Santa Catalina tour',
              'Cena comida raizal',
            ]
          },
          {
            day: 3,
            title: 'Cultura Raizal',
            activities: [
              'Visita a Old Providence McBean Lagoon',
              'Interacción con comunidad raizal',
              'Compras artesanías',
              'Vuelo retorno a San Andrés',
            ]
          },
        ],
      },
      {
        name: 'Aventura Acuática',
        duration: '1 día',
        price: '$250.000 COP',
        description: 'Día lleno de adrenalina con deportes acuáticos y actividades extremas.',
        image: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/0f/75/83/e7.jpg',
        includes: ['Jetski', 'Parasailing', 'Kayak', 'Snorkeling', 'Almuerzo', 'Equipo'],
        itinerary: [
          {
            day: 1,
            title: 'Deportes Acuáticos',
            activities: [
              'Jetski 30 minutos',
              'Parasailing vista panorámica',
              'Kayak a Johnny Cay',
              'Snorkeling',
              'Almuerzo en cayoplaya',
              'Regreso',
            ]
          },
        ],
      },
      {
        name: 'Cultura Raizal y Reggae',
        duration: '2 días / 1 noche',
        price: '$650.000 COP',
        description: 'Sumérgete en la cultura raizal auténtica con música reggae, comida típica y tradiciones.',
        image: 'https://www.dondeir.com/wp-content/uploads/2019/09/reggae-cultura-musica.jpg',
        includes: ['Hotel local', 'Desayunos', 'Clase de criollo', 'Cena raizal', 'Tour cultural'],
        itinerary: [
          {
            day: 1,
            title: 'Inmersión Cultural',
            activities: [
              'Check-in hotel raizal',
              'Clase de idioma criollo',
              'Visita a Primera Iglesia Bautista',
              'Tour por La Loma',
              'Cena rondón con familia raizal',
              'Concierto de reggae en vivo',
            ]
          },
          {
            day: 2,
            title: 'Tradiciones',
            activities: [
              'Taller de cocina raizal',
              'Casa Museo Isleña',
              'Compras de artesanías locales',
              'Almuerzo típico',
              'Despedida',
            ]
          },
        ],
      },
    ],

    restaurants: [
      {
        name: 'Gourmet Shop Assho',
        type: 'Mariscos y comida raizal',
        priceRange: 'Desde $35.000 hasta $200.000 COP',
        description: 'Restaurante con vista al mar especializado en langosta y rondón.',
        image: 'https://images.mnstatic.com/64/61/6461d615855b8d46957745571609d830.jpg?quality=75&format=pjpg&fit=crop&width=980&height=880&aspect_ratio=980:880',
        specialties: ['Langosta', 'Rondón', 'Caracol guisado'],
        rating: 4.7
      },
      {
        name: 'Restaurante La Regatta',
        type: 'Internacional y caribeño',
        priceRange: 'Desde $35.000 hasta $200.000 COP',
        description: 'Restaurante elegante frente al mar con cocina de autor.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.o9uHlI0uRKsF8T8hlS_pPwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Pescado al coco', 'Ceviche', 'Mariscos gratinados'],
        rating: 4.8
      },
      {
        name: 'Miss Celia',
        type: 'Comida raizal tradicional',
        priceRange: 'Desde $35.000 hasta $200.000 COP',
        description: 'Auténtica comida isleña preparada por la señora Celia.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/dc/15/07/area-externa.jpg?w=1200&h=900&s=1',
        specialties: ['Rondón', 'Cangrejo negro', 'Fish & chips'],
        rating: 4.6
      }
    ],

    gastronomy: {
      description: 'La gastronomía isleña combina ingredientes del mar con leche de coco, especias caribeñas y tradición raizal.',
      typicalDishes: [
        {
          name: 'Rondón',
          description: 'Sopa espesa de pescado, caracol, yuca, ñame y dumpling en leche de coco.',
          image: 'https://th.bing.com/th/id/R.9a29eeebdb6a9e14ccef7f6d5e744d75?rik=l4ONtGooyk4jyQ&pid=ImgRaw&r=0',
          price: '$35.000 - $55.000 COP'
        },
        {
          name: 'Cangrejo Negro',
          description: 'Cangrejo de tierra cocinado en leche de coco con especias.',
          image: 'https://hotelislabonita.co/wp-content/uploads/2024/10/sopa-de-cangrejo-1.jpg',
          price: '$40.000 - $60.000 COP'
        },
        {
          name: 'Caracol Guisado',
          description: 'Caracol de mar en salsa criolla con leche de coco.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.Qc5h8A-S9XO7cebsT3xyCwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$30.000 - $45.000 COP'
        },
        {
          name: 'Fish & Chips Isleño',
          description: 'Pescado frito con patacones y salsa tartara de coco.',
          image: 'https://rutacolombiana.com/wp-content/uploads/2023/06/pescado-frito-con-patacon.jpg',
          price: '$25.000 - $38.000 COP'
        },
        {
          name: 'Arroz de Coco con Frijoles',
          description: 'Arroz dulce con coco acompañado de frijoles rojos.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.bZZ837qeBW18Vg_IwOzfsgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$12.000 - $20.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Coco Loco',
          description: 'Cóctel en coco natural con ron, crema de coco y frutas tropicales.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.coQzpdnSYQXlP0LSWpLNTwHaHz?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$18.000 - $30.000 COP'
        },
        {
          name: 'Limonada de Coco Raizal',
          description: 'Limonada cremosa con leche de coco, especialidad isleña.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.luIOHDWpYS6tUjHraXgNcwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Ron Caribeño',
          description: 'Ron local o importado del Caribe, servido en cócteles o solo.',
          image: 'https://gentleman.elperiodico.com/wp-content/uploads/2024/07/ANGOSTURA_RUM_MASTER_VISUAL_RT.jpg',
          price: '$15.000 - $45.000 COP'
        },
        {
          name: 'Cerveza Atlántico',
          description: 'Cerveza producida en San Andrés, refrescante y ligera.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.-Z6ggT5Shg02-foXVq8gngHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
      ],
      desserts: [
        {
          name: 'Cocadas Isleñas',
          description: 'Dulce de coco rallado con panela, preparado por las palenqueras.',
          image: 'https://ombligoparao.cl/wp-content/uploads/2023/03/Receta-de-Cocadas.jpg',
          price: '$3.000 - $6.000 COP c/u'
        },
        {
          name: 'Pan de Coco',
          description: 'Pan dulce con coco rallado, esponjoso y aromático.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.b-VoI-cJbBtif1T8AmOxzgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Bun (Pan Dulce Raizal)',
          description: 'Pan dulce tradicional raizal con especias y frutas.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.1cEwyDNYUbr-BnMFFQdKqQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Torta de Plátano',
          description: 'Bizcocho húmedo de plátano maduro con especias.',
          image: 'https://enrilemoine.com/wp-content/uploads/2023/05/torta-de-platano-16-by-enrilemoine.jpg',
          price: '$8.000 - $15.000 COP'
        },
      ],
    },

    hotels: [
      {
        name: 'Hotel Casablanca',
        category: '5 estrellas',
        location: 'San Andrés Centro',
        price: '$650.000 COP/noche',
        promo: 'Todo incluido con 20% descuento',
        description: 'Hotel frente al mar con vista al mar de 7 colores.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.3tKmX3Img7qhfw0_rJR33AHaD2?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Playa privada', 'Piscina infinity', '3 Restaurantes', 'Spa', 'Centro de buceo'],
        rating: 4.7
      },
      {
        name: 'Decameron Aquarium',
        category: '4 estrellas todo incluido',
        location: 'San Andrés',
        price: '$580.000 COP/noche',
        promo: 'All inclusive con tours gratis',
        description: 'Resort todo incluido con múltiples actividades acuáticas.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/24/88/76/decameron-aquarium.jpg?w=900&h=-1&s=1',
        amenities: ['Todo incluido', '4 Restaurantes', 'Bares', 'Deportes acuáticos', 'Shows'],
        rating: 4.5
      },
      {
        name: 'Deep Blue Hotel',
        category: 'Boutique buceo',
        location: 'Providencia',
        price: '$480.000 COP/noche',
        promo: '3 inmersiones gratis',
        description: 'Hotel especializado para buceadores en Providencia.',
        image: 'https://blue-tone-san-andres.sanandreshotelspage.com/data/Images/OriginalPhoto/5232/523232/523232166/image-san-andres-san-andres-and-providencia-islands-blue-tone-hotel-6.JPEG',
        amenities: ['Centro buceo PADI', 'Restaurante', 'Bar', 'Kayaks', 'WiFi'],
        rating: 4.8
      },
      {
        name: 'Hotel Portobelo',
        category: '3 estrellas',
        location: 'San Andrés Playa',
        price: '$380.000 COP/noche',
        promo: 'Desayuno buffet incluido',
        description: 'Hotel frente al mar con acceso directo a la playa.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.uECELJZ95GC8Fz7Tlw2zywHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Playa privada', 'Piscina', 'Restaurante', 'Bar', 'WiFi'],
        rating: 4.4
      },
      {
        name: 'Sunrise Beach Hotel',
        category: '4 estrellas',
        location: 'Rocky Cay',
        price: '$520.000 COP/noche',
        promo: '2x1 masajes + cena romántica',
        description: 'Hotel boutique con vista privilegiada del mar de 7 colores.',
        image: 'https://th.bing.com/th/id/R.d505a50b6ddde2c50e3112fc93b6026b?rik=pEvVR2Zh3OqHzQ&pid=ImgRaw&r=0',
        amenities: ['Vista al mar', 'Spa', 'Restaurante gourmet', 'Snorkeling', 'Kayaks'],
        rating: 4.7
      },
      {
        name: 'Posada Nativa El Paraíso',
        category: 'Posada nativa',
        location: 'Providencia',
        price: '$220.000 COP/noche',
        promo: 'Experiencia raizal auténtica',
        description: 'Hospedaje familiar en casa raizal tradicional.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.TtpVHCoEyAFviWy-8QX4EQHaFi?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Comida raizal', 'Familia anfitriona', 'Playa cercana', 'Bicicletas', 'WiFi'],
        rating: 4.9
      },
    ],

    touristSites: [
      {
        name: 'Johnny Cay',
        description: 'Cayo icónico de postal caribeña con playa de arena blanca perfecta, palmeras, aguas turquesas cristalinas y ambiente reggae. Zona de descanso con hamacas, música en vivo, venta de comida típica (rondón, pescado frito, coco loco). El lugar más fotografiado de San Andrés. Perfecto para día completo de playa.',
        image: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/0f/75/83/e7.jpg',
        hours: 'Tours diarios 9am-4pm',
        price: '$35.000 COP transporte',
        duration: 'Medio día',
        highlights: ['Playa de arena blanca', 'Aguas cristalinas', 'Música reggae', 'Comida típica'],
        tips: ['Ve temprano para mejor lugar', 'Lleva efectivo', 'Snorkeling disponible', 'Regresa antes de las 4pm']
      },
      {
        name: 'El Acuario - Piscina Natural',
        description: 'Banco de arena en medio del mar con agua de menos de 1 metro de profundidad, creando una piscina natural gigante color turquesa. Snorkeling con rayas, peces tropicales y estrellas de mar. Agua cristalina ideal para fotos espectaculares. Combinado con Johnny Cay en tours.',
        image: 'https://i.pinimg.com/originals/20/9a/fc/209afc26b5e726c7f71dcc7e23334652.jpg',
        hours: 'Tours diarios 9am-5pm',
        price: 'Tour desde $50.000 - $80.000 COP',
        duration: '4-5 horas (con Johnny Cay)',
        highlights: ['Banco de arena en mar', 'Rayas amigables', 'Agua turquesa poco profunda', 'Fotos espectaculares'],
        tips: ['Lleva cámara acuática', 'No alimentes rayas', 'Usa bloqueador biodegradable', 'Combina con Johnny Cay']
      },
      {
        name: 'Hoyo Soplador',
        description: 'Fenómeno natural único: géiser marino que expulsa chorros de agua de mar hasta 20 metros de altura cuando las olas chocan contra las rocas volcánicas porosas. Espectáculo impresionante que depende del oleaje y marea. Mirador con vista al mar Caribe. Vendedores de artesanías y cocos.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.3QICeEeKMpFO4h3Q7J0kIQHaEj?w=1024&h=630&rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre 24h, mejor con oleaje',
        price: 'Gratis',
        duration: '30-45 minutos',
        highlights: ['Géiser hasta 20m altura', 'Fenómeno natural único', 'Vista al Caribe', 'Artesanías locales'],
        tips: ['Mejor con marea alta y oleaje', 'No te acerques mucho', 'Cuidado con vendedores', 'Parte del tour de isla']
      },
      {
        name: 'West View',
        description: 'Plataforma de madera sobre el mar con trampolines para saltar al agua cristalina. Snorkeling espectacular con peces de colores, corales y formaciones rocosas. Bar en el muelle, música reggae, ambiente relajado. Ideal para aventureros y amantes del snorkeling. Uno de los mejores spots de la isla.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.q_uy4DwQIr2sQ6Wbl9KNCAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 9am-6pm',
        price: '$8.000 - $15.000 COP entrada',
        duration: '2-3 horas',
        highlights: ['Trampolín al mar', 'Snorkeling con peces', 'Bar en muelle', 'Ambiente reggae'],
        tips: ['Lleva equipo snorkel (o renta)', 'Salta desde trampolín', 'Almuerza en el bar', 'Atardecer espectacular']
      },
      {
        name: 'Crab Cay - Providencia',
        description: 'Cayo virgen en Providencia con la playa más hermosa del archipiélago. Arena blanca fina, aguas turquesas poco profundas, palmeras. El mejor snorkeling de Colombia en la tercera barrera de coral más grande del mundo. Biodiversidad marina extraordinaria. Paz absoluta, pocas personas.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.9pm0nCB9xnGDDJh4VEMvjAHaEy?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Tours diarios desde Providencia',
        price: 'Tour $80.000 - $120.000 COP',
        duration: 'Medio día',
        highlights: ['Barrera de coral', 'Playa virgen', 'Snorkeling de clase mundial', 'Providencia auténtica'],
        tips: ['Necesitas estar en Providencia', 'Lleva snorkel propio', 'Pocas personas, disfruta', 'Respeta el coral']
      },
      {
        name: 'La Piscinita',
        description: 'Piscina natural formada entre rocas volcánicas con agua cristalina color turquesa intenso. Peces tropicales de colores nadan a tu alrededor. Perfecto para snorkeling familiar, agua tranquila y poco profunda. Escaleras para entrar. Uno de los lugares más bonitos de la isla para fotos.',
        image: 'https://sanandres-colombia.com/wp-content/uploads/2022/03/la-piscinita-san-andres-colombia.jpg',
        hours: 'Todos los días 9am-5pm',
        price: '$10.000 COP entrada',
        duration: '1-2 horas',
        highlights: ['Agua turquesa perfecta', 'Peces tropicales', 'Snorkeling tranquilo', 'Ideal familias'],
        tips: ['Mejor en la mañana', 'Lleva snorkel', 'Fotos increíbles', 'Parte tour de isla']
      },
      {
        name: 'Cueva de Morgan',
        description: 'Cueva natural relacionada con leyendas del pirata Henry Morgan y supuestos tesoros escondidos. Formación rocosa espectacular con museo pequeño, acuario natural, pasajes subterráneos. Vista al mar desde el mirador superior. Historia de piratería y corsarios. Ambiente místico y aventurero.',
        image: 'https://th.bing.com/th/id/R.401f3cf0224bef5f9e9dbd2b6cc118ce?rik=fWB1AAKJtLxf%2fg&pid=ImgRaw&r=0',
        hours: 'Todos los días 9am-5pm',
        price: '$10.000 COP entrada',
        duration: '1 hora',
        highlights: ['Leyenda pirata Morgan', 'Cueva natural', 'Museo pequeño', 'Vista panorámica'],
        tips: ['Interesante para historia', 'No hay tesoro real', 'Combina con tour isla', 'Buenas fotos']
      },
      {
        name: 'Rocky Cay',
        description: 'Islote rocoso pequeño conectado por pasarela de madera desde la playa. Ideal para snorkeling, aguas cristalinas, peces de colores, corales. Bar restaurante con vista al mar, música reggae. Ambiente relajado, atardeceres espectaculares. Acceso fácil caminando por el muelle.',
        image: 'https://th.bing.com/th/id/R.5a6d55c3c24f2358c6275488a7c03d9f?rik=BhtrfaptZ9iz%2bQ&pid=ImgRaw&r=0',
        hours: 'Todos los días 10am-6pm',
        price: '$5.000 COP acceso',
        duration: '2-3 horas',
        highlights: ['Pasarela de madera', 'Snorkeling desde isla', 'Bar con música', 'Atardecer perfecto'],
        tips: ['Acceso a pie desde playa', 'Alquila snorkel', 'Atardecer imperdible', 'Cerveza con vista']
      },
      {
        name: 'Providencia - Isla Auténtica',
        description: 'Isla hermana de San Andrés, más pequeña, auténtica y tranquila. Cultura raizal pura, menos turística. Playas vírgenes (Manzanillo, Southwest), tercera barrera de coral más grande del mundo, Pico del Águila (mirador 360°), Santa Catalina (puente de los enamorados). El verdadero paraíso caribeño sin multitudes.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.r_IV2aTNtDdFdkVI4K_fAAHaE3?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Vuelo diario desde San Andrés',
        price: 'Vuelo $180.000 - $300.000 COP ida/vuelta',
        duration: '2-3 días recomendado',
        highlights: ['Menos turística', 'Cultura raizal auténtica', 'Barrera de coral', 'Pico del Águila'],
        tips: ['Mínimo 2 días', 'Reserva vuelo con anticipación', 'Renta bicicleta o carrito golf', 'Experiencia más auténtica']
      },
      {
        name: 'Centro Comercial y Zona Libre',
        description: 'San Andrés es puerto libre de impuestos. Tiendas con electrónicos, perfumes, licores, ropa y artículos importados sin IVA. Ahorro significativo en compras. Centro comercial New Point, tiendas en la avenida principal. Ideal para compras de tecnología, perfumes y souvenirs. Compara precios antes de comprar.',
        image: 'https://cdn.buenavibra.es/wp-content/uploads/2019/11/18122010/centro.jpg',
        hours: 'Lun-Sáb 9am-7pm, Dom 10am-3pm',
        price: 'Gratis entrada (compras variables)',
        duration: '2-3 horas',
        highlights: ['Puerto libre impuestos', 'Electrónicos baratos', 'Perfumes importados', 'Licores sin IVA'],
        tips: ['Compara precios online antes', 'Lleva límite de compra', 'Guarda facturas para aduana', 'Negocia en tiendas pequeñas']
      }
    ]
  },

  // Valle del Cauca
  'Valle del Cauca': {
    name: 'Valle del Cauca',
    region: 'Valle del Cauca',
    description: 'Cali capital de la salsa.',
    price: 'Desde $350.000 COP',
    image: 'https://occidente.co/wp-content/uploads/2023/03/ruta-religiosa.jpg',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6A0sJ0aP4xv3fyorW3mGb2_ucXh89UdTtvw&s',
      'https://viajaporcolombia.com/images/medium/buga-valle.jpg',
      'https://visitvalle.travel/wp-content/uploads/2025/02/CALIMA-VALLE-DEL-CAUCA.webp '
    ],
    highlights: ['Cali', 'Salsa', 'Farallones', 'Buga'],

    detailedInfo: {
      history: 'Valle del Cauca es donde la salsa tiene corazón, donde el Pacífico se encuentra con los Andes, y donde la alegría es un estilo de vida. Cali, su capital, es la indiscutible Capital Mundial de la Salsa: aquí el ritmo corre por las venas de sus habitantes, las salsotecas abren sus puertas cada noche, y los mejores bailarines del mundo se forman en sus academias. Pero el Valle es mucho más que salsa: es la riqueza de la caña de azúcar que verdece el valle, es Buga con su Basílica del Señor de los Milagros que atrae peregrinos de toda Colombia, es Buenaventura, el puerto del Pacífico donde la cultura afrocolombiana florece con su marimba y currulao. Los Farallones de Cali, parte del Parque Nacional Natural, ofrecen biodiversidad única a solo minutos de la ciudad. La gastronomía valluna, con su sancocho de gallina, aborrajados, cholados y champús, refleja la mezcla de culturas que convergen en este territorio. Desde las playas del Pacífico hasta los miradores de Cristo Rey, desde las rumba en Juanchito hasta la paz de los pueblos del Valle, este departamento invita a vivir intensamente, bailar sin parar y dejarse contagiar por su energía inigualable.',
      climate: 'Tropical, 23-30°C en el valle, más fresco en montañas (Farallones)',
      bestTime: 'Diciembre-enero (Feria de Cali), julio-agosto; todo el año para salsa',
      population: '4.6 millones de habitantes'
    },

    tourPlans: [
      {
        name: 'Cali Salsera',
        duration: '3 días / 2 noches',
        price: '$420.000 COP',
        description: 'Vive la experiencia de la salsa en Cali: clases, shows y rumba en las mejores salsotecas.',
        image: 'https://www.kuodatravel.com/wp-content/uploads/2022/03/5-Reasons-to-visit-Cali-Colombia-The-City-of-Salsa.jpg',
        includes: ['Hotel', 'Desayunos', 'Clases de salsa', 'Shows', 'Entradas a salsotecas'],
        itinerary: [
          {
            day: 1,
            title: 'Bienvenida Salsera',
            activities: [
              'Llegada y check-in',
              'Tour por barrio San Antonio',
              'Clase de salsa grupal',
              'Cena típica',
              'Rumba en Zaperoco'
            ]
          },
          {
            day: 2,
            title: 'Inmersión Cultural',
            activities: [
              'Visita Cristo Rey',
              'Almuerzo cholao y champús',
              'Clase de salsa avanzada',
              'Show profesional',
              'Noche en Tin Tin Deo'
            ]
          },
          {
            day: 3,
            title: 'Última Rumba',
            activities: [
              'Mercado Alameda',
              'Taller de percusión',
              'Almuerzo en La Galería',
              'Despedida'
            ]
          }
        ]
      },
      {
        name: 'Naturaleza Pacífica',
        duration: '4 días / 3 noches',
        price: '$750.000 COP',
        description: 'Desde Cali hasta las playas del Pacífico: avistamiento de ballenas y cultura afrocolombiana.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.9kKslPoUm443OpSZ7Y8AFgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte 4x4', 'Hotel playa', 'Alimentación', 'Avistamiento ballenas', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Rumbo al Pacífico',
            activities: [
              'Salida de Cali 5am',
              'Viaje por montañas',
              'Llegada a Buenaventura',
              'Lancha a Juanchaco',
              'Instalación y playa'
            ]
          },
          {
            day: 2,
            title: 'Avistamiento de Ballenas',
            activities: [
              'Tour ballenas jorobadas',
              'Snorkeling',
              'Almuerzo en playa',
              'Charla conservación',
              'Sunset en el mar'
            ]
          },
          {
            day: 3,
            title: 'Cultura Afro',
            activities: [
              'Visita comunidad afrocolombiana',
              'Aprendizaje marimba',
              'Gastronomía del Pacífico',
              'Playa libre'
            ]
          },
          {
            day: 4,
            title: 'Regreso',
            activities: [
              'Última mañana en playa',
              'Lancha a Buenaventura',
              'Regreso a Cali',
              'Llegada noche'
            ]
          }
        ]
      },
      {
        name: 'Buga Religiosa',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Visita la Basílica del Señor de los Milagros, centro de peregrinación de Colombia.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.T_qsLqKsNZSqZwAwZbz4mQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte', 'Guía religioso', 'Entrada basílica', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Peregrinación Buga',
            activities: [
              'Salida Cali',
              'Buga - Guadalajara de Buga',
              'Basílica del Señor de los Milagros',
              'Historia del Cristo milagroso',
              'Misa (opcional)',
              'Centro histórico Buga',
              'Almuerzo típico',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Farallones de Cali Trekking',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Caminata ecológica al Parque Nacional Natural Farallones de Cali, biodiversidad andina.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.ls-NafdXVlf02_nzTNO1cgHaDX?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte', 'Guía naturalista', 'Almuerzo', 'Equipo', 'Entrada parque'],
        itinerary: [
          {
            day: 1,
            title: 'Montaña Caleña',
            activities: [
              'Salida temprano de Cali',
              'Ascenso Farallones',
              'Bosque de niebla',
              'Avistamiento aves endémicas',
              'Cascadas',
              'Almuerzo campestre',
              'Descenso',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Feria de Cali Completa',
        duration: '4 días / 3 noches',
        price: '$850.000 COP',
        description: 'Vive la Feria de Cali, el evento más importante del año: cabalgata, orquestas y rumba.',
        image: 'https://www.elpais.com.co/resizer/v2/PTUZEV34JBB6PLRRBZ4KYZVZLE.jpg?auth=df5f97f464f042361acfc09dc65ee2c1f22aaa5f1855735ca0bf663df820b001&smart=true&quality=75&width=1280&fitfill=false',
        includes: ['Hotel', 'Desayunos', 'Entradas eventos', 'Palcos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Cabalgata',
            activities: [
              'Llegada Cali (25 dic)',
              'Cabalgata Feria',
              'Miles de jinetes desfilando',
              'Apertura oficial',
              'Rumba inaugural'
            ]
          },
          {
            day: 2,
            title: 'Superconcierti',
            activities: [
              'Día libre',
              'Superconcier to (orquestas salsa)',
              'Noche de baile hasta el amanecer'
            ]
          },
          {
            day: 3,
            title: 'Salsódromos',
            activities: [
              'Desfiles de salsa',
              'Escuelas de baile compitiendo',
              'Gastronomía feria',
              'Noche salsotecas'
            ]
          },
          {
            day: 4,
            title: 'Cierre Feria',
            activities: [
              'Últimos eventos',
              'Masato y lechona',
              'Despedida',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'San Cipriano Reserva Natural',
        duration: '1 día',
        price: '$240.000 COP',
        description: 'Visita la Reserva Natural San Cipriano en "brujita" (carrito motorizado sobre rieles).',
        image: 'https://conocecolombia.com/wp-content/uploads/2019/10/buenaventura-reserva-natural-san-cipriano-turismo-colombia-aventura-3.jpg',
        includes: ['Transporte', 'Brujita', 'Guía', 'Almuerzo', 'Tubing'],
        itinerary: [
          {
            day: 1,
            title: 'Aventura San Cipriano',
            activities: [
              'Salida Cali temprano',
              'Viaje en "brujita" sobre rieles',
              'Río San Cipriano cristalino',
              'Tubing en el río (1 hora)',
              'Charco El Pilar (piscina natural)',
              'Almuerzo tradicional',
              'Caminata ecológica',
              'Regreso en brujita',
              'Cali noche'
            ]
          }
        ]
      }
    ],

    restaurants: [
      {
        name: 'Ringlete',
        type: 'Comida vallecaucana',
        priceRange: 'Desde $25.000 hasta $70.000 COP',
        description: 'Restaurante tradicional especializado en sancocho de gallina y aborrajados.',
        image: 'https://www.calisalsaexperience.com/wp-content/uploads/2024/08/ringlete-restaurante.jpg',
        specialties: ['Sancocho de gallina', 'Aborrajado', 'Chuleta valluna'],
        rating: 4.6
      },
      {
        name: 'Platillos Voladores',
        type: 'Fusión contemporánea',
        priceRange: 'Desde $30.000 hasta $80.000 COP',
        description: 'Cocina de autor con ingredientes del Valle y Pacífico.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7f/f9/07/en-cada-rincon-de-izumi.jpg?w=1200&h=900&s=1',
        specialties: ['Menú degustación', 'Pescado del Pacífico', 'Postres creativos'],
        rating: 4.8
      },
      {
        name: 'La Comitiva',
        type: 'Restaurante bar',
        priceRange: 'Desde $4.000 hasta $50.000 COP',
        description: 'Ambiente salsero con comida típica y música en vivo.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.xtNXfVbN2Sy67gBsTL5rjgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Picadas', 'Cholado', 'Empanadas vallunas'],
        rating: 4.5
      }
    ],

    gastronomy: {
      description: 'La gastronomía valluna mezcla sabores del Valle, montaña y Pacífico con influencia afrocolombiana.',
      typicalDishes: [
        {
          name: 'Sancocho de Gallina',
          description: 'Sopa espesa con gallina criolla, plátano, yuca, mazorca y papa.',
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/sancocho-de-gallina-1594.gif',
          price: '$20.000 - $32.000 COP'
        },
        {
          name: 'Aborrajado',
          description: 'Plátano maduro relleno de queso, envuelto en masa y frito.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2023/03/aborrajados.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Cholado',
          description: 'Bebida-postre con hielo raspado, frutas picadas, leche condensada y jarabe.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2023/01/colombian-cholado-dessert.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Pandebono',
          description: 'Pan de queso con almidón de yuca, horneado y esponjoso.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/05/pandebono-1638.gif',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Empanadas Vallunas',
          description: 'Empanadas de masa de maíz rellenas de papa y carne, servidas con ají.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.mTipZ-FqRhqi6c5c_hikewHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Chuleta Valluna',
          description: 'Chuleta de cerdo apanada con arroz, ensalada y plátano maduro.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.f6s-EO3ywVllpyPgTRi1QQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$22.000 - $35.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Champús',
          description: 'Bebida espesa y dulce de maíz fermentado con lulo, piña, canela y clavo. Tradicional del Valle, se sirve fría.',
          image: 'https://img-global.cpcdn.com/recipes/daaed31bce7297e4/680x482cq70/champus-cali-el-champus-de-tomasa-foto-principal.jpg',
          price: '$3.500 - $7.000 COP'
        },
        {
          name: 'Lulada',
          description: 'Bebida refrescante de lulo machacado con hielo picado, limón y azúcar. Emblema de Cali, perfecta para el clima cálido.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.b9UFcq9CAcnqXVXezbBOHgHaE5?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Jugo de borojó',
          description: 'Jugo de la fruta del Pacífico, conocida por sus propiedades energizantes y afrodisíacas. Sabor fuerte y único.',
          image: 'https://recetacomidaecuatoriana.com/wp-content/uploads/2025/01/receta-jugo-de-borojo-refrescante-y-nutritivo-en-casa.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Aguapanela con limón',
          description: 'Bebida de panela disuelta en agua con limón, se sirve fría. Refrescante e hidratante para el calor valluno.',
          image: 'https://www.mycolombianrecipes.com/wp-content/uploads/2014/03/Aguapanela-con-limon.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Cholao valluno',
          description: 'Raspado de hielo con frutas picadas, salpicón, leche condensada y jarabe. Postre-bebida icónico de Cali.',
          image: 'https://th.bing.com/th/id/R.9f6e0efadc1fc73153b532baad300c47?rik=gaMU930Ok%2bp7qw&pid=ImgRaw&r=0',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Jugo de chontaduro',
          description: 'Jugo de la fruta del Pacífico, con sal y miel. Nutritivo y energético, color naranja intenso.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.wHANhCgK0uj2CnEL4WoP2AHaE5?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Manjar blanco',
          description: 'Dulce cremoso de leche, azúcar y vainilla. Especialidad del Valle, textura suave y sabor delicado.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/04/Manjar-blanco-receta-colombiana.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Desamargado',
          description: 'Postre de naranjas desamargadas en almíbar con panela. Proceso largo que elimina lo amargo, resultado dulce y exquisito.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.b6Xs3ZqnqceqlayKEdL7lwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Melcochas',
          description: 'Dulce artesanal de panela estirada y aireada hasta tomar color dorado. Textura chiclosa, sabor a caramelo.',
          image: 'https://th.bing.com/th/id/R.3537642e5150c74803365acd7607f4e9?rik=u4AfFWMf0EqATQ&pid=ImgRaw&r=0',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Dulce de guayaba',
          description: 'Bocadillo de guayaba con queso fresco. Combinación valluna del dulce de fruta con queso blanco.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.qefx3-HUgb2hTHSO49ckiQHaE6?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Aborrajados de plátano maduro',
          description: 'Plátano maduro relleno de queso, envuelto en masa y frito. Se sirve como postre con azúcar o arequipe.',
          image: 'https://encolombia.com/wp-content/uploads/2021/03/Aborrajados-de-Platano-696x391.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Cholao de frutas',
          description: 'Hielo raspado con frutas tropicales, leche condensada, jarabe y queso. Mezcla de postre y bebida refrescante.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.erH-gAQ_08rgYQQtUmzuYwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $12.000 COP'
        }
      ]
    },

    hotels: [
      {
        name: 'Hotel Spiwak Cali',
        category: '5 estrellas',
        location: 'Granada, Cali',
        price: '$320.000 COP/noche',
        promo: 'Clase de salsa gratis + desayuno',
        description: 'Hotel moderno en la zona de rumba con clases de salsa incluidas.',
        image: 'https://content.r9cdn.net/rimg/himg/72/17/18/expediav2-370623-f57daa-592820.jpg?width=1200&height=630&crop=true',
        amenities: ['Piscina rooftop', 'Spa', 'Restaurante', 'Bar', 'Clases salsa'],
        rating: 4.6
      },
      {
        name: 'NH Collection Cali',
        category: '4 estrellas',
        location: 'Centro Cali',
        price: '$280.000 COP/noche',
        promo: '20% descuento + upgrade',
        description: 'Hotel céntrico ideal para explorar la ciudad.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.5-53dsokoer9C7Ux9j_6agHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['WiFi', 'Gimnasio', 'Restaurante', 'Bar', 'Business center'],
        rating: 4.5
      },
      {
        name: 'Hotel Boutique San Antonio',
        category: 'Boutique 3 estrellas',
        location: 'Barrio San Antonio',
        price: '$180.000 COP/noche',
        promo: 'Tour gastronómico incluido',
        description: 'Hotel acogedor en el barrio bohemio de Cali.',
        image: 'https://en.hotelboutiquesanantonio.com/cache/d6/bc/d6bc6648b5dcb09b700c04d5ddee6e2f.jpg',
        amenities: ['Terraza vista', 'Desayuno', 'WiFi', 'Tours', 'Bar'],
        rating: 4.7
      },
      {
        name: 'Hotel Dann Carlton Cali',
        category: '5 estrellas',
        location: 'Norte de Cali',
        price: '$380.000 COP/noche',
        promo: '20% descuento fines de semana',
        description: 'Hotel de lujo con las mejores vistas de la ciudad y servicios premium.',
        image: 'https://image-tc.galaxy.tf/wijpeg-2wxpczqzsdhgp6qf8zpbpe3jl/fachada.jpg?rotate=0&crop=672%2C7%2C1228%2C1062&width=1920',
        amenities: ['Piscina olimpica', 'Spa completo', 'Gimnasio', 'Restaurante', 'Bar', 'Room service'],
        rating: 4.7
      },
      {
        name: 'Hostal Tintoretto Cali',
        category: 'Hostal',
        location: 'Granada, Cali',
        price: '$90.000 COP/noche',
        promo: 'Clase de salsa incluida',
        description: 'Hostal artístico en el corazón de la zona rosa, perfecto para conocer la salsa caleña.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.EGfmNELe3b21lfETcGm9xgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Cocina', 'WiFi', 'Patio', 'Clases de salsa', 'Bar'],
        rating: 4.5
      },
      {
        name: 'Hotel Belalcázar Buenaventura',
        category: '3 estrellas',
        location: 'Buenaventura',
        price: '$170.000 COP/noche',
        promo: 'Tour manglares gratis',
        description: 'Hotel frente al Pacífico, ideal para explorar los manglares y playas de Buenaventura.',
        image: 'https://disfrutabuenaventura.com/wp-content/uploads/2023/03/plan-vacacional-hotel-bocana-disfruta-buenaventura-3.jpg',
        amenities: ['Vista al mar', 'Restaurante', 'WiFi', 'Tours', 'Parqueadero'],
        rating: 4.1
      },
    ],

    touristSites: [
      {
        name: 'Cristo Rey',
        description: 'Monumento religioso y mirador ubicado en el Cerro de los Cristales a 1,440 metros sobre el nivel del mar, dominando el paisaje de Cali. La estatua de Cristo Rey mide 26 metros de altura (31 metros con el pedestal), con los brazos extendidos 24 metros de envergadura, convirtiéndola en una de las más grandes de América Latina. Desde la base hay vista panorámica 360° de toda Cali: el valle del Cauca extendiéndose plano hasta las montañas, el río Cauca serpenteando, y la ciudad moderna con sus edificios. El ascenso se hace por escaleras empedradas entre vegetación tropical (1,500 escalones aproximadamente), o en vehículo hasta cierto punto. Al atardecer, cuando el sol se esconde detrás de las montañas occidentales, la ciudad se ilumina gradualmente creando espectáculo de luces.',
        image: 'https://www.civitatis.com/f/colombia/cali/tour-cali-cristo-rey-r32.jpg',
        hours: 'Todos los días 10:00 AM - 6:00 PM',
        price: 'Entrada gratuita, parqueadero $5.000 COP',
        duration: '1-2 horas',
        highlights: [
          'Estatua de 26 metros, una de las más grandes de América Latina',
          'Vista panorámica 360° de todo Cali y el valle del Cauca',
          'Ascenso por 1,500 escalones entre vegetación tropical',
          'Atardeceres espectaculares cuando la ciudad se ilumina'
        ],
        tips: [
          'Visita al atardecer (5:00 PM) para las mejores vistas y fotos',
          'Sube en vehículo si no quieres caminar 1,500 escalones',
          'Lleva agua, el ascenso cansa especialmente con calor',
          'Cuidado con pertenencias, zona con reportes de hurtos ocasionales'
        ]
      },
      {
        name: 'Barrio San Antonio',
        description: 'Barrio bohemio y artístico ubicado en una colina del centro-oeste de Cali, considerado el corazón cultural y colonial de la ciudad. Sus calles empedradas suben y bajan entre casas republicanas de colores pastel (amarillo, azul, verde), balcones de hierro forjado, y esquinas llenas de flores. La Iglesia de San Antonio del siglo XVIII domina el parque arbolado donde artistas callejeros pintan, músicos tocan guitarra, y parejas toman café. El barrio alberga galerías de arte contemporáneo, talleres de artistas, tiendas vintage, cafés bohemios, restaurantes de fusión, y la vida nocturna alternativa de Cali. Cada calle es Instagram: murales coloridos, escaleras fotogénicas, miradores con vista de la ciudad. Es zona segura de día, cautela recomendada de noche.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.82KeIA5qRDmts76HoMO28gHaDw?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre 24/7, comercios 10:00 AM - 10:00 PM',
        price: 'Entrada gratuita, tours guiados $25.000-$40.000 COP',
        duration: '2-3 horas',
        highlights: [
          'Arquitectura colonial y republicana perfectamente conservada',
          'Iglesia de San Antonio del siglo XVIII en el parque principal',
          'Galerías de arte, cafés bohemios y vida cultural vibrante',
          'Miradores con vista panorámica del centro de Cali'
        ],
        tips: [
          'Visita de día (10 AM - 6 PM) para seguridad y mejores fotos',
          'Toma café en alguna terraza del parque observando la gente',
          'Explora las galerías de arte, hay talento local increíble',
          'Cautela con cámaras y celulares, no lo exhibas innecesariamente'
        ]
      },
      {
        name: 'Salsa en Cali - Capital Mundial',
        description: 'Cali es reconocida internacionalmente como la "Capital Mundial de la Salsa", donde este ritmo caribeño se convirtió en identidad cultural y estilo de vida. La experiencia salsera incluye visitar salsotecas legendarias como "Zaperoco", "Tin Tin Deo", "La Topa Tolondra" donde orquestas en vivo tocan salsa dura hasta el amanecer, y bailarines de todas las edades demuestran pasos imposibles con footwork vertiginoso. Las escuelas de salsa ofrecen clases para principiantes y avanzados enseñando el estilo caleño: rápido, acrobático, con juego de piernas único. El Museo de la Salsa Jairo Varela (fundador del Grupo Niche) cuenta la historia del género en la ciudad. Cada diciembre, la Feria de Cali explota en conciertos masivos de salsa.',
        image: 'https://th.bing.com/th/id/R.32a9911c28998c37bd5d683174243980?rik=txFOiYP1hqq9ZQ&riu=http%3a%2f%2fseecolombia.travel%2fblog%2fwp-content%2fuploads%2f2014%2f03%2fSalsa-in-Cali-Featured-Image.jpg&ehk=pLUTJjT8uFabPCT0W3PqKT15GH33tYHcDi%2bA8kBS4es%3d&risl=&pid=ImgRaw&r=0',
        hours: 'Salsotecas jue-sáb 10:00 PM - 5:00 AM',
        price: 'Cover $20.000-$50.000 COP, clases $30.000-$60.000 COP',
        duration: 'Noche completa',
        highlights: [
          'Salsotecas legendarias con orquestas en vivo y bailarines profesionales',
          'Estilo caleño único: rápido, acrobático, con footwork impresionante',
          'Clases de salsa en escuelas reconocidas internacionalmente',
          'Museo de la Salsa Jairo Varela con historia del género'
        ],
        tips: [
          'Toma clases antes de ir a bailar, el nivel en Cali es muy alto',
          'Usa zapatos cómodos, bailarás toda la noche',
          'Las salsotecas llenan después de medianoche, paciencia',
          'Ve con locales o tours organizados para seguridad'
        ]
      },
      {
        name: 'Río Pance',
        description: 'Río de montaña que baja cristalino y frío desde los Farallones de Cali, creando balnearios naturales a 30 minutos del sur de la ciudad. El agua transparente permite ver el fondo rocoso mientras fluye formando pozos de diferentes profundidades, rápidos suaves, y cascaditas donde saltar. Las orillas tienen restaurantes campestres sirviendo trucha, sancocho, y fritanga, con mesas bajo árboles junto al agua. Los domingos se llena de familias caleñas asando, nadando, y escuchando salsa a volumen alto. Hay senderos ecológicos que suben siguiendo el río hacia la montaña, avistamiento de aves, y zonas de camping. El ambiente es festivo: música, comida, naturaleza y el sonido constante del agua corriendo.',
        image: 'https://cdn.colombia.com/sdi/2012/12/20/rio-pance-1141161.jpg',
        hours: 'Todos los días 8:00 AM - 6:00 PM',
        price: 'Entrada $5.000-$10.000 COP según balneario',
        duration: 'Medio día o día completo',
        highlights: [
          'Agua cristalina y fría de montaña con pozos naturales',
          'Restaurantes campestres con trucha, sancocho y fritanga',
          'Ambiente festivo dominical con familias caleñas y salsa',
          'Senderos ecológicos hacia los Farallones y avistamiento de aves'
        ],
        tips: [
          'Evita domingos y festivos si no te gusta multitudes',
          'Lleva bloqueador solar waterproof, estarás mojado y bajo sol',
          'Contrata transporte ida y vuelta, difícil conseguir de regreso',
          'No dejes objetos de valor en el carro, hurtos ocasionales'
        ]
      },
      {
        name: 'Basílica del Señor de los Milagros - Buga',
        description: 'Santuario católico más importante del suroccidente colombiano ubicado en Guadalajara de Buga (1 hora de Cali), famoso por el Cristo Milagroso tallado en madera en el siglo XVI. La basílica neogótica impresiona con sus torres gemelas de 46 metros, vitrales europeos que filtran luz de colores, y capacidad para 3,000 fieles. Miles de peregrinos llegan anualmente pidiendo milagros o agradeciendo favores, dejando exvotos (placas de agradecimiento) que cubren paredes enteras. El ambiente es de fe profunda: misas continuas, procesiones, vendedores de estampitas y velas. La ciudad de Buga conserva arquitectura colonial, parques tranquilos, y gastronomía valluna. Es experiencia religiosa y cultural combinada.',
        image: 'https://live.staticflickr.com/5044/5348051496_d025c14532_b.jpg',
        hours: 'Todos los días 6:00 AM - 7:00 PM',
        price: 'Entrada gratuita, donación voluntaria',
        duration: 'Medio día (incluye viaje desde Cali)',
        highlights: [
          'Santuario más importante del suroccidente con el Cristo Milagroso',
          'Arquitectura neogótica con torres de 46m y vitrales europeos',
          'Miles de exvotos (placas de agradecimiento) cubriendo paredes',
          'Ambiente de fe profunda con peregrinos de toda Colombia'
        ],
        tips: [
          'Visita entre semana para evitar multitudes de peregrinos',
          'Respeta el ambiente religioso, viste modestamente',
          'Prueba el pandebono y las obleas de Buga, son famosos',
          'Buses directos desde terminal de Cali cada 30 minutos'
        ]
      },
      {
        name: 'Zoológico de Cali',
        description: 'Considerado uno de los mejores zoológicos de América Latina, enfocado en fauna nativa colombiana y conservación de especies amenazadas. Alberga más de 2,500 animales de 350 especies: jaguares, osos de anteojos, cóndores andinos, dantas, manatíes, anacondas, guacamayas, monos araña, y mariposas en mariposario tropical. Los hábitats recrean ecosistemas naturales: selva amazónica, bosque andino, humedales, sabana africana. Hay programas educativos, charlas con cuidadores, alimentación de animales a horarios específicos, y zona de contacto con animales domésticos para niños. El serpentario muestra cascabeles, corales y boas. El acuario tiene peces del Pacífico y Amazonas. El zoo está en constante renovación mejorando instalaciones para bienestar animal.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.vj_l8fk09sTdattFy7D_iQHaDu?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Martes-domingo 9:00 AM - 4:30 PM (lunes cerrado)',
        price: '$21.000 COP adultos, $17.000 niños',
        duration: '3-4 horas',
        highlights: [
          'Más de 2,500 animales de 350 especies, enfoque en fauna colombiana',
          'Jaguares, osos de anteojos, cóndores andinos, manatíes',
          'Mariposario tropical, serpentario y acuario',
          'Programas educativos y charlas con cuidadores'
        ],
        tips: [
          'Llega temprano (9 AM), animales más activos en la mañana',
          'Consulta horarios de alimentación para mejor experiencia',
          'Lleva sombrero y bloqueador, mucha exposición al sol',
          'Compra entradas online para evitar filas en taquilla'
        ]
      },
      {
        name: 'Gato de Tejada',
        description: 'Escultura de bronce del artista colombiano Hernando Tejada ubicada a orillas del río Cali, convertida en símbolo e ícono de la ciudad. El gato mide 3.5 metros de altura, con formas redondeadas y expresión sonriente característica del estilo "gorditos" de Tejada. La escultura original inspiró la creación de "El Gato del Río", parque lineal donde 15 artistas internacionales diseñaron gatos de fibra de vidrio de 2 metros pintados con diseños únicos (gato precolombino, gato salsa, gato florido, gato abstracto) que se exhiben a lo largo del bulevar junto al río. Es paseo obligado para fotos, punto de encuentro de caleños, y símbolo del amor de Cali por el arte público.',
        image: 'https://caracol.com.co/resizer/v2/L6D3YE5DKZFQFEHVFKKPYMVT4M.jpg?auth=0cefe451c2cfb670f495ef0a088d48f6b0777c1e3ccc513990b04e785df01809&width=768&height=576&quality=70&smart=true',
        hours: 'Acceso libre 24/7',
        price: 'Gratis',
        duration: '30 minutos - 1 hora',
        highlights: [
          'Escultura de 3.5m del artista Hernando Tejada, símbolo de Cali',
          '15 gatos diseñados por artistas internacionales a lo largo del río',
          'Parque lineal "El Gato del Río" para caminar y hacer fotos',
          'Punto de encuentro icónico de caleños y turistas'
        ],
        tips: [
          'Visita durante el día para seguridad y mejores fotos',
          'Camina todo el boulevard del río viendo todos los gatos',
          'Foto obligada "abrazando" al Gato de Tejada',
          'Combina con visita al Barrio San Antonio cercano'
        ]
      },
      {
        name: 'Juanchaco y Ladrilleros - Pacífico Vallecaucano',
        description: 'Playas vírgenes del Pacífico colombiano accesibles desde Buenaventura (3 horas de Cali + 1 hora en lancha). Juanchaco y Ladrilleros son corregimientos afrocolombianos con playas de arena oscura volcánica, mar bravo con olas potentes, selva tropical llegando hasta la orilla, y ambiente caribeño-pacífico relajado. Entre julio y octubre llegan ballenas jorobadas a dar a luz, ofreciendo espectáculo de saltos y cantos. La gastronomía es pura costa: pescado frito, encocados, arroz con coco, y camarón langostino gigante. Hay eco-lodges básicos sin lujos pero con encanto playero. Se camina descalzo todo el día, la música suena desde las tiendas, y el tiempo transcurre al ritmo de las olas.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.a4Y5ZHq-vXjPuj1_polevwHaE9?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso 24/7, mejor visita 2-3 días',
        price: 'Lancha $40.000-$60.000 COP ida y vuelta',
        duration: '2-3 días ideales',
        highlights: [
          'Playas vírgenes del Pacífico con arena negra volcánica',
          'Avistamiento de ballenas jorobadas (julio-octubre)',
          'Cultura afrocolombiana auténtica y gastronomía del Pacífico',
          'Eco-lodges playeros sin lujos pero con encanto natural'
        ],
        tips: [
          'Visita en temporada de ballenas (julio-octubre) para experiencia completa',
          'Lleva efectivo, no hay cajeros en las playas',
          'Empaca liviano, la lancha tiene límite de peso',
          'Bloqueador biodegradable, respeta el ecosistema marino'
        ]
      },
      {
        name: 'La Ermita',
        description: 'Iglesia neogótica icónica ubicada frente al río Cali en pleno centro, considerada la postal más fotografiada de la ciudad. Construida entre 1930-1948 con arquitectura inspirada en la Catedral de Ulm (Alemania), destaca por su fachada blanca inmaculada, rosetón central de vitrales, y torre aguja de 46 metros apuntando al cielo. El interior alberga vitrales europeos que filtran luz de colores, altar de mármol, y ambiente de paz en medio del caos urbano. La plaza frente a La Ermita es punto de encuentro: vendedores de palomas para alimentar, fotógrafos, artistas callejeros, y el puente peatonal que cruza el río Cali. De noche, la iluminación blanca la hace brillar como castillo de cuento.',
        image: 'https://www.vivecali.com/wp-content/uploads/2025/08/iglesia-la-ermita-1-scaled.jpg',
        hours: 'Lunes-viernes 7:00 AM - 12:00 PM y 4:00 PM - 7:00 PM',
        price: 'Entrada gratuita, donación voluntaria',
        duration: '30 minutos - 1 hora',
        highlights: [
          'Arquitectura neogótica inspirada en la Catedral de Ulm, Alemania',
          'Fachada blanca inmaculada y torre de 46 metros',
          'Vitrales europeos que filtran luz de colores al interior',
          'Plaza frente al río Cali, punto de encuentro caleño'
        ],
        tips: [
          'Visita al atardecer (6 PM) para fotos con luz dorada',
          'Entra durante misa (domingos 10 AM) para experiencia completa',
          'Combina con paseo por el boulevard del río Cali',
          'Alimenta las palomas de la plaza, experiencia clásica caleña'
        ]
      },
      {
        name: 'Parque Nacional Natural Farallones de Cali',
        description: 'Área protegida de 150,000 hectáreas en la Cordillera Occidental, resguardando ecosistemas desde bosque húmedo tropical (200 msnm) hasta páramos andinos (4,100 msnm) en menos de 40 km horizontales. Esta variación altitudinal crea biodiversidad explosiva: osos de anteojos, pumas, dantas, monos aulladores, más de 560 especies de aves, ranas venenosas, orquídeas endémicas. Los ríos que bajan del parque surten el agua potable de Cali. Tours organizados llevan a senderos como Pico de Loro (miradores con vista del valle y Pacífico), Peñas Blancas (cascadas), y Alto Anchicayá (páramo). Requiere buen estado físico, guías certificados, y respeto absoluto por regulaciones de conservación.',
        image: 'https://www.sitiosturisticoscolombia.com/wp-content/uploads/frailejones-pnn-las-hermosas-500x383@2x.jpg',
        hours: 'Tours organizados con reserva previa',
        price: 'Tours desde $80.000-$200.000 COP según ruta',
        duration: 'Día completo o tours de 2-3 días',
        highlights: [
          'Biodiversidad extrema: desde 200 hasta 4,100 msnm en 40 km',
          'Osos de anteojos, pumas, dantas, 560+ especies de aves',
          'Pico de Loro con vista del valle del Cauca y el Pacífico',
          'Fuente del agua potable de Cali, importancia ecológica vital'
        ],
        tips: [
          'Contrata operadores certificados, parque requiere permisos especiales',
          'Excelente condición física necesaria, caminatas largas y empinadas',
          'Ropa abrigada para páramo (0-10°C) aunque empieces con calor',
          'Temporada seca (junio-agosto, diciembre-febrero) para mejores senderos'
        ]
      }
    ]
  },

  // Quindío
  'Quindío': {
    name: 'Quindío',
    region: 'Quindío',
    description: 'Corazón del Eje Cafetero y Valle de Cocora.',
    price: 'Desde $320.000 COP',
    image: 'https://www.quindiencanto.com/wp-content/uploads/2023/01/2.82.jpg',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz32J3wWFDCAG8HlmP5HU0M78ms_x2_RvOnw&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXHJBYSuK4MM0FNBGp1RsWX_3DGLIUvi8t4A&s',
      'https://ecolombiatours.com/wp-content/uploads/2024/11/sitios-turisticos-pereira-y-armenia-1024x682.webp'
    ],
    highlights: ['Armenia', 'Salento', 'Valle de Cocora', 'Parque del Café'],

    detailedInfo: {
      history: 'Quindío es el alma del Eje Cafetero, declarado Patrimonio de la Humanidad por la UNESCO, donde el café es más que un cultivo: es una forma de vida, una tradición familiar que pasa de generación en generación. Este pequeño departamento concentra una riqueza natural y cultural extraordinaria. El Valle de Cocora, santuario de la palma de cera del Quindío (el árbol nacional de Colombia), ofrece uno de los paisajes más icónicos del país: palmas que alcanzan hasta 60 metros de altura emergiendo de valles verdes cubiertos de niebla. Salento, pueblo colorido de arquitectura bahareque y balcones floridos, es la puerta de entrada a este paraíso natural. Las fincas cafeteras tradicionales abren sus puertas para mostrar el proceso artesanal del café, desde la recolección manual hasta la taza perfecta. Armenia, la capital, combina modernidad con tradición cafetera. El Parque Nacional del Café y Panaca ofrecen experiencias temáticas únicas. Cada rincón del Quindío huele a café recién tostado, suena a música de carrilera, y sabe a trucha fresca y patacón. Aquí, entre montañas cafeteras y palmas gigantes, el tiempo transcurre al ritmo pausado del campo, invitando a desconectar y reconectar con la naturaleza y las tradiciones colombianas más auténticas.',
      climate: 'Templado de montaña, 18-24°C, clima primaveral todo el año',
      bestTime: 'Todo el año (clima estable); enero-marzo y julio-agosto (menos lluvia)',
      population: '560,000 habitantes'
    },

    tourPlans: [
      {
        name: 'Experiencia Cafetera Premium',
        duration: '3 días / 2 noches',
        price: '$520.000 COP',
        description: 'Vive el proceso completo del café en fincas tradicionales con degustaciones y paisajes.',
        image: 'https://i.pinimg.com/originals/5c/3b/05/5c3b05d127b9d16d18447177836b6b75.jpg',
        includes: ['Finca cafetera', 'Alimentación completa', 'Tours café', 'Valle de Cocora', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada al Eje Cafetero',
            activities: [
              'Llegada a Armenia',
              'Traslado a finca cafetera',
              'Bienvenida con café de especialidad',
              'Tour por la finca',
              'Cena típica paisa'
            ]
          },
          {
            day: 2,
            title: 'Proceso del Café',
            activities: [
              'Recolección manual de café',
              'Proceso: despulpado, fermentación, secado',
              'Tostión y catación de café',
              'Almuerzo campestre',
              'Tarde en Salento pueblo'
            ]
          },
          {
            day: 3,
            title: 'Valle de Cocora',
            activities: [
              'Caminata Valle de Cocora',
              'Palmas de cera',
              'Bosque de niebla',
              'Almuerzo trucha',
              'Regreso a Armenia'
            ]
          }
        ]
      },
      {
        name: 'Aventura en el Quindío',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Parque del Café, Panaca y Valle de Cocora en un plan lleno de diversión.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.D1jKXVU2M-ex1Mo_FjeoCAHaEg?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel', 'Desayunos', 'Entradas parques', 'Transporte', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Parques Temáticos',
            activities: [
              'Parque del Café completo',
              'Show cultural cafetero',
              'Atracciones mecánicas',
              'Almuerzo en el parque',
              'Check-in hotel'
            ]
          },
          {
            day: 2,
            title: 'Naturaleza',
            activities: [
              'Valle de Cocora temprano',
              'Caminata ecológica',
              'Salento y mirador',
              'Almuerzo',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Salento y Valle de Cocora',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Visita el pueblo más bonito del Eje Cafetero y camina entre las palmas más altas del mundo.',
        image: 'https://i.pinimg.com/originals/a2/15/5f/a2155f6761bbae8d3de3bfbe80c10894.jpg',
        includes: ['Transporte', 'Guía', 'Entrada Valle', 'Almuerzo trucha'],
        itinerary: [
          {
            day: 1,
            title: 'Salento y Palmas',
            activities: [
              'Salento pueblo colonial',
              'Calle del Camellón (artesanías)',
              'Mirador Alto de la Cruz',
              'Valle de Cocora en jeep Willys',
              'Caminata entre palmas de cera (60m altura)',
              'Bosque de niebla',
              'Almuerzo trucha',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Parque del Café',
        duration: '1 día',
        price: '$150.000 COP',
        description: 'Diversión y cultura cafetera en el parque temático más grande del Eje Cafetero.',
        image: 'https://th.bing.com/th/id/OIP.OJCLOksftcbDkuTQHNhYhgHaFS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Entrada parque', 'Show cultural', 'Atracciones', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Día en el Parque',
            activities: [
              'Show Nacional del Café',
              'Atracciones mecánicas',
              'Teleférico panorámico',
              'Museo del café',
              'Montaña rusa Krater',
              'Show de orquídeas',
              'Almuerzo en parque',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Panaca Agropecuario',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Parque agropecuario interactivo con shows de animales y actividades granja.',
        image: 'https://cdn.colombia.com/sdi/2013/12/10/parque-nacional-de-la-cultura-agropecuaria-panaca-755178.jpg',
        includes: ['Entrada Panaca', 'Shows', 'Actividades', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Panaca Completo',
            activities: [
              'Shows de perros, caballos, cerdos',
              'Ordeño manual',
              'Estaciones interactivas',
              'Granja de contacto',
              'Porcinos y equinos',
              'Almuerzo campestre',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Circuito Fincas Cafeteras',
        duration: '2 días / 1 noche',
        price: '$450.000 COP',
        description: 'Recorre 3 fincas cafeteras diferentes y compara procesos y variedades de café.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.2_XP_eDJqZWSqRHHSeWIXwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Alojamiento finca', 'Alimentación', 'Tours 3 fincas', 'Cataciones', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Dos Fincas',
            activities: [
              'Finca 1: Café tradicional',
              'Proceso artesanal completo',
              'Almuerzo campesino',
              'Finca 2: Café orgánico',
              'Catación comparativa',
              'Alojamiento finca'
            ]
          },
          {
            day: 2,
            title: 'Finca Premium',
            activities: [
              'Finca 3: Café de especialidad',
              'Variedades exóticas',
              'Tostión profesional',
              'Catación de barista',
              'Compra café',
              'Regreso'
            ]
          }
        ]
      }
    ],

    restaurants: [
      {
        name: 'Donde Laurita',
        type: 'Trucha y comida típica',
        priceRange: 'Desde $15.000 hasta $60.000 C0P',
        description: 'Restaurante familiar especializado en trucha fresca del río.',
        image: 'https://www.whereismykiwi.com/wp-content/uploads/2020/04/restaurante-donde-laurita-en-salento-xl.jpg',
        specialties: ['Trucha al ajillo', 'Trucha apanada', 'Patacón con todo'],
        rating: 4.7
      },
      {
        name: 'Café Jesús Martín',
        type: 'Cafetería de especialidad',
        priceRange: 'Desde $5.000 hasta $20.000 COP',
        description: 'Café gourmet con métodos de preparación artesanal.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.FxAFfAfj2DT32sa-lnPQogAAAA?w=351&h=233&rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Café de origen', 'Métodos V60', 'Postres artesanales'],
        rating: 4.9
      },
      {
        name: 'Helena Adentro',
        type: 'Restaurante gourmet',
        priceRange: 'Desde $30.000 hasta $80.000 COP',
        description: 'Experiencia gastronómica con productos locales del Quindío.',
        image: 'https://th.bing.com/th/id/OIP.sm3cg8YS5ge5CqBBsAvm_gHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Menú degustación', 'Platos de autor', 'Ingredientes locales'],
        rating: 4.8
      }
    ],

    gastronomy: {
      description: 'La gastronomía quindiana combina la tradición paisa con productos locales como la trucha y el café de altura.',
      typicalDishes: [
        {
          name: 'Trucha del Quindío',
          description: 'Trucha fresca de río preparada al ajillo, apanada o a la plancha con patacón.',
          image: 'https://cr00.epimg.net/emisora/imagenes/2018/03/29/armenia/1522346328_989201_1522346929_noticia_normal.jpg',
          price: '$22.000 - $35.000 COP'
        },
        {
          name: 'Bandeja Paisa',
          description: 'Plato típico con frijoles, arroz, carne, chicharrón, huevo, aguacate y arepa.',
          image: 'https://www.buengusto.co/wp-content/uploads/2019/08/co_mde_bandeja_paisa-1920x1080.jpg',
          price: '$25.000 - $38.000 COP'
        },
        {
          name: 'Patacón con Todo',
          description: 'Plátano verde frito gigante con carne, pollo, queso, salsas y vegetales.',
          image: 'https://restaurantezodiacbenidorm.es/wp-content/uploads/2021/01/patacon-con-carne-desmechada.jpg',
          price: '$18.000 - $28.000 COP'
        },
        {
          name: 'Sancocho de Gallina',
          description: 'Sopa tradicional con gallina criolla, plátano, yuca y mazorca.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.bLPfj97_nD5KhyksM7wiiQHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$18.000 - $30.000 COP'
        },
        {
          name: 'Arepas de Chócolo',
          description: 'Arepas dulces de maíz tierno asadas con queso.',
          image: 'https://th.bing.com/th/id/OIP.FmSQDnIRyaA_KBkF2Mu8YwHaE6?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Café de especialidad del Quindío',
          description: 'Café premium de las montañas quindianas, con notas afrutadas y cítricas. Reconocido mundialmente por su calidad.',
          image: 'https://despistecafe.es/wp-content/uploads/cuanto-cafe-produce-el-quindio.webp',
          price: '$4.500 - $15.000 COP'
        },
        {
          name: 'Aguapanela con queso',
          description: 'Bebida caliente de panela con trozos de queso campesino que se derriten. Tradicional de la región cafetera.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/02/agua-de-panela-1595-1.gif',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Chocolate santafereño',
          description: 'Chocolate espeso preparado con agua o leche, servido con queso y almojábanas. Herencia colonial.',
          image: 'https://i.pinimg.com/originals/c6/42/48/c64248be7d20c2ed68160a6d932c8aec.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Mazamorra paisa',
          description: 'Bebida espesa de maíz blanco cocido con leche y panela. Nutritiva y reconfortante para el clima fresco.',
          image: 'https://www.terra.com.co/u/fotografias/m/2024/6/14/f1280x720-30101_161776_5050.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Guarapo de caña',
          description: 'Jugo fresco de caña de azúcar recién molida. Dulce natural de las fincas cafeteras.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.i5R1gQeUR6K9RYVbZJibmQHaE3?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Agua de panela con limón y yerbabuena',
          description: 'Bebida refrescante fría de panela con limón y hierbas aromáticas. Ideal después de caminatas en el eje cafetero.',
          image: 'https://panelacolombia.com.co/wp-content/uploads/2025/05/Receta-con-panela-020-1024x558.png',
          price: '$2.500 - $5.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe quindiano',
          description: 'Dulce de leche artesanal, cremoso y espeso. Hecho con leche de la región y cocción lenta.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.DbX-_o_tmValwFpDMaQOugHaD8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Brevas con arequipe',
          description: 'Higos verdes cocidos en almíbar de panela, servidos con arequipe casero. Dulce tradicional paisa.',
          image: 'https://i.pinimg.com/originals/83/de/db/83dedba50c282a64cfa4ab3338e5c505.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Postre de natas',
          description: 'Natas de leche fresca mezcladas con panela rallada. Postre cremoso y dulce de las fincas lecheras.',
          image: 'https://cdn.colombia.com/gastronomia/2011/07/25/postre-de-natas-1461.jpg',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Bocadillo de guayaba con queso',
          description: 'Dulce compacto de guayaba acompañado con queso campesino. Combinación clásica del eje cafetero.',
          image: 'https://socialite360.com/wp-content/uploads/2025/07/Bocadillos-de-guayaba.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Buñuelos quindianos',
          description: 'Bolitas fritas de masa de maíz y queso, crujientes por fuera y esponjosas por dentro. Tradicionales en festividades.',
          image: 'https://www.elpais.com.co/resizer/v2/UZ6CTKCBRNBCXJW4MESFCEQYIY.jpg?auth=84f09143c31d9c355ac33550b42eaa8803765354cc219f10c1119969e62b1f26&smart=true&quality=75&width=1280&height=720',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Natilla con buñuelos',
          description: 'Natilla cremosa de maíz y panela servida con buñuelos calientes. Postre navideño por excelencia.',
          image: 'https://as2.ftcdn.net/v2/jpg/02/41/73/51/1000_F_241735192_jdINy6o7cLP0KLkWUieTlagrXA1f2iQc.jpg',
          price: '$8.000 - $15.000 COP'
        }
      ]
    },

    hotels: [
      {
        name: 'Hacienda Bambusa',
        category: 'Eco-hotel 4 estrellas',
        location: 'Armenia',
        price: '$280.000 COP/noche',
        promo: 'Tour cafetero incluido',
        description: 'Finca cafetera con arquitectura de guadua y experiencia ecológica.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/16/1e/fb/45/hacienda-bambusa.jpg',
        amenities: ['Bosque de guadua', 'Piscina', 'Tour café', 'Restaurante', 'Spa natural'],
        rating: 4.8
      },
      {
        name: 'Finca Hotel Villa Nohelia',
        category: 'Hotel campestre',
        location: 'Montenegro',
        price: '$220.000 COP/noche',
        promo: '2x1 masajes',
        description: 'Finca cafetera tradicional con vistas al paisaje cafetero.',
        image: 'https://imgservice.treehouserentals.com/1200x675/villa-noelia-sv-lago-de-coatepeque-ha-3213393367-0.jpg',
        amenities: ['Cafetal', 'Piscina', 'Spa', 'Restaurante típico', 'Miradores'],
        rating: 4.6
      },
      {
        name: 'Hotel Campestre Sazagua',
        category: '3 estrellas',
        location: 'Calarcá',
        price: '$190.000 COP/noche',
        promo: 'Desayuno + entrada Panaca gratis',
        description: 'Hotel familiar cercano a parques temáticos y Valle de Cocora.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.cU6MIp3nJUniLZIOlytpdAHaDH?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Piscina', 'Zonas verdes', 'BBQ', 'WiFi', 'Parqueadero'],
        rating: 4.4
      },
      {
        name: 'Finca El Ocaso Salento',
        category: 'Eco-lodge',
        location: 'Salento',
        price: '$240.000 COP/noche',
        promo: 'Tour cafetero incluido',
        description: 'Finca cafetera orgánica con proceso artesanal de café y vistas al Valle de Cocora.',
        image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/15/4c/ac/66.jpg',
        amenities: ['Cafetal orgánico', 'Tour café', 'Desayuno cafetero', 'Miradores', 'WiFi'],
        rating: 4.9
      },
      {
        name: 'Hotel Boutique Armenia',
        category: '4 estrellas',
        location: 'Armenia',
        price: '$280.000 COP/noche',
        promo: '15% descuento + spa gratis',
        description: 'Hotel moderno en la capital quindiana con spa y restaurante de cocina cafetera.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/180041278.jpg?k=3dcc932ebbf50427829500351e41fd238bff4541e2b023227057d3394b77c9a0&o=&hp=1',
        amenities: ['Spa', 'Piscina', 'Restaurante', 'WiFi', 'Bar', 'Gimnasio'],
        rating: 4.5
      },
      {
        name: 'Hostal Camino del Café',
        category: 'Hostal',
        location: 'Salento',
        price: '$95.000 COP/noche',
        promo: 'Desayuno típico paisa',
        description: 'Hostal colorido con ambiente local auténtico, ideal para explorar Salento y sus alrededores.',
        image: 'https://th.bing.com/th/id/OIP.vttfM0yt1pnrMCU7yYT5QgHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Desayuno', 'WiFi', 'Sala común', 'Terraza', 'Tours Valle Cocora'],
        rating: 4.6
      },
    ],

    touristSites: [
      {
        name: 'Valle de Cocora',
        description: 'Valle sagrado hogar de la palma de cera del Quindío, árbol nacional de Colombia que alcanza hasta 60 metros de altura. Paisaje épico de palmas gigantes emergiendo de valles verdes con niebla, bosque de niebla húmedo, ríos cristalinos y senderos entre montañas. El ícono más fotografiado de Colombia.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.ntC-iKfoOxQK0miuMZCMtwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 6:30am-3pm (última entrada)',
        price: '$7.500 COP entrada + $7.000 jeep Willys',
        duration: '4-6 horas caminata completa',
        highlights: ['Palmas de cera de 60m', 'Bosque de niebla', 'Sendero circular', 'Río La Cañada'],
        tips: ['Sal temprano (antes de 8am)', 'Lleva impermeable y botas', 'Circuito completo 5-6 horas', 'No dañes las palmas']
      },
      {
        name: 'Salento - Pueblo Patrimonio',
        description: 'Pueblo más colorido y fotografiado del Eje Cafetero con arquitectura paisa de balcones, calles empedradas, cafés de especialidad, miradores y artesanías. Puerta de entrada al Valle de Cocora. Ambiente bohemio con viajeros de todo el mundo.',
        image: 'https://www.triviantes.com/wp-content/uploads/2021/02/Salento-Quindio-1.jpg',
        hours: 'Acceso libre 24h',
        price: 'Gratis',
        duration: '2-4 horas',
        highlights: ['Calle Real (artesanías)', 'Mirador Alto de la Cruz', 'Cafés de especialidad', 'Balcones coloridos'],
        tips: ['Sube al mirador al atardecer', 'Prueba trucha en restaurantes', 'Toma jeep Willys a Cocora', 'Hospédate al menos 1 noche']
      },
      {
        name: 'Parque Nacional del Café',
        description: 'Parque temático más grande de Colombia dedicado al café. Montañas rusas, teleférico panorámico, shows culturales del proceso cafetero, museo interactivo, jardín de orquídeas, atracciones mecánicas. Diversión y aprendizaje sobre el café colombiano.',
        image: 'https://i.pinimg.com/originals/91/3c/12/913c127f3bfc95b91ee2f0440cd07462.jpg',
        hours: 'Vie-Dom y festivos 9am-6pm',
        price: '$50.000 - $68.000 COP según temporada',
        duration: 'Día completo (6-8 horas)',
        highlights: ['Show Nacional del Café', 'Montaña rusa Krater', 'Teleférico', 'Museo del café'],
        tips: ['Llega temprano para evitar filas', 'Compra online con descuento', 'Almuerza adentro', 'Cierra lunes-jueves']
      },
      {
        name: 'Panaca - Parque Agropecuario',
        description: 'Parque temático agropecuario con 7 estaciones interactivas: porcinos, equinos, bovinos, caprinos, caninos, aves y acuario. Shows de animales, ordeño manual, granja de contacto. Perfecta conexión con el campo y los animales, ideal para familias.',
        image: 'https://transporteyturismodeleje.com/wp-content/uploads/2023/11/8.png',
        hours: 'Vie-Dom y festivos 9am-6pm',
        price: '$48.000 COP adultos, $38.000 niños',
        duration: '5-6 horas',
        highlights: ['Shows de perros y caballos', 'Ordeño manual', 'Estaciones interactivas', 'Granja de contacto'],
        tips: ['Usa zapatos cómodos para caminar', 'Ver cronograma de shows', 'Lleva bloqueador', 'Cierra lunes-jueves']
      },
      {
        name: 'Mirador Alto de la Cruz - Salento',
        description: 'Mirador en lo alto de Salento tras subir 240 escalones coloridos. Vista panorámica 360° del pueblo, montañas del Eje Cafetero, Valle de Cocora a lo lejos. Atardeceres espectaculares. Venta de artesanías, café y souvenirs arriba.',
        image: 'https://www.fincasturisticasdelquindio.com/wp-content/uploads/2017/02/mirador-salento-quindio-cocora-1.jpg',
        hours: 'Todos los días 8am-6pm',
        price: 'Gratis',
        duration: '1 hora ida y vuelta',
        highlights: ['240 escalones coloridos', 'Vista 360°', 'Atardecer espectacular', 'Artesanías'],
        tips: ['Mejor al atardecer (5-6pm)', 'Lleva cámara', 'Subida moderada', 'Café arriba disponible']
      },
      {
        name: 'Recuca - Recorrido de la Cultura Cafetera',
        description: 'Experiencia inmersiva en finca cafetera real. Vístete de chapolera (recolector de café), aprende el proceso completo del café desde la semilla, participa en la recolección, despulpado, secado y tostión. Almuerzo campesino incluido. Autenticidad garantizada.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.PpG2-YK5RGbB3fpV4QZxBgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 9am, 11am, 2pm (tours)',
        price: '$60.000 - $80.000 COP',
        duration: '3-4 horas',
        highlights: ['Vístete de chapolera', 'Recolección manual', 'Proceso completo', 'Almuerzo campesino'],
        tips: ['Reserva con anticipación', 'Experiencia muy interactiva', 'Usa ropa cómoda', 'Perfecto para familias']
      },
      {
        name: 'Jardín Botánico del Quindío',
        description: 'Jardín botánico de 15 hectáreas con colección de palmas (138 especies), mariposas, colibríes, bosque de guadua, mariposario y torre mirador. Ideal para aprender sobre biodiversidad del Eje Cafetero. Senderos eco-pedagógicos.',
        image: 'https://fincaspanacah10.com/wp-content/uploads/2023/04/JARDIN-BOTANICO_1.jpg',
        hours: 'Lun-Dom 9am-4pm',
        price: '$15.000 COP adultos, $10.000 niños',
        duration: '2-3 horas',
        highlights: ['Mariposario con 50 especies', 'Torre mirador 18m', 'Colección de palmas', 'Bosque de guadua'],
        tips: ['Combina con Parque del Café (cerca)', 'Lleva repelente', 'Guías disponibles', 'Caminata tranquila']
      },
      {
        name: 'Filandia - Pueblo Mirador',
        description: 'Pueblo pintoresco del Quindío con arquitectura colorida, mirador Colina Iluminada con vista del Eje Cafetero, calles empedradas, cafés, y ambiente tranquilo. Menos turístico que Salento, más auténtico. Artesanías de cestería.',
        image: 'https://fincaspanacah10.com/wp-content/uploads/2023/01/IGLESIA-2.png',
        hours: 'Acceso libre',
        price: 'Gratis',
        duration: '2-3 horas',
        highlights: ['Mirador Colina Iluminada', 'Arquitectura colorida', 'Artesanías cestería', 'Ambiente auténtico'],
        tips: ['Alternativa tranquila a Salento', 'Sube a Colina Iluminada', 'Prueba el café local', 'Compra artesanías']
      },
      {
        name: 'Cascada del Amor - Salento',
        description: 'Cascada escondida en las montañas cerca de Salento. Caminata de 2 horas por finca cafetera hasta la cascada de 20 metros. Pozos naturales para nadar. Naturaleza virgen, ríos cristalinos, bosque húmedo. Perfecta para aventureros.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.wTtiHM_DSWAzfKgVhlGMRwHaEH?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Tours diarios 9am salida',
        price: 'Tour $40.000 - $60.000 COP',
        duration: '4-5 horas',
        highlights: ['Cascada 20 metros', 'Pozos naturales', 'Finca cafetera', 'Caminata ecológica'],
        tips: ['Lleva traje de baño', 'Botas o zapatos para agua', 'Guía recomendado', 'No apto movilidad reducida']
      },
      {
        name: 'Bioparque Ukumarí',
        description: 'Reserva natural privada con aviario gigante, mariposas, senderos ecológicos, teleférico, tirolinas y canopy. Ubicado en Pereira pero visitable desde Quindío. Biodiversidad del Eje Cafetero: aves, mamíferos, reptiles. Aventura y conservación.',
        image: 'https://www.triviantes.com/wp-content/uploads/2022/07/Bioparque-Ukumari-1.jpg',
        hours: 'Vie-Dom 10am-5pm',
        price: '$35.000 - $50.000 COP',
        duration: '3-4 horas',
        highlights: ['Aviario walk-through', 'Canopy aventura', 'Mariposario', 'Senderos ecológicos'],
        tips: ['Cerca de Pereira (30 min)', 'Combina con Parque del Café', 'Usa zapatos cómodos', 'Cierra lunes-jueves']
      }
    ]
  },

  // Meta
  'Meta': {
    name: 'Meta',
    region: 'Meta',
    description: 'Caño Cristales y llanos orientales.',
    price: 'Desde $650.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.v2GtvaOfsw76xfzFoqwBlgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://maravillasdelguejar.com/wp-content/uploads/2025/01/Sitios-turisticos-naturales-del-Meta.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbMHWQlAMSzxrk7_ijZez4K-1xKmpAJN5ZoQ&s',
      'https://www.colombiatudestino.com/colombia/meta/meta/images/images1_big.jpg '
    ],
    highlights: ['Villavicencio', 'Caño Cristales', 'Llanos', 'Bioparque Los Ocarros'],

    detailedInfo: {
      history: 'El Meta es la puerta de entrada a los inmensos Llanos Orientales de Colombia, región donde el horizonte parece no tener fin y el cielo se funde con la sabana en un espectáculo de colores al atardecer. Pero la joya indiscutible del Meta es Caño Cristales, apodado "el río más hermoso del mundo" y "el río de los cinco colores". Ubicado en la Sierra de la Macarena, este río único muestra un espectáculo natural sin igual entre julio y noviembre, cuando la Macarenia clavigera, planta acuática endémica, pinta el lecho del río en tonos rojos, amarillos, verdes, azules y negros. Villavicencio, la capital, vibra al ritmo del joropo y el arpa llanera. Aquí la cultura llanera se vive intensamente: el coleo es deporte nacional, la mamona (ternera asada) es ritual gastronómico, y el joropo se baila con zapateo enérgico. Los hatos ganaderos abren sus tranqueras para mostrar el trabajo del llanero: ordeño al amanecer, cabalgatas por sabanas infinitas, y noches de guitarra bajo un cielo estrellado sin contaminación lumínica. El Meta es también biodiversidad: el Bioparque Los Ocarros rescata fauna llanera, mientras que ríos como el Guatiquía y el Ariari ofrecen aventuras de rafting y pesca deportiva.',
      climate: 'Tropical de sabana, 26-32°C; temporada seca diciembre-marzo; temporada de lluvias abril-noviembre',
      bestTime: 'Julio-noviembre (Caño Cristales); diciembre-marzo (actividades llaneras); agosto (Festival del Joropo)',
      population: '1 millón de habitantes'
    },

    tourPlans: [
      {
        name: 'Caño Cristales Mágico',
        duration: '4 días / 3 noches',
        price: '$1.250.000 COP',
        description: 'Vive la experiencia del río de los cinco colores en la Sierra de la Macarena.',
        image: 'https://i.pinimg.com/originals/8f/be/f6/8fbef6eca139d3513f7381c9416fea3e.jpg',
        includes: ['Vuelo Villavicencio-La Macarena', 'Hotel', 'Alimentación', 'Guía', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Rumbo a La Macarena',
            activities: [
              'Vuelo a La Macarena',
              'Charla de conservación',
              'Instalación en hotel',
              'Recorrido por el pueblo',
              'Cena llanera'
            ]
          },
          {
            day: 2,
            title: 'Caño Cristales',
            activities: [
              'Salida 6am en jeep',
              'Caminata a Caño Cristales',
              'Baño en pozos naturales',
              'Observación Macarenia clavigera',
              'Picnic en el río',
              'Regreso'
            ]
          },
          {
            day: 3,
            title: 'Explora más sectores',
            activities: [
              'Sector Los Ochos',
              'Piscina del Turista',
              'Cascadas',
              'Fotografía de paisajes',
              'Descanso'
            ]
          },
          {
            day: 4,
            title: 'Despedida',
            activities: [
              'Mañana libre',
              'Compras de artesanías',
              'Vuelo de regreso',
              'Llegada a Villavicencio'
            ]
          }
        ]
      },
      {
        name: 'Llanos Orientales Auténticos',
        duration: '3 días / 2 noches',
        price: '$580.000 COP',
        description: 'Experiencia de trabajo de llano: ordeño, coleo, joropo y comida típica.',
        image: 'https://www.viajescomfama.com/portals/1139/Images/llanos-orientales/viajescomfama-llanos-orientales-01.jpg',
        includes: ['Hato llanero', 'Alimentación completa', 'Actividades', 'Transporte', 'Show joropo'],
        itinerary: [
          {
            day: 1,
            title: 'Bienvenida Llanera',
            activities: [
              'Traslado a hato',
              'Bienvenida con guarapo',
              'Cabalgata de reconocimiento',
              'Atardecer en sabana',
              'Cena y show de joropo'
            ]
          },
          {
            day: 2,
            title: 'Trabajo de Llano',
            activities: [
              'Ordeño al amanecer',
              'Desayuno campesino',
              'Coleo y faena ganadera',
              'Pesca en caño',
              'Mamona llanera',
              'Noche de cuentos'
            ]
          },
          {
            day: 3,
            title: 'Última Mañana',
            activities: [
              'Avistamiento de aves',
              'Cabalgata',
              'Almuerzo típico',
              'Regreso a Villavicencio'
            ]
          }
        ]
      },
      {
        name: 'Villavicencio Ciudad',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Conoce la Puerta del Llano, su cultura, gastronomía y el Bioparque Los Ocarros.',
        image: 'https://blog.redbus.co/wp-content/uploads/2021/05/foto-villavicencio-1068x669.jpg',
        includes: ['Transporte', 'Guía', 'Entrada bioparque', 'Almuerzo mamona'],
        itinerary: [
          {
            day: 1,
            title: 'Villavicencio Completa',
            activities: [
              'Centro de Villavicencio',
              'Monumento al Joropo',
              'Bioparque Los Ocarros (fauna llanera)',
              'Observación chigüiros, anacondas, jaguares',
              'Almuerzo mamona llanera',
              'Malecón',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Rafting Río Ariari',
        duration: '1 día',
        price: '$280.000 COP',
        description: 'Aventura de rafting en el caudaloso río Ariari, rápidos clase II-III.',
        image: 'https://riosdelplaneta.com/wp-content/uploads/2017/12/rio-ariari-9.jpg',
        includes: ['Transporte', 'Equipo rafting completo', 'Instructor', 'Seguro', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Adrenalina en el Río',
            activities: [
              'Salida a río Ariari',
              'Entrenamiento seguridad',
              'Rafting 2-3 horas (rápidos clase II-III)',
              'Paradas para nadar',
              'Almuerzo campestre',
              'Regreso Villavicencio'
            ]
          }
        ]
      },
      {
        name: 'Festival del Joropo',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Vive el Torneo Internacional del Joropo, el festival de música llanera más importante.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.69yd6g1dI2UIUMxc82U6mgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel', 'Desayunos', 'Entradas festival', 'Transporte', 'Shows'],
        itinerary: [
          {
            day: 1,
            title: 'Inicio Festival',
            activities: [
              'Llegada Villavicencio',
              'Apertura festival',
              'Competencias de joropo',
              'Arpa, cuatro y maracas',
              'Contrapunteo de versos',
              'Cena llanera'
            ]
          },
          {
            day: 2,
            title: 'Gran Final',
            activities: [
              'Finales de baile',
              'Coronación Reyes del Joropo',
              'Conciertos artistas',
              'Muestra gastronómica',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Sierra de la Macarena Aventura',
        duration: '3 días / 2 noches',
        price: '$880.000 COP',
        description: 'Explora la Sierra de la Macarena más allá de Caño Cristales: cascadas, cuevas y selva.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.0E73-m6YV6hbSPYQyQ0utQHaEv?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Vuelo La Macarena', 'Hotel', 'Alimentación', 'Guías', 'Tours'],
        itinerary: [
          {
            day: 1,
            title: 'La Macarena',
            activities: [
              'Vuelo a La Macarena',
              'Cascadas del río Guayabero',
              'Baño pozos naturales',
              'Observación fauna',
              'Noche en pueblo'
            ]
          },
          {
            day: 2,
            title: 'Selva y Ríos',
            activities: [
              'Caminata selva tropical',
              'Río Caño Canoas',
              'Aguas multicolores',
              'Pesca artesanal',
              'Avistamiento aves'
            ]
          },
          {
            day: 3,
            title: 'Últimas Aventuras',
            activities: [
              'Cuevas naturales',
              'Mirador Sierra',
              'Compras artesanías',
              'Vuelo regreso'
            ]
          }
        ]
      }
    ],

    restaurants: [
      {
        name: 'La Maporita',
        type: 'Comida llanera',
        priceRange: 'Desde $20.000 hasta $80.000 COP',
        description: 'Restaurante especializado en mamona y ternera a la llanera.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.YWp00I2Z4NoVzUsqs5ICqQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Mamona', 'Ternera a la llanera', 'Cachama frita'],
        rating: 4.6
      },
      {
        name: 'Las Brasas del Llano',
        type: 'Parrilla llanera',
        priceRange: 'Desde $35.000 hasta $100.000 COP',
        description: 'Carnes a la brasa con sabor auténtico de los llanos.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/14/8e/7f/90/photo6jpg.jpg',
        specialties: ['Costilla de res', 'Chigüiro', 'Picada llanera'],
        rating: 4.5
      }
    ],

    gastronomy: {
      description: 'La gastronomía llanera se caracteriza por carnes asadas, pescados de río y preparaciones tradicionales.',
      typicalDishes: [
        {
          name: 'Mamona (Ternera a la Llanera)',
          description: 'Ternera asada en estacas alrededor de fogata, marinada con sal y limón.',
          image: 'https://cdn.colombia.com/sdi/2018/07/16/como-preparar-una-deliciosa-ternera-o-mamona-a-la-llanera-655443.jpg',
          price: '$35.000 - $55.000 COP'
        },
        {
          name: 'Cachama Frita',
          description: 'Pescado de río frito entero, servido con patacón y yuca.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2021/09/Cachama-gamitana-Frita-1.jpg',
          price: '$28.000 - $45.000 COP'
        },
        {
          name: 'Arroz Llanero',
          description: 'Arroz con carne de res desmenuzada, plátano, huevo y hogao.',
          image: 'https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP348R-h-o.png',
          price: '$18.000 - $28.000 COP'
        },
        {
          name: 'Hayacas',
          description: 'Similar al tamal, masa de maíz rellena de carnes y vegetales.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2020/08/venezuelan-food-hallacas.jpg',
          price: '$12.000 - $20.000 COP'
        },
        {
          name: 'Conejo Guisado',
          description: 'Conejo preparado en guiso con especias llaneras.',
          image: 'https://recetasdecocina.elmundo.es/wp-content/uploads/2025/03/conejo-guisado-1024x683.jpg',
          price: '$22.000 - $35.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Guarapo de caña llanero',
          description: 'Jugo fresco de caña de azúcar recién molida en trapiches tradicionales. Dulce natural y energizante de los llanos.',
          image: 'https://www.mexicotravelandleisure.com/_astro/guarapo.DZZcJBRM_Z1z0OAR.webp',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Masato llanero',
          description: 'Bebida fermentada de arroz o maíz con panela y especias. Refrescante y tradicional de la cultura llanera.',
          image: 'https://www.elespectador.com/resizer/mYsrJslg_F6xfcoYoY4XDd-C7eo=/920x613/filters:quality(60):format(jpeg)/cloudfront-us-east-1.images.arcpublishing.com/elespectador/SD4DBIJKLJBYFMHO6V4WTNVBOY.png',
          price: '$3.500 - $7.000 COP'
        },
        {
          name: 'Chicha criolla',
          description: 'Bebida ancestral de maíz fermentado con sabor agridulce. Herencia indígena de los llanos orientales.',
          image: 'https://www.laylita.com/recetas/wp-content/uploads/2021/03/Chicha-de-arroz-683x1024.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Agua de panela con limón',
          description: 'Panela disuelta en agua fría con limón. Hidratante perfecta para el calor llanero, energía instantánea.',
          image: 'https://th.bing.com/th/id/R.2d492561e00562f0135fb58c3f6bdc8d?rik=uhXp%2bJzMsKC5TA&riu=http%3a%2f%2fwww.agropanela.com%2fwp-content%2fuploads%2f2018%2f02%2f2017%2f09%2flimonada-1200x675.jpg&ehk=QsYii0lIz83n5rBfnIgXquXWrOb8JNkhQKSyXTH%2fqdU%3d&risl=&pid=ImgRaw&r=0',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Jugo de corozo llanero',
          description: 'Jugo de la fruta silvestre del llano, color naranja intenso y sabor tropical único.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/12/Jugo-de-corozo-receta-colombiana.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Ñeque (aguardiente casero)',
          description: 'Licor artesanal de caña de azúcar destilado en alambiques. Fuerte y tradicional de las fiestas llaneras.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/02/aguardiente-preparado-de-hierbas-casero-1597-1.gif',
          price: '$8.000 - $15.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe de leche llanera',
          description: 'Dulce de leche hecho con leche fresca de ganado llanero. Textura cremosa y sabor auténtico de los hatos.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.fZ6ihGyPn2tGKvFHJPj3ogHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$10.000 - $18.000 COP'
        },
        {
          name: 'Dulce de icaco',
          description: 'Fruta silvestre del llano cocida en almíbar de panela. Sabor único y dulce tradicional llanero.',
          image: 'https://imagedelivery.net/EQ9J4E81YII5qTansvaICQ/e621e67b-5a02-42d5-f71e-df1e65267200/normal',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Caspiroleta llanera',
          description: 'Bebida-postre de leche, aguardiente, canela y huevo batido. Cremosa y reconfortante, típica de celebraciones.',
          image: 'https://colanta.com/sabe-mas/wp-content/uploads/2019/01/Caspiroleta-1.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Quesillo llanero',
          description: 'Postre cremoso de leche cuajada con melado de panela. Textura suave como flan, sabor tradicional.',
          image: 'https://cdn0.recetasgratis.net/es/posts/7/1/3/quesillo_venezolano_77317_2_orig.jpg',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Cocadas de leche',
          description: 'Dulce de coco rallado con leche llanera y panela. Doradas y crujientes, postre típico de fiestas.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.4dLmGoZBlqM-lgWAdDoe_AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Dulce de papaya verde',
          description: 'Papaya verde cocida en almíbar espeso de panela. Tradicional de los llanos, sabor caramelizado.',
          image: 'https://cielitorosado.com/wp-content/uploads/2022/08/DULCE-DE-PAPAYA-sm.jpg',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },

    hotels: [
      {
        name: 'Hotel Campestre Apiay',
        category: '4 estrellas',
        location: 'Villavicencio',
        price: '$280.000 COP/noche',
        promo: 'Tour llanero incluido',
        description: 'Hotel campestre con ambiente llanero y piscinas.',
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/33181868.jpg?k=b90f094b4539842021adc5f0ad07b2dba599d729f2993cee278a0ac67f8c4947&s=450x450',
        amenities: ['Piscinas', 'Restaurante llanero', 'Cabalgatas', 'Shows joropo', 'Zonas verdes'],
        rating: 4.5
      },
      {
        name: 'Hato La Aurora',
        category: 'Eco-hato',
        location: 'San Martín',
        price: '$350.000 COP/noche',
        promo: 'Experiencia llanera completa',
        description: 'Hato working con actividades ganaderas auténticas.',
        image: 'https://hatolaaurora.com/wp-content/uploads/2023/08/hatolaaurora-alojamiento-2.webp',
        amenities: ['Actividades ganaderas', 'Cabalgatas', 'Pesca', 'Shows', 'Todo incluido'],
        rating: 4.8
      },
      { name: 'Hotel El Ejecutivo Villavicencio', 
        category: '4 estrellas', 
        location: 'Villavicencio', 
        price: '$200.000 COP/noche', 
        promo: 'Desayuno llanero incluido', 
        description: 'Hotel moderno en Villavicencio, puerta de los Llanos Orientales.', 
        image: 'https://mejoreszonas.com/wp-content/uploads/2020/12/GHL-Hotel-Grand-Villavicencio.jpg', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Aire', 'Parqueadero'], 
        rating: 4.3 
      },
      { name: 'Posada Caño Cristales Base', 
        category: 'Lodge', 
        location: 'La Macarena', 
        price: '$280.000 COP/noche', 
        promo: 'Paquete Caño Cristales', 
        description: 'Lodge en La Macarena, punto de partida para explorar Caño Cristales.', 
        image: 'https://awake.travel/storage/courses/1566427907803447.jpg', 
        amenities: ['Tours Caño Cristales', 'Alimentación', 'WiFi', 'Guías nativos', 'Parqueo'], 
        rating: 4.6 
      },
      { name: 'Hotel Villavicencio Plaza', 
        category: '3 estrellas', 
        location: 'Villavicencio', 
        price: '$150.000 COP/noche', 
        promo: 'Cerca al Bioparque', 
        description: 'Hotel confortable en el centro de Villavicencio con buenos accesos.', 
        image: 'https://images.trvl-media.com/hotels/9000000/8790000/8780600/8780509/bbf8a5fb_z.jpg', 
        amenities: ['WiFi', 'Restaurante', 'Piscina', 'Aire acondicionado', 'Parqueadero'], 
        rating: 4.1 
      },
      { name: 'Hostal Llanos & Selva', 
        category: 'Hostal', 
        location: 'Villavicencio', 
        price: '$95.000 COP/noche', 
        promo: 'Tour llano gratis', 
        description: 'Hostal para aventureros con ambiente llanero auténtico.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/53/80/9a/entre-el-llano-y-la-selva.jpg?w=700&h=-1&s=1', 
        amenities: ['WiFi', 'Cocina compartida', 'Piscina', 'Tours', 'Parqueadero'], 
        rating: 4.1 
      },
    ],

    touristSites: [
      {
        name: 'Caño Cristales',
        description: 'Apodado "el río más hermoso del mundo" y "el río de los cinco colores", Caño Cristales es un fenómeno natural único ubicado en la Sierra de la Macarena. Entre julio y noviembre, cuando las condiciones climáticas son perfectas, la Macarenia clavigera (planta acuática endémica que solo crece aquí) pinta el lecho del río en colores imposibles: rojo intenso, amarillo brillante, verde esmeralda, azul turquesa y negro profundo, creando un arcoíris líquido que parece obra de fantasía. El río fluye sobre formaciones rocosas de millones de años, formando pozos cristalinos donde nadar rodeado de colores, cascadas pequeñas, y un paisaje de selva virgen que rodea todo. El acceso requiere vuelo a La Macarena, luego jeep y caminata, haciendo del viaje una aventura completa. Es experiencia de una sola vez en la vida.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.6xkXaaqkf8gVrBMLpauQmwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Temporada julio-noviembre, tours 7:00 AM - 3:00 PM',
        price: 'Paquete 4 días desde $1.200.000-$1.500.000 COP',
        duration: '4 días / 3 noches mínimo',
        highlights: [
          'Macarenia clavigera tiñendo el río de rojo, amarillo, verde, azul y negro',
          'Piscina del Turista y Los Ochos: pozos naturales para nadar',
          'Caminata por selva virgen de la Sierra de la Macarena',
          'Fenómeno natural exclusivo de Colombia, inexistente en otro lugar'
        ],
        tips: [
          'Reserva con 2-3 meses de anticipación, cupos limitados por conservación',
          'Solo en temporada julio-noviembre, fuera de eso no hay colores',
          'Prohibido bloqueador solar y repelente químico, afecta la Macarenia',
          'Excelente condición física necesaria, caminatas largas bajo sol intenso'
        ]
      },
      {
        name: 'Bioparque Los Ocarros',
        description: 'Centro de conservación y rescate de fauna llanera y amazónica ubicado en Villavicencio, hogar de más de 200 animales de 56 especies, muchos rescatados del tráfico ilegal o huérfanos. Recorrer el bioparque es viaje educativo por la biodiversidad de los Llanos Orientales: ver caimanes llaneros tomando sol, dantas (tapires) comiendo frutas, tortugas morrocoy gigantes, micos maiceros saltando, guacamayas escarlata volando, osos hormigueros con sus lenguas larguísimas, y el impresionante jaguar americano. El aviario permite caminar entre aves en libertad: garzas, ibis, tucanes, paujiles. Hay serpentario con anacondas, boas y cascabeles. El bioparque educa sobre conservación, rescate de fauna, y la importancia de no comprar animales silvestres como mascotas. Ideal para familias.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/5d/fd/fd/caption.jpg?w=1200&h=-1&s=1',
        hours: 'Martes-domingo 9:00 AM - 5:00 PM (lunes cerrado)',
        price: '$18.000 COP adultos, $12.000 niños',
        duration: '2-3 horas',
        highlights: [
          'Más de 200 animales rescatados: jaguares, dantas, caimanes, guacamayas',
          'Aviario walk-through donde caminas entre aves en libertad',
          'Charlas educativas sobre rescate de fauna y tráfico ilegal',
          'Serpentario con anacondas, boas y serpientes venenosas'
        ],
        tips: [
          'Llega temprano en la mañana, animales más activos con clima fresco',
          'Usa sombrero y bloqueador, mucha exposición al sol',
          'No alimentes a los animales, aunque se acerquen a las rejas',
          'Pregunta por horarios de alimentación, es el mejor momento para verlos'
        ]
      },
      {
        name: 'Catama',
        description: 'Balneario natural ubicado a 30 minutos de Villavicencio donde el río forma toboganes naturales de roca pulida por milenios, piscinas color turquesa, cascadas pequeñas y jacuzzis naturales creados por remolinos. El agua baja fría y cristalina desde las montañas, perfecta para refrescarse del calor llanero. Los toboganes de piedra permiten deslizarse a velocidad sintiendo la adrenalina, mientras que las pozas más tranquilas invitan a flotar contemplando el paisaje de montañas verdes. Hay zonas poco profundas para niños y pozos más profundos para nadar. El entorno es naturaleza pura: aves cantando, mariposas revoloteando, y vegetación tropical rodeando el río. Es escape perfecto de Villavicencio para pasar día completo en familia o amigos.',
        image: 'https://th.bing.com/th/id/R.e415cd1621f9612eeded83e131e02dcf?rik=QMG3j81FSE17zw&pid=ImgRaw&r=0',
        hours: 'Todos los días 8:00 AM - 5:00 PM',
        price: '$12.000-$15.000 COP entrada',
        duration: '3-4 horas',
        highlights: [
          'Toboganes naturales de roca para deslizarse a toda velocidad',
          'Piscinas naturales color turquesa cristalino y frío',
          'Jacuzzis naturales formados por remolinos del río',
          'Entorno de montañas verdes y vegetación tropical'
        ],
        tips: [
          'Lleva traje de baño puesto bajo la ropa para entrar rápido',
          'Zapatos acuáticos recomendados, rocas pueden ser resbalosas',
          'Lleva tu propia comida y bebidas, opciones limitadas en el sitio',
          'Evita fines de semana largos, se llena de gente de Villavicencio'
        ]
      },
      {
        name: 'Parque Las Malocas',
        description: 'Parque temático y centro cultural en Villavicencio que celebra la cultura llanera en todas sus expresiones. El parque replica una maloca tradicional llanera gigante donde se realizan shows de joropo con bailarines profesionales zapateando al ritmo del arpa, cuatro y maracas. Hay museo de la cultura llanera exhibiendo monturas antiguas, aperos de trabajo, instrumentos musicales, y fotografías históricas de la vida en el llano. El restaurante sirve mamona (ternera asada a la brasa) en su versión más auténtica, acompañada de yuca, plátano y ají llanero. Fines de semana hay festivales con grupos de joropo en vivo, competencias de coleo (deporte llanero de voltear toros desde el caballo), y mercado artesanal vendiendo sombreros, alpargatas, chinchorros y artesanías. Es inmersión completa en el alma llanera.',
        image: 'https://3.bp.blogspot.com/-hKIjOO0Db_I/WbagOfTGMQI/AAAAAAAAA1U/xc-I3Pr0VzAhNPAVsgY11fPK1AodVPfoQCLcBGAs/w1200-h630-p-k-no-nu/parque-malocas-vuelo-secreto.jpg',
        hours: 'Miércoles-domingo 10:00 AM - 8:00 PM',
        price: 'Entrada $15.000 COP, show joropo adicional',
        duration: '2-3 horas',
        highlights: [
          'Shows de joropo profesional con arpa, cuatro, maracas y zapateo',
          'Museo de cultura llanera con objetos históricos y tradiciones',
          'Mamona auténtica asada a la brasa estilo llanero',
          'Festivales de fin de semana con coleo y música en vivo'
        ],
        tips: [
          'Visita en fin de semana para festivales y coleo en vivo',
          'Reserva mesa para almuerzo, la mamona es muy popular',
          'Compra artesanías llaneras directas a artesanos en el mercado',
          'Pregunta por clases de joropo, algunos días ofrecen talleres gratuitos'
        ]
      },
      {
        name: 'Hato Ganadero Auténtico',
        description: 'Experiencia de inmersión en un hato ganadero tradicional de los Llanos Orientales, donde se vive el trabajo del llanero desde el amanecer hasta el anochecer. El día comienza con el ordeño manual de las vacas mientras amanece sobre la sabana infinita, seguido de desayuno campesino con arepa, queso fresco, carne asada y café recién colado. Luego viene la faena: cabalgata para arrear ganado, trabajo de cerca marcando terneros, y si hay suerte presenciar un coleo (llanero persigue toro a caballo y lo voltea por la cola). Al mediodía se come mamona asada en vara sobre brasas de leña. La tarde incluye pesca de cachama y bagre en caños, avistamiento de venados, chigüiros (capibaras), garzas y corocoras. La noche termina con joropo alrededor del fogón mientras el llanero cuenta historias.',
        image: 'https://revistalacampina.mx/wp-content/uploads/2018/11/hato.jpg',
        hours: 'Estadías 2-3 días (desde llegada hasta salida)',
        price: '$400.000-$600.000 COP por persona todo incluido',
        duration: '2-3 días recomendados',
        highlights: [
          'Ordeño al amanecer y faena ganadera con llaneros auténticos',
          'Cabalgata por sabanas infinitas arrear ganado',
          'Coleo en vivo: llanero voltea toro desde el caballo',
          'Mamona asada en vara sobre brasas, noche de joropo y cuentos'
        ],
        tips: [
          'Lleva ropa cómoda que pueda ensuciarse, trabajo de campo es real',
          'Botas o zapatos cerrados para montar a caballo',
          'Protección solar extrema, el sol llanero quema sin piedad',
          'Actitud abierta para aprender, los llaneros son maestros generosos'
        ]
      },
      {
        name: 'Río Guatiquía',
        description: 'Río cristalino que baja de la Cordillera Oriental atravesando paisajes de montaña, selva y llano antes de desembocar en el Meta. Sus aguas transparentes permiten ver el fondo rocoso y los peces nadando. El río ofrece múltiples actividades: rafting de rápidos nivel II-III para principiantes y familias en tramos como El Cangrejo, tubing (descenso en llanta inflable) relajado flotando en corrientes suaves, kayak por sectores tranquilos, y pesca deportiva de bocachico, bagre y mojarra. Las orillas están rodeadas de vegetación tropical con micos, aves y mariposas. Hay sectores con balnearios naturales, cascadas pequeñas, y pozos profundos para saltar. Empresas de turismo de aventura ofrecen paquetes completos con equipo, guías y transporte desde Villavicencio.',
        image: 'https://riosdelplaneta.com/wp-content/uploads/2017/12/r%C3%ADo-Guatiqu%C3%ADa-5-1024x768.jpg',
        hours: 'Tours de rafting 8:00 AM - 4:00 PM',
        price: 'Rafting $80.000-$150.000 COP, tubing $50.000 COP',
        duration: 'Medio día (4-5 horas)',
        highlights: [
          'Rafting rápidos nivel II-III aptos para principiantes y familias',
          'Aguas cristalinas donde se ve el fondo y los peces',
          'Tubing relajado flotando en llanta por corrientes suaves',
          'Balnearios naturales con cascadas y pozos para saltar'
        ],
        tips: [
          'Época de aguas altas (abril-noviembre) mejor para rafting',
          'Lleva muda de ropa completa en bolsa impermeable',
          'Contrata operadores certificados, la seguridad es primero',
          'Protector solar waterproof, estarás mojado y bajo sol todo el tiempo'
        ]
      },
      {
        name: 'Puerto López',
        description: 'Pueblo llanero auténtico a orillas del río Meta, conocido como la "Perla del Manacacías" y capital ganadera de Colombia. Caminar por sus calles polvorientas es viajar en el tiempo: vaqueros montados en caballos, tiendas vendiendo aperos y monturas, cantinas donde suena joropo desde la mañana, y el mercado ganadero más importante de la región. Cada domingo hay feria donde se compran y venden miles de reses. El malecón sobre el río Meta ofrece atardeceres espectaculares cuando el sol tiñe el agua de naranja y los pescadores regresan con la captura del día. Restaurantes sirven mamona, pescado frito de río, y hayacas (tamales llaneros). Hay tours en lancha por el río Meta, pesca deportiva, y visitas a hatos cercanos. Puerto López es llano auténtico sin filtros turísticos.',
        image: 'https://turismo.encolombia.com/wp-content/uploads/2025/01/Puerto-Lopez-Meta.jpg',
        hours: 'Pueblo 24/7, mejor visita domingos (feria ganadera)',
        price: 'Acceso gratuito, tours desde $50.000 COP',
        duration: 'Día completo',
        highlights: [
          'Feria ganadera dominical, la más grande de la región',
          'Malecón sobre el río Meta con atardeceres espectaculares',
          'Cultura llanera 100% auténtica sin turismo masivo',
          'Tours en lancha por el río Meta y pesca deportiva'
        ],
        tips: [
          'Visita domingo para ver la feria ganadera en plena acción',
          'Prueba las hayacas (tamales llaneros) en el mercado',
          'Lleva efectivo, no todos los lugares aceptan tarjetas',
          'Contrata tour de pesca, el río Meta es excelente para bagre y cachama'
        ]
      },
      {
        name: 'Avistamiento de Corocoras',
        description: 'Experiencia única de observar miles de corocoras (ibis escarlata), el ave símbolo de los Llanos Orientales, cuando regresan a sus dormideros al atardecer. Entre las 5:00 y 6:00 PM, el cielo se llena de parvadas de estas aves rojas brillantes volando en formación desde sus sitios de alimentación hacia los árboles donde pasarán la noche. El contraste del rojo intenso de las corocoras contra el cielo naranja del atardecer llanero es espectáculo natural inolvidable. Los mejores puntos están en humedales y caños cerca de Puerto López y Restrepo. Guías locales conocen los sitios exactos según la temporada. Además de corocoras se observan garzas blancas, patos silvestres, águilas pescadoras, y con suerte gabanes (cigüeñas gigantes).',
        image: 'https://i.pinimg.com/originals/4c/c0/7e/4cc07e41c51aad344e8fba38ab562aac.jpg',
        hours: 'Atardecer 5:00 PM - 6:30 PM (mejor momento)',
        price: 'Tour $80.000-$150.000 COP con guía',
        duration: '2-3 horas',
        highlights: [
          'Miles de corocoras rojas volando al atardecer hacia sus dormideros',
          'Espectáculo visual del rojo intenso contra cielo naranja',
          'Avistamiento de otras aves: garzas, patos, águilas, gabanes',
          'Atardeceres llaneros con horizontes infinitos de colores'
        ],
        tips: [
          'Llega 30 minutos antes del atardecer para ubicarte',
          'Binoculares esenciales, las aves vuelan a altura variable',
          'Cámara con buen zoom y muchas fotos, el momento es breve',
          'Repelente de mosquitos, estarás cerca de humedales al atardecer'
        ]
      },
      {
        name: 'Termales del Oasis de La Macarena',
        description: 'Aguas termales naturales que brotan a 40°C en medio de la selva de la Sierra de la Macarena, creando piscinas naturales humeantes rodeadas de vegetación tropical exuberante. Después de las caminatas intensas visitando Caño Cristales, sumergirse en estas termas es recuperación perfecta para músculos cansados. El agua contiene minerales con propiedades terapéuticas que alivian dolores y relajan. Las pozas naturales están escondidas en la selva, accesibles por sendero corto desde La Macarena. El entorno es mágico: vapor elevándose entre árboles, sonidos de la selva (pájaros, monos, ranas), y la sensación de estar en spa natural en medio de la nada. Mejor momento es tarde/noche cuando el ambiente está más fresco y el contraste con el agua caliente es mayor.',
        image: 'https://www.parquesnacionales.gov.co/wp-content/uploads/2024/02/Cano-cristales-Macarena-Martin-Cicuamia-2048x1107.jpg',
        hours: '7:00 AM - 8:00 PM todos los días',
        price: '$20.000-$30.000 COP entrada',
        duration: '1-2 horas',
        highlights: [
          'Aguas termales 40°C brotando en medio de la selva',
          'Propiedades terapéuticas para músculos después de caminatas',
          'Entorno de selva tropical con sonidos de fauna nocturna',
          'Perfecto complemento después de visitar Caño Cristales'
        ],
        tips: [
          'Visita al final del día después de Caño Cristales',
          'Lleva toalla y ropa de cambio',
          'Hidratación constante, el calor del agua deshidrata',
          'Mejor ir de noche para ambiente más íntimo y místico'
        ]
      },
      {
        name: 'Mirador La Piedra del Amor',
        description: 'Mirador natural ubicado en lo alto de una formación rocosa en la vía Villavicencio-Restrepo, ofreciendo vista panorámica de 270° sobre los Llanos Orientales. Desde aquí se aprecia la inmensidad de la sabana extendiéndose hasta donde alcanza la vista, sin montañas que interrumpan el horizonte perfectamente plano. En días despejados se ven ríos serpenteando como cintas plateadas, hatos ganaderos con puntos blancos (vacas pastando), y pueblos diminutos a la distancia. La piedra tiene forma de corazón natural (de ahí el nombre) y se ha vuelto punto obligado para fotos. Hay zona de camping, venta de comida llanera, y artesanías. Atardeceres aquí son legendarios: el sol hundiéndose en el llano infinito pintando el cielo de naranjas, rosas y púrpuras mientras el horizonte se funde con la tierra.',
        image: 'https://www.viveelmeta.com/wp-content/uploads/2019/04/la-piedra-del-amor-1-768x444.jpg',
        hours: '6:00 AM - 7:00 PM todos los días',
        price: '$5.000 COP estacionamiento',
        duration: '1-2 horas',
        highlights: [
          'Vista panorámica 270° de los Llanos Orientales infinitos',
          'Formación rocosa natural en forma de corazón',
          'Atardeceres espectaculares sobre el horizonte plano',
          'Venta de artesanías y comida llanera tradicional'
        ],
        tips: [
          'Visita al atardecer para las mejores vistas y fotos',
          'Lleva chaqueta, viento fuerte en la cima',
          'Cuidado con el borde, no hay barandas en algunos puntos',
          'Compra artesanías llaneras: sombreros, chinchorros, mochilas'
        ]
      }
    ]
  },

  // Magdalena
  'Magdalena': {
    name: 'Magdalena',
    region: 'Magdalena',
    description: 'Parque Tayrona y Sierra Nevada.',
    price: 'Desde $490.000 COP',
    image: 'https://tse2.mm.bing.net/th/id/OIP.KKr4yRQiuxbeEpw9pnsM-AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb3Ue1IRpRoSgvkvQL0zgwCdebYlF1fq08AA&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUxVO1WE0g-zstWrmctFfk_rHro8CLXrSDcg&s',
      'https://www.triviantes.com/wp-content/uploads/2022/10/Departamento-Magdalena-12.jpg',
    ],
    highlights: ['Santa Marta', 'Tayrona', 'Ciudad Perdida', 'Minca'],

    detailedInfo: {
      history: 'Magdalena es donde la majestuosa Sierra Nevada de Santa Marta, la montaña costera más alta del mundo, desciende abruptamente hasta las playas caribeñas del Parque Nacional Natural Tayrona, creando un paisaje único en el planeta. Santa Marta, fundada en 1525, es la ciudad más antigua de Colombia y de Sudamérica, testigo de la historia colonial y del último suspiro del Libertador Simón Bolívar en la Quinta de San Pedro Alejandrino. El Parque Tayrona ofrece playas de postal donde la selva tropical se encuentra con el mar: Cabo San Juan, La Piscina, Arrecifes, playas donde las olas rompen contra rocas gigantes y la arena dorada contrasta con el verde intenso de la vegetación. Escondida en la Sierra Nevada, Ciudad Perdida (Teyuna) es un tesoro arqueológico construido por los Tayronas 650 años antes que Machu Picchu, accesible solo a través de un trekking de 4-5 días que atraviesa ríos, selva densa y territorios indígenas Kogui, Arhuaco, Wiwa y Kankuamo. Minca, pueblo de montaña a 650 msnm, ofrece cascadas, café orgánico y avistamiento de aves. El Magdalena es también biodiversidad única: desde el piso térmico cálido del Caribe hasta los picos nevados de 5,775 metros, pasando por todos los ecosistemas imaginables en apenas 40 kilómetros de distancia.',
      climate: 'Tropical cálido en costa (28-32°C), templado en montaña (Minca 18-24°C), frío en picos nevados',
      bestTime: 'Diciembre-marzo (seco); junio-agosto (bueno); evitar octubre-noviembre (lluvias)',
      population: '1.3 millones de habitantes'
    },

    tourPlans: [
      {
        name: 'Tayrona Mágico',
        duration: '3 días / 2 noches',
        price: '$620.000 COP',
        description: 'Acampa en las playas más hermosas del Caribe colombiano en el Parque Tayrona.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.28JLgYFt8vTRSnfuBjxrTgHaE6?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Camping/hamacas', 'Alimentación', 'Guía', 'Entrada parque', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada al Paraíso',
            activities: [
              'Salida de Santa Marta',
              'Entrada al Parque Tayrona',
              'Caminata a Cabo San Juan',
              'Instalación en hamacas',
              'Tarde en playa',
              'Cena bajo estrellas'
            ]
          },
          {
            day: 2,
            title: 'Explora Tayrona',
            activities: [
              'Amanecer en la playa',
              'Caminata a Pueblito (ruinas)',
              'Snorkeling',
              'La Piscina natural',
              'Atardecer',
              'Fogata nocturna'
            ]
          },
          {
            day: 3,
            title: 'Última Mañana',
            activities: [
              'Baño matutino',
              'Desayuno caribeño',
              'Caminata de regreso',
              'Salida del parque',
              'Regreso a Santa Marta'
            ]
          }
        ]
      },
      {
        name: 'Ciudad Perdida - Trekking',
        duration: '5 días / 4 noches',
        price: '$1.450.000 COP',
        description: 'Trekking a la ciudad precolombina de la Sierra Nevada, anterior a Machu Picchu.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.Con9K-WoXfXJU2VFFjxdZwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Guías indígenas', 'Camping', 'Alimentación completa', 'Mulas carga', 'Seguro'],
        itinerary: [
          {
            day: 1,
            title: 'Inicio del Trekking',
            activities: [
              'Salida de Santa Marta 8am',
              'Inicio caminata 16km',
              'Campamento Adán',
              'Río y cascadas',
              'Cena comunitaria'
            ]
          },
          {
            day: 2,
            title: 'Adentrándose en la Sierra',
            activities: [
              'Caminata 12km',
              'Cruces de río',
              'Campamento Mumake',
              'Charla con indígenas Wiwa'
            ]
          },
          {
            day: 3,
            title: 'Ciudad Perdida',
            activities: [
              'Madrugada: 1,200 escalones',
              'Llegada a Ciudad Perdida',
              'Exploración terrazas ancestrales',
              'Historia Tayrona',
              'Regreso a campamento'
            ]
          },
          {
            day: 4,
            title: 'Regreso',
            activities: [
              'Inicio descenso',
              'Campamento intermedio',
              'Baño en río',
              'Descanso'
            ]
          },
          {
            day: 5,
            title: 'Último Día',
            activities: [
              'Última caminata',
              'Almuerzo en Mamey',
              'Regreso a Santa Marta',
              'Celebración'
            ]
          }
        ]
      },
      {
        name: 'Minca Café y Cascadas',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Descubre el pueblo cafetero de montaña con cascadas cristalinas y aves exóticas.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.vAJzoCz2gpQLb5bR-odR0gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Hotel ecológico', 'Desayunos', 'Tour café', 'Cascadas', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Minca',
            activities: [
              'Santa Marta - Minca (45 min)',
              'Finca cafetera orgánica',
              'Proceso del café',
              'Cascada Marinka (baño)',
              'Avistamiento aves',
              'Noche montaña'
            ]
          },
          {
            day: 2,
            title: 'Cascadas y Naturaleza',
            activities: [
              'Cascadas de Minca',
              'Pozo Azul',
              'Caminata ecológica',
              'Almuerzo orgánico',
              'Regreso Santa Marta'
            ]
          }
        ]
      },
      {
        name: 'Playa Palomino Relax',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Playa virgen entre Tayrona y La Guajira, tubing en río y hammock bajo palmeras.',
        image: 'https://res.cloudinary.com/worldpackers/image/upload/c_limit,f_auto,q_auto,w_1140/yw45gwfyse4rd3v045ev',
        includes: ['Hostel playa', 'Desayunos', 'Tubing río', 'Kayak', 'Hammock'],
        itinerary: [
          {
            day: 1,
            title: 'Playa Paradisíaca',
            activities: [
              'Llegada Palomino',
              'Playa virgen',
              'Tubing río Palomino (1 hora)',
              'Kitesurf (opcional)',
              'Hammock entre palmeras',
              'Atardecer caribeño'
            ]
          },
          {
            day: 2,
            title: 'Relax Total',
            activities: [
              'Yoga en playa',
              'Kayak en río',
              'Última playa',
              'Regreso'
            ]
          }
        ]
      },
      {
        name: 'Santa Marta Histórica',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Conoce la ciudad más antigua de Colombia y el lugar donde murió Simón Bolívar.',
        image: 'https://www.santamarta.gov.co/sites/default/files/g176.png?fid=10346',
        includes: ['Transporte', 'Guía histórico', 'Entradas', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Santa Marta Colonial',
            activities: [
              'Centro Histórico',
              'Catedral Basílica (tumba de Rodrigo de Bastidas)',
              'Quinta de San Pedro Alejandrino (muerte de Bolívar)',
              'Museo del Oro Tayrona',
              'Malecón',
              'Almuerzo típico',
              'Rodadero (playa urbana)'
            ]
          }
        ]
      },
      {
        name: 'Snorkel en Taganga',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Snorkel en el pueblo de pescadores de Taganga, arrecifes coloridos y vida marina.',
        image: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/63000/63273-Taganga-Beach.jpg',
        includes: ['Transporte', 'Equipo snorkel', 'Bote', 'Almuerzo pescado', 'Instructor'],
        itinerary: [
          {
            day: 1,
            title: 'Día Marino',
            activities: [
              'Salida Taganga',
              'Playa Grande en bote',
              'Snorkel (corales, peces tropicales)',
              'Granate Bay',
              'Almuerzo pescado fresco',
              'Taganga pueblo',
              'Regreso Santa Marta'
            ]
          }
        ]
      }
    ],

    restaurants: [
      {
        name: 'Ouzo',
        type: 'Mariscos mediterráneos',
        priceRange: 'Desde $40.000 hasta $200.000 COP',
        description: 'Restaurante frente al mar con cocina mediterránea y mariscos frescos.',
        image: 'https://es.greekreporter.com/wp-content/uploads/sites/2/2021/02/Restaurante-Ouzo.jpg',
        specialties: ['Langostinos al ajillo', 'Pulpo a la parrilla', 'Pescado mediterráneo'],
        rating: 4.7
      },
      {
        name: 'Lulo Café Bar',
        type: 'Fusión caribeña',
        priceRange: 'Desde $40.000 hasta $200.000 COP',
        description: 'Ambiente bohemio con cocina fusión y música en vivo.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.gnCIG43qe4cQnXh-JusR-gHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        specialties: ['Ceviche caribeño', 'Cazuela de mariscos', 'Arroz de coco'],
        rating: 4.6
      }
    ],

    gastronomy: {
      description: 'La gastronomía samaria combina influencias caribeñas, indígenas y españolas con productos del mar y la sierra.',
      typicalDishes: [
        {
          name: 'Cayeye',
          description: 'Plátano verde cocido y machacado con queso costeño y hogao.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.MJlFOq3ItEORR9IlgnPh9gHaDW?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$12.000 - $20.000 COP'
        },
        {
          name: 'Arroz con Chipi Chipi',
          description: 'Arroz caldoso con chipi chipi (molusco pequeño) y leche de coco.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/10/arroz-con-chipi-chipi-colombia-1024x576.jpg',
          price: '$22.000 - $35.000 COP'
        },
        {
          name: 'Pescado Frito con Patacón',
          description: 'Pargo rojo frito entero con patacones, arroz de coco y ensalada.',
          image: 'https://thumbs.dreamstime.com/b/pescado-frito-con-ensalada-y-patacones-sobre-fondo-azul-espacio-de-copia-en-placa-negra-madera-218336908.jpg',
          price: '$30.000 - $45.000 COP'
        },
        {
          name: 'Sancocho de Bocachico',
          description: 'Sopa de pescado bocachico con yuca, ñame y plátano.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/12/Sancocho-de-Bocachico-receta-colombiana.jpg',
          price: '$18.000 - $28.000 COP'
        },
        {
          name: 'Posta Negra Cartagenera',
          description: 'Carne de res en salsa oscura dulce con panela y especias.',
          image: 'https://www.elespectador.com/resizer/v229ld9ReNu5UYBOdq8Vfsm-wwo=/920x613/filters:format(jpeg)/cloudfront-us-east-1.images.arcpublishing.com/elespectador/CYGXYLZ7GBAEHA5Y7I25Y7FH24.jpg',
          price: '$25.000 - $38.000 COP'
        }
      ],
      drinks: [
        {
          name: 'Limonada de coco',
          description: 'Limonada refrescante mezclada con leche de coco y hielo picado. Perfecta para el calor caribeño de Santa Marta.',
          image: 'https://i0.wp.com/www.pasionthermomix.co/wp-content/uploads/2022/05/captura-de-pantalla-2020-12-14-a-las-22-13-27_1.jpg?fit=1256%2C883&ssl=1',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Costeñita',
          description: 'Refresco gasificado emblemático del Caribe colombiano, sabor dulce y frutal. Tradición samaria desde 1950.',
          image: 'https://beertravellers.com.co/wp-content/uploads/2020/07/Captura-de-Pantalla-2020-07-25-a-las-12.34.19-p.-m.-1236x1536.png',
          price: '$2.500 - $4.000 COP'
        },
        {
          name: 'Agua de panela con limón',
          description: 'Bebida fría de panela disuelta con limón y hielo. Hidratante y energizante para el clima costero.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.DuA6rps8KecqwVPaOS2kjwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Jugo de corozo',
          description: 'Jugo de fruta tropical del Caribe, color naranja vibrante y sabor dulce-ácido. Rico en vitamina C.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.d4CCbtjbksa6DyLR91KdPgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Agua de coco natural',
          description: 'Coco frío recién cortado de las palmas del Caribe. Hidratación natural directa de la fruta.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.-sxt8KJqHJ_gmQ-wSuUY7wEsCd?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Tamarindo frío',
          description: 'Bebida de pulpa de tamarindo con agua y azúcar. Ácida y refrescante, típica de la costa.',
          image: 'https://img.freepik.com/fotos-premium/um-copo-de-suco-de-tamarindo-frio-cor-de-ambar-com-gelo-e-pedacos-de-tamarind-colocados-em-uma-mesa-em-uma-festa-popular_697211-30072.jpg',
          price: '$3.000 - $6.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cocadas blancas y negras',
          description: 'Dulce de coco rallado con panela (negra) o azúcar (blanca). Crujientes y dulces, icónicas del Caribe.',
          image: 'https://i0.wp.com/unacocinafeliz.com/wp-content/uploads/2022/07/Captura-de-Pantalla-2022-07-07-a-las-12.44.27.png?resize=876%2C378&ssl=1',
          price: '$2.000 - $5.000 COP c/u'
        },
        {
          name: 'Alegrías',
          description: 'Bolas de semillas de ajonjolí tostado con panela. Crujientes y energéticas, postre tradicional samario.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/11/Alegrias-receta-colombiana-1024x581.jpg',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Caballitos (enyucado)',
          description: 'Dulce de yuca rallada, coco, anís y queso, horneado. Textura densa y sabor tropical único.',
          image: 'https://elcocinerolatino.com/wp-content/uploads/2024/01/descubre-la-receta-autentica-del-enyucado-colombiano-768x431.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Enyucado samario',
          description: 'Pastel dulce de yuca con coco, queso y anís, horneado hasta dorar. Textura húmeda y sabor acaramelado.',
          image: 'https://2.bp.blogspot.com/-_iE8KCXinNk/VpY5JQQpT3I/AAAAAAAAR54/Wa5ziuaj9b4/s1600/Enyucado.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Dulce de papaya',
          description: 'Papaya verde cocida en almíbar de panela con canela. Transparente y dulce, postre tradicional costeño.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.78_mZhFX4phC2ZNHi88vaAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Arañitas de coco',
          description: 'Coco rallado mezclado con miel de panela formando figuras. Crujientes y dulces, artesanía comestible.',
          image: 'https://flavorverse.com/wp-content/uploads/2021/03/Aranitas-Puerto-Rican-Food.jpg',
          price: '$3.000 - $6.000 COP'
        }
      ]
    },

    hotels: [
      {
        name: 'Hotel Boutique Casa Carolina',
        category: '4 estrellas boutique',
        location: 'Centro Histórico Santa Marta',
        price: '$320.000 COP/noche',
        promo: '15% descuento + tour gratis',
        description: 'Hotel boutique en casa colonial restaurada.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/106358339.jpg?k=fd3a61fcdadfc15cc923f6756f022853276a258080aec74c2b4daf7c2088ee1b&o=&hp=1',
        amenities: ['Piscina rooftop', 'Bar', 'Desayuno gourmet', 'WiFi', 'Tours'],
        rating: 4.7
      },
      {
        name: 'Ecohabs Tayrona',
        category: 'Eco-lodge',
        location: 'Parque Tayrona',
        price: '$450.000 COP/noche',
        promo: 'Desayuno + guía incluido',
        description: 'Cabañas ecológicas dentro del Parque Tayrona.',
        image: 'https://globaluserfiles.com/media/121364_b9c5742e393004748d7d2e10ba193b854555929f.jpeg/v1/w_0,h_672/dji_0970.jpeg',
        amenities: ['Vista al mar', 'Restaurante', 'Playa privada', 'Ecoturismo', 'Hamacas'],
        rating: 4.8
      },
      {
        name: 'Casa Lola Luxury Collection',
        category: '5 estrellas boutique',
        location: 'Rodadero',
        price: '$580.000 COP/noche',
        promo: 'Spa 20% descuento',
        description: 'Boutique hotel de lujo frente a la playa del Rodadero.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.f3QbFfs78Bi3-Y2pj41IOwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Playa', 'Piscina infinity', 'Spa', 'Restaurante gourmet', 'Concierge'],
        rating: 4.9
      },
      {
        name: 'Teyuna Lodge Minca',
        category: 'Eco-lodge',
        location: 'Minca',
        price: '$200.000 COP/noche',
        promo: 'Trekking guiado incluido',
        description: 'Lodge de montaña en Minca con vistas a la Sierra Nevada y avistamiento de aves.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.P1mvK8_mVacwSM8ITdghEgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        amenities: ['Vista Sierra Nevada', 'Tours', 'Desayuno', 'WiFi', 'Hamacas'],
        rating: 4.7
      },
      {
        name: 'Hotel Tamacá Beach Resort',
        category: '4 estrellas',
        location: 'Rodadero, Santa Marta',
        price: '$350.000 COP/noche',
        promo: 'Todo incluido disponible',
        description: 'Resort de playa con acceso directo al Rodadero y piscinas con vista al mar.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/358381270.jpg?k=e273d9c9422409bcd88c550f0c12d5a45a6bd4cfbd5e59bf382feff4b72e36ae&o=&hp=1',
        amenities: ['Playa privada', 'Piscina', 'Restaurante', 'Spa', 'Actividades acuáticas'],
        rating: 4.5
      },
      {
        name: 'Hostal Taganga Village',
        category: 'Hostal',
        location: 'Taganga',
        price: '$90.000 COP/noche',
        promo: 'Equipo snorkel incluido',
        description: 'Hostal frente a la bahía de Taganga, perfecto para buceo y excursiones a Tayrona.',
        image: 'https://th.bing.com/th/id/R.6087a9034a1596f15aa851bc979a23df?rik=K21AGcYU9xELAA&pid=ImgRaw&r=0',
        amenities: ['Vista bahía', 'WiFi', 'Hamacas', 'Tours Tayrona', 'Snorkel'],
        rating: 4.4
      },
    ],

    touristSites: [
      {
        name: 'Parque Nacional Natural Tayrona',
        description: 'Uno de los parques naturales más espectaculares de Colombia donde la Sierra Nevada de Santa Marta, la montaña costera más alta del mundo, se encuentra con el mar Caribe creando playas de arena dorada rodeadas de selva tropical. Playas como Cabo San Juan, La Piscina, Arrecifes y Cañaveral ofrecen paisajes de postal con rocas gigantes, aguas cristalinas y biodiversidad única. El parque protege 15,000 hectáreas terrestres y 3,000 marinas con ecosistemas de manglar, coral, selva húmeda tropical y sitios arqueológicos Tayrona como Pueblito.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.3zfh3-Up0zPF3-HoFS89NAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Todos los días 8:00am-5:00pm (cierra febrero para regeneración)',
        price: '$64.500 COP extranjeros, $23.000 COP nacionales',
        duration: '1-3 días',
        highlights: [
          'Playas paradisíacas: Cabo San Juan, La Piscina, Arrecifes, Cañaveral',
          'Senderos de trekking por selva tropical con fauna silvestre',
          'Ruinas arqueológicas Tayrona en Pueblito (800 años de antigüedad)',
          'Ecosistemas diversos: manglares, arrecifes de coral, bosque húmedo'
        ],
        tips: [
          'No se permiten neveras ni bebidas alcohólicas, planifica tu alimentación',
          'Camping en Cabo San Juan o hamacas, reserva con anticipación en temporada alta',
          'No nades en Arrecifes, las corrientes son peligrosas (playa para admirar)',
          'Lleva efectivo, no hay cajeros ni datáfonos dentro del parque'
        ]
      },
      {
        name: 'Ciudad Perdida (Teyuna)',
        description: 'Joya arqueológica de la civilización Tayrona construida alrededor del año 800 d.C., 650 años antes que Machu Picchu, escondida en las profundidades de la Sierra Nevada a 1,200 metros de altitud. Accesible solo mediante trekking de 4-6 días atravesando selva densa, ríos caudalosos, territorios indígenas Kogui y Wiwa, y ascendiendo 1,200 escalones de piedra originales hasta las terrazas circulares donde vivieron hasta 8,000 personas. El sitio consta de 169 terrazas, caminos empedrados, canales y estructuras ceremoniales en medio de la montaña verde.',
        image: 'https://th.bing.com/th/id/R.e6fecc0849512c50701eb05d95f3d681?rik=2bOBqupV72sG2A&riu=http%3a%2f%2f4.bp.blogspot.com%2f-eOdF6Ag6ulc%2fTryRKvzpswI%2fAAAAAAAAAAM%2fQd9u0xoVwzQ%2fs1600%2fDSCN0916.JPG&ehk=VumhIxTMzc7NLDbF72Lx1lcLL1ySUQf6NY0SnF%2foiHY%3d&risl=&pid=ImgRaw&r=0',
        hours: 'Tours de 4-6 días, salidas diarias con agencias autorizadas',
        price: '$1.400.000-$1.650.000 COP tour completo',
        duration: '4-6 días trekking',
        highlights: [
          'Ciudad precolombina del 800 d.C., 650 años anterior a Machu Picchu',
          'Trekking de 4-6 días atravesando ríos, selva y comunidades indígenas',
          '169 terrazas circulares conectadas por escaleras de piedra originales',
          'Contacto con culturas indígenas Kogui, Wiwa, Arhuaco y Kankuamo'
        ],
        tips: [
          'Prepárate físicamente, caminarás 50-60km en terreno montañoso con humedad alta',
          'Solo agencias autorizadas pueden ingresar, reserva con 1-2 meses de anticipación',
          'Lleva mochila ligera, las mulas cargan equipaje pesado por costo adicional',
          'La mejor época es diciembre-marzo (menos lluvia), evita octubre-noviembre'
        ]
      },
      {
        name: 'Minca',
        description: 'Pueblo de montaña a 650 metros de altitud en la Sierra Nevada, rodeado de plantaciones de café orgánico, cacao y bosque de niebla, conocido como el paraíso de los observadores de aves con más de 300 especies. Las cascadas cristalinas como Marinka y Pozo Azul ofrecen baño refrescante después de caminatas por senderos ecológicos. El ambiente bohemio del pueblo combina con hostales ecológicos, restaurantes orgánicos y actividades como birdwatching, senderismo y tours a fincas cafeteras.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.iDkr2B3hymnxj1bzV_LsbgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Pueblo accesible 24/7, atracciones 8:00am-5:00pm',
        price: 'Tours cascadas $40.000-$80.000 COP, café $30.000 COP',
        duration: '1-2 días',
        highlights: [
          'Más de 300 especies de aves, paraíso para birdwatchers del mundo',
          'Cascadas de Marinka y Pozo Azul con piscinas naturales cristalinas',
          'Fincas de café orgánico y cacao con tours completos del proceso',
          'Clima templado de montaña (18-24°C) contrasta con calor de Santa Marta'
        ],
        tips: [
          'Lleva binoculares, el avistamiento de aves es excepcional al amanecer',
          'Hospédate al menos una noche para disfrutar el ritmo tranquilo del pueblo',
          'Lleva efectivo, los cajeros son limitados en el pueblo',
          'Prueba el café de Minca, cultivado localmente y tostado artesanalmente'
        ]
      },
      {
        name: 'Quinta de San Pedro Alejandrino',
        description: 'Hacienda histórica del siglo XVII donde Simón Bolívar, el Libertador de América, pasó sus últimos días y murió el 17 de diciembre de 1830 a los 47 años. La quinta conserva la habitación donde falleció, jardines coloniales con palmeras y árboles centenarios, museo bolivariano con pertenencias del Libertador, y el Altar de la Patria diseñado por el escultor Rodrigo Arenas Betancourt. Es santuario histórico nacional y lugar de peregrinación para quienes honran la memoria de Bolívar.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.2rJOlgCyFSHcm3HJZKfK-QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Mar-Dom 9:00am-4:30pm',
        price: '$18.000 COP adultos, $10.000 COP estudiantes',
        duration: '2-3 horas',
        highlights: [
          'Habitación original donde murió Simón Bolívar el 17 de diciembre de 1830',
          'Museo bolivariano con objetos personales, cartas y documentos históricos',
          'Altar de la Patria, monumento escultórico por Rodrigo Arenas Betancourt',
          'Jardines coloniales con flora tropical y arquitectura del siglo XVII'
        ],
        tips: [
          'Contrata guía incluido en la entrada para comprender la historia completa',
          'El museo tiene aire acondicionado, un alivio después del calor exterior',
          'Visita temprano (9:00am-11:00am) para evitar el calor del mediodía',
          'Combina con tour del centro histórico de Santa Marta'
        ]
      },
      {
        name: 'Cabo San Juan del Guía',
        description: 'La playa más icónica y fotografiada del Parque Tayrona, donde dos bahías de arena dorada se encuentran creando una península natural con palmeras, rocas gigantes y aguas turquesa. Es el punto final de las caminatas dentro del parque y ofrece camping en tiendas o hamacas bajo las estrellas caribeñas. El amanecer desde el mirador natural de la roca es un espectáculo que quita el aliento, con el sol emergiendo del mar mientras las aves marinas despiertan.',
        image: 'https://tse3.mm.bing.net/th/id/OIP.KGfH8eCCosj1eT-_Dg1LrgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: '24/7 dentro del Parque Tayrona',
        price: 'Incluido en entrada Tayrona, camping $50.000-$80.000 COP',
        duration: '1-2 noches camping',
        highlights: [
          'Playa icónica con dos bahías que forman península natural perfecta',
          'Camping frente al mar en hamacas o tiendas bajo estrellas caribeñas',
          'Mirador en roca para amaneceres espectaculares sobre el Caribe',
          'Snorkeling en aguas tranquilas con peces tropicales y tortugas'
        ],
        tips: [
          'Reserva camping con anticipación en temporada alta (dic-ene, jun-jul)',
          'Lleva linterna frontal, no hay electricidad en la zona de camping',
          'Protege tus pertenencias del agua y la arena, guarda en bolsas selladas',
          'El restaurante del camping tiene precios altos, considera llevar snacks'
        ]
      },
      {
        name: 'Pueblito (Chairama)',
        description: 'Sitio arqueológico Tayrona de 800 años de antigüedad dentro del Parque Tayrona, accesible mediante caminata empinada de 3-4 horas desde Cabo San Juan o desde el sector Calabazo. Las ruinas consisten en terrazas circulares de piedra, escaleras, caminos empedrados y estructuras habitacionales donde vivió una comunidad Tayrona de varios cientos de personas. Desde las alturas se obtienen vistas panorámicas del mar Caribe y la selva tropical, mientras el silencio del lugar transporta a tiempos precolombinos.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.iSl-RhXRB5fAEXiXLzlxlAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Dentro del horario del Parque Tayrona 8:00am-5:00pm',
        price: 'Incluido en entrada Tayrona, guía recomendado $50.000 COP',
        duration: '4-5 horas caminata ida y vuelta',
        highlights: [
          'Ruinas Tayrona de 800 años con terrazas circulares y caminos de piedra',
          'Caminata empinada por selva tropical con fauna y flora endémica',
          'Vistas panorámicas del Caribe y la Sierra Nevada desde las alturas',
          'Conexión con la cultura Tayrona ancestral en su territorio original'
        ],
        tips: [
          'La caminata es empinada y exigente, lleva agua abundante y snacks',
          'Contrata guía local, la historia del sitio es fascinante y fácil de perderse',
          'Usa repelente biodegradable, los mosquitos son activos en la selva',
          'Combina con playa el mismo día, el acceso desde Cabo San Juan es común'
        ]
      },
      {
        name: 'Taganga',
        description: 'Pueblo de pescadores tradicional transformado en destino de buceo y punto de partida para excursiones a Tayrona y Playa Grande. La bahía semicircular rodeada de cerros áridos contrasta con el azul profundo del mar. Pescadores artesanales llegan al amanecer con la pesca fresca, restaurantes sirven pescado del día, y escuelas de buceo ofrecen certificaciones PADI económicas. El atardecer desde el malecón, con botes mecidos por las olas, es ritual diario de locales y viajeros.',
        image: 'https://santamartaiscrazy.com/wp-content/uploads/2021/01/Taganga.jpg',
        hours: 'Pueblo accesible 24/7, tours 8:00am-5:00pm',
        price: 'Tours snorkel $60.000-$100.000 COP, buceo desde $180.000 COP',
        duration: 'Medio día-día completo',
        highlights: [
          'Pueblo de pescadores auténtico con botes coloridos y mercado de pescado',
          'Buceo y snorkel económico con certificaciones PADI desde $180.000 COP',
          'Punto de partida para Playa Grande y tours en bote a Tayrona',
          'Atardeceres espectaculares desde el malecón con ambiente relajado'
        ],
        tips: [
          'Llega temprano al mercado de pescado (6:00am-8:00am) para ver la pesca del día',
          'Los precios de restaurantes en el malecón son turísticos, busca locales en calles internas',
          'Para buceo económico, esta es la mejor opción en la región de Santa Marta',
          'Evita fines de semana largos cuando el pueblo se llena de turistas nacionales'
        ]
      },
      {
        name: 'Playa Cristal',
        description: 'Playa paradisíaca dentro del Parque Tayrona con aguas cristalinas color turquesa perfectas para snorkel, arena blanca y arrecifes de coral a pocos metros de la orilla. Accesible solo en bote desde Taganga o Santa Marta, la playa es pequeña y virgen, rodeada de selva tropical. Los arrecifes albergan peces tropicales de colores, estrellas de mar, erizos y ocasionalmente tortugas marinas. Es uno de los mejores puntos de snorkel en el Caribe colombiano por la visibilidad del agua.',
        image: 'https://www.planessantamarta.com.co/wp-content/uploads/2015/01/playa-cristal-santa-marta2.jpg',
        hours: 'Tours en bote 9:00am-4:00pm',
        price: '$80.000-$120.000 COP tour desde Taganga con snorkel',
        duration: '5-6 horas (incluye transporte)',
        highlights: [
          'Aguas cristalinas turquesa con visibilidad de 10+ metros para snorkel',
          'Arrecifes de coral a metros de la orilla con peces tropicales coloridos',
          'Playa virgen accesible solo en bote, poca afluencia de turistas',
          'Avistamiento de tortugas marinas, rayas y vida marina abundante'
        ],
        tips: [
          'Lleva tu propio equipo de snorkel si tienes, el alquiler puede ser limitado',
          'Usa bloqueador biodegradable para proteger los arrecifes de coral',
          'El tour incluye tiempo limitado (2-3 horas), aprovecha cada minuto en el agua',
          'No toques corales ni fauna marina, es área protegida del Parque Tayrona'
        ]
      },
      {
        name: 'El Rodadero',
        description: 'Playa urbana más popular de Santa Marta con bahía semicircular de 1.5km, arena dorada, aguas tranquilas ideales para familias, y malecón lleno de hoteles, restaurantes, heladerías y tiendas. Aunque es playa urbana y turística, ofrece servicios completos: alquiler de carpas, sillas, motos acuáticas, paseos en banana boat, y acceso al Acuario y Museo del Mar en la Isla El Morro. Los vendedores ambulantes ofrecen desde ceviche hasta artesanías mientras las gaviotas sobrevuelan buscando comida.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.hjiZcb1OCKtC2I1WFCOD8AHaFi?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Playa accesible 24/7, servicios 8:00am-6:00pm',
        price: 'Gratis playa, alquiler carpa $30.000 COP, actividades extra',
        duration: 'Medio día-día completo',
        highlights: [
          'Playa urbana con servicios completos: hoteles, restaurantes, actividades',
          'Aguas tranquilas perfectas para familias con niños',
          'Acuario del Rodadero en Isla El Morro con shows de delfines',
          'Vida nocturna con bares, discotecas y restaurantes frente al mar'
        ],
        tips: [
          'Llega temprano (8:00am-9:00am) para mejores spots de sombra bajo palmeras',
          'Negocia precios de carpas y sillas, los primeros que ofrecen suelen ser caros',
          'Cuidado con vendedores ambulantes insistentes, di "no gracias" firme',
          'Para comida económica, aléjate del malecón y busca restaurantes en calles internas'
        ]
      },
      {
        name: 'Cascadas de Marinka',
        description: 'Serie de cascadas cristalinas a 20 minutos caminando desde Minca, con piscinas naturales de agua fría proveniente de la Sierra Nevada perfectas para nadar después de la caminata. El sendero atraviesa plantaciones de café, cacao y banano, con vistas de montañas verdes y avistamiento frecuente de aves tropicales. Las cascadas principales tienen 25 metros de caída creando piscinas profundas donde locales y viajeros saltan desde rocas, mientras el sonido del agua y el aire fresco de montaña crean ambiente de tranquilidad total.',
        image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/0f/7e/24/fb.jpg',
        hours: 'Acceso libre 7:00am-5:00pm',
        price: '$15.000 COP entrada a la finca',
        duration: '3-4 horas (incluye caminata y baño)',
        highlights: [
          'Cascadas de 25m con piscinas naturales de agua cristalina y fría',
          'Caminata de 30 minutos por cafetales y plantaciones de cacao',
          'Saltos desde rocas para aventureros (5-8 metros de altura)',
          'Ambiente tranquilo rodeado de bosque de montaña y aves tropicales'
        ],
        tips: [
          'Lleva traje de baño y toalla, el agua está fría pero es refrescante',
          'Usa zapatos con buen agarre, las rocas cerca de la cascada son resbaladizas',
          'Visita entre semana para evitar multitudes de fin de semana',
          'Combina con visita a Pozo Azul (15 min más arriba) el mismo día'
        ]
      }
    ]
  },


  'Amazonas': {
    name: 'Amazonas',
    region: 'Amazonas',
    description: 'Selva virgen, biodiversidad única y culturas indígenas ancestrales.',
    price: 'Desde $850.000 COP',
    image: 'https://www.uniquecolombia.com/wp-content/uploads/2012/04/amazonas-colombia-rio.png',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Y0uUXRbDRINEdAhnVujBFD_dNBQ-X5ROiA&s',
      'https://colombia.travel/sites/default/files/styles/imagen_650x450_escala_y_recorte/public/destino/shutterstock_1119698741.jpg.webp?itok=oX0rK1Kb',
      'https://colombia.co/sites/default/files/marca-pais/media/images/reyna-victoria-amazonica.webp',
    ],
    highlights: ['Leticia', 'Río Amazonas', 'Comunidades indígenas', 'Isla de los Micos'],
    detailedInfo: {
      history: 'Amazonas es el pulmón verde de Colombia, el departamento que guarda los secretos más profundos de la selva tropical, donde el río Amazonas, el más caudaloso del mundo, marca la triple frontera con Brasil y Perú. Leticia, su capital, es una isla de civilización en medio de la inmensidad verde, accesible solo por avión o por semanas de navegación fluvial. Aquí la biodiversidad alcanza niveles asombrosos: miles de especies de plantas, cientos de aves, mamíferos como el jaguar y el delfín rosado, y más especies de peces de agua dulce que en todo el océano Atlántico. Las comunidades indígenas Tikuna, Huitoto, Yagua y decenas más mantienen vivas sus tradiciones ancestrales, su conocimiento milenario de plantas medicinales, sus rituales sagrados como la ceremonia del Yagé. El Amazonas colombiano ofrece experiencias únicas: navegar en canoa por ríos de aguas negras, caminar por la selva entre árboles gigantes y lianas, pescar pirañas, observar delfines rosados jugando en las aguas, visitar la Isla de los Micos, dormir en malocas tradicionales escuchando los sonidos nocturnos de la selva. Es un lugar donde el tiempo se mide diferente, donde la naturaleza es soberana absoluta, y donde el ser humano es apenas un visitante temporal en el reino de los árboles que tocan el cielo.',
      climate: 'Ecuatorial húmedo, 24-32°C constante, humedad 80-90%, lluvias abundantes todo el año',
      bestTime: 'Julio-septiembre (relativamente menos lluvia); diciembre-febrero (temporada seca relativa)',
      population: '80,000 habitantes'
    },
    tourPlans: [
      {
        name: 'Expedición Amazónica',
        duration: '4 días / 3 noches',
        price: '$1.200.000 COP',
        description: 'Selva, delfines rosados, comunidades indígenas y encuentro de tres países.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.d0MwGlSxv5AFQL7FK2_k1AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Lodges en selva', 'Alimentación', 'Tours', 'Guías nativos', 'Transporte fluvial'],
        itinerary: [
          { day: 1, title: 'Llegada a Leticia', 
            activities: ['Vuelo a Leticia', 'Puerto flotante', 'Maloca indígena', 'Danza ancestral', 'Lodge en selva'] 
          },
          { day: 2, title: 'Río Amazonas', 
            activities: ['Navegación río', 'Delfines rosados', 'Pesca pirañas', 'Victoria regia', 'Caminata nocturna'] 
          },
          { day: 3, title: 'Tres Fronteras', 
            activities: ['Tabatinga Brasil', 'Santa Rosa Perú', 'Mercado', 'Isla de los Micos', 'Atardecer amazónico'] 
          },
          { day: 4, title: 'Despedida', 
            activities: ['Avistamiento aves', 'Ceremonia Yagé (opcional)', 'Artesanías', 'Vuelo retorno'] 
          }
        ]
      },
      {
        name: 'Delfines Rosados y Victoria Regia',
        duration: '2 días / 1 noche',
        price: '$850.000 COP',
        description: 'Nada con delfines rosados y contempla las victorias regias gigantes del Amazonas.',
        image: 'https://www.animalsaroundtheglobe.com/wp-content/uploads/2024/06/animalsaroundtheglobe_multiple_Pink_dolphins_leaping_out_of_the_db1cf2e1-669f-4978-bbd8-c5c541ce1c4f.png',
        includes: ['Lodge en selva', 'Alimentación', 'Tour delfines', 'Navegación', 'Guía nativo'],
        itinerary: [
          { day: 1, title: 'Lago Tarapoto', 
            activities: ['Salida a Lago Tarapoto', 'Observación delfines rosados', 'Natación con delfines', 'Victoria regia (hojas gigantes)', 'Pesca deportiva', 'Lodge nocturno'] },
          { day: 2, title: 'Amanecer Amazónico', 
            activities: ['Amanecer en el lago', 'Avistamiento aves', 'Últimos delfines', 'Regreso Leticia'] }
        ]
      },
      {
        name: 'Comunidad Indígena Tikuna',
        duration: '3 días / 2 noches',
        price: '$980.000 COP',
        description: 'Vive con la comunidad Tikuna, la más grande del Amazonas colombiano.',
        image: 'https://th.bing.com/th/id/R.5e48387c579712f4c9ad342b88fb3fa0?rik=IR2BxFla0e8n1w&riu=http%3a%2f%2fwww.iiali.org%2fwp-content%2fuploads%2f2023%2f12%2fimg2.jpeg&ehk=GdfdKKi0LtXPZoMZ3HTLbeCWCoDYJId%2bTlq1q28nJuM%3d&risl=&pid=ImgRaw&r=0',
        includes: ['Alojamiento maloca', 'Alimentación tradicional', 'Actividades culturales', 'Guía indígena', 'Transporte'],
        itinerary: [
          { day: 1, title: 'Llegada Comunidad', 
            activities: ['Navegación río', 'Bienvenida Tikuna', 'Maloca tradicional', 'Preparación casabe (pan de yuca)', 'Historias ancestrales', 'Ritual de integración'] },
          { day: 2, title: 'Vida Tikuna', activities: ['Pesca tradicional', 'Caza con cerbatana (práctica)', 'Plantas medicinales', 'Artesanía cestería', 'Pintura corporal', 'Danza ceremonial'] },
          { day: 3, title: 'Despedida', activities: ['Ceremonia despedida', 'Intercambio regalos', 'Regreso Leticia'] }
        ]
      },
      {
        name: 'Canopy y Selva Alta',
        duration: '2 días / 1 noche',
        price: '$920.000 COP',
        description: 'Camina por el dosel de la selva en puentes colgantes a 35 metros de altura.',
        image: 'https://experiencemonteverde.com/wp-content/uploads/2024/03/selvatura-canopy-2.jpg',
        includes: ['Lodge Tanimboca', 'Alimentación', 'Canopy tour', 'Zipline', 'Caminata nocturna', 'Guías'],
        itinerary: [
          { day: 1, title: 'Dosel de la Selva', activities: ['Llegada Reserva Tanimboca', 'Canopy walk (puentes colgantes 35m altura)', 'Zipline selva', 'Observación aves', 'Monos en libertad', 'Caminata nocturna (ranas, insectos)'] },
          { day: 2, title: 'Rapel y Kayak', activities: ['Rapel en árbol gigante', 'Kayak río Tacana', 'Última caminata', 'Regreso'] }
        ]
      },
      {
        name: 'Pesca de Pirañas y Payara',
        duration: '1 día',
        price: '$380.000 COP',
        description: 'Jornada de pesca deportiva en el Amazonas: pirañas, payara y otros depredadores.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.y0kXsROWkKr7bcStliiO9QHaE6?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Transporte fluvial', 'Equipo de pesca', 'Guía pescador', 'Almuerzo con la pesca', 'Cebo'],
        itinerary: [
          { day: 1, title: 'Pesca Amazónica', activities: ['Salida temprano río Amazonas', 'Pesca de pirañas (carne como cebo)', 'Pesca payara (pez colmilludo)', 'Técnicas de pesca indígena', 'Almuerzo pescado fresco a la parrilla', 'Observación caimanes', 'Regreso Leticia'] }
        ]
      },
      {
        name: 'Tres Países en Un Día',
        duration: '1 día',
        price: '$320.000 COP',
        description: 'Visita Colombia, Brasil y Perú en una sola jornada por el río Amazonas.',
        image: 'https://expressnews.uk.com/wp-content/uploads/2025/09/En-Leticia-COL-confluyen-tres-paises-tres-culturas-tes-idiocincracias.webp',
        includes: ['Transporte fluvial', 'Guía', 'Almuerzos', 'Entradas', 'Documentos frontera'],
        itinerary: [
          { day: 1, title: 'Triple Frontera', activities: ['Leticia (Colombia)', 'Tabatinga (Brasil) - mercado y compras', 'Santa Rosa (Perú) - gastronomía peruana', 'Isla de los Micos', 'Marco de tres fronteras', 'Atardecer trinacional', 'Regreso Leticia'] }
        ]
      }
    ],
    restaurants: [
      { name: 'Tierras Amazónicas', 
        type: 'Cocina amazónica', 
        priceRange: 'Desde $15.000 hasta $60.000 COP', 
        description: 'Restaurante con platos exóticos de la selva.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/14/74/c7/45/hermoso-lugar.jpg', 
        specialties: ['Pirarucú', 'Mojojoy', 'Frutas exóticas'], 
        rating: 4.5 
      },
      { name: 'El Cielo Amazónico', 
        type: 'Internacional', 
        priceRange: 'Desde $30.000 hasta $80.000 COP', 
        description: 'Fusión amazónica con toques gourmet.', 
        image: 'https://gestion.pe/resizer/v2/ZM4ZCBKZGFDGFPZY3VYP4SBVYQ.jpg?auth=1897646b5c886bd163f5dff663a5c58be9c6ff03c49bc41c336f99e51cbde193&width=620&quality=75&smart=true', 
        specialties: ['Pescados del río', 'Ceviche amazónico'], 
        rating: 4.6 
      }
    ],
    gastronomy: {
      description: 'La gastronomía amazónica incluye pescados de río, frutas exóticas y proteínas únicas de la selva.',
      typicalDishes: [
        { name: 'Pirarucú', 
          description: 'Pescado gigante amazónico, puede pesar hasta 200kg, preparado a la parrilla o sudado.', 
          image: 'https://tse1.mm.bing.net/th/id/OIP.YWD2eOS8OgC77dbWcRhZigHaFA?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Mojojoy', 
          description: 'Larvas de escarabajo ricas en proteína, asadas o vivas.', 
          image: 'https://tse1.explicit.bing.net/th/id/OIP.VOZvZ3RsLadfxesPLHQ1gwHaEl?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Fariña', 
          description: 'Harina de yuca tostada, acompañamiento típico amazónico.', 
          image: 'https://tse1.mm.bing.net/th/id/OIP.X4u8X7fYRn3VvtzuitP0PgHaD4?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Pescado en Hoja',
          description: 'Pescado amazónico envuelto en hoja de plátano y asado.', 
          image: 'https://i.pinimg.com/736x/68/7f/df/687fdf6c54af767594f64d0e0c526a71.jpg', 
          price: '$25.000 - $40.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Jugo de copoazú',
          description: 'Fruta amazónica de sabor tropical entre cacao y maracuyá. Rico, cremoso y exótico, tesoro de la selva.',
          image: 'https://jameaperu.com/assets/images/2025/10/refresco-de-copoazu_800x534.webp',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Chicha de yuca',
          description: 'Bebida fermentada ancestral indígena de yuca masticada y escupida. Proceso tradicional de miles de años.',
          image: 'https://www.secretgardenecuador.com/wp-content/uploads/2023/03/chica-de-yuca-ecuador.jpeg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Jugo de aguaje',
          description: 'Fruta de la palmera amazónica, color naranja intenso, sabor dulce. Rica en vitaminas y betacaroteno.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.4V9nWdB3ldgbW7gCZmAYGwHaLG?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Jugo de camu camu',
          description: 'Superfruta amazónica con la mayor concentración de vitamina C del mundo. Sabor ácido intenso y refrescante.',
          image: 'https://comidaperuana.online/wp-content/uploads/2023/07/receta-de-refresco-de-camu-camu.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Jugo de arazá',
          description: 'Fruta amazónica amarilla de sabor cítrico único. Refrescante y aromática, similar a la guayaba.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2024/02/Jugo-de-Araza-o-Guayaba-amazonica-Receta-696x490.jpg',
          price: '$5.000 - $9.000 COP'
        },
        {
          name: 'Masato de yuca',
          description: 'Bebida espesa de yuca fermentada con panela. Tradicional indígena, nutritiva y refrescante.',
          image: 'https://i.pinimg.com/736x/32/03/90/320390b2c9593c52ab895a486d3c3ec1.jpg',
          price: '$4.000 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Helado de frutas amazónicas',
          description: 'Helados artesanales de copoazú, camu camu, aguaje y arazá. Sabores únicos de la selva tropical.',
          image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/node/article/field_image/helado.png',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Caguana',
          description: 'Bebida-postre espesa de almidón de yuca con panela y frutas amazónicas. Textura gelatinosa única.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/10/Caguana-de-pina.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Açaí bowl amazónico',
          description: 'Pulpa de açaí con plátano, granola y frutas tropicales. Superfood energético de la selva.',
          image: 'https://www.nexofin.com/archivos/2025/04/peq-ibexm-2000x1500--1.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Dulce de cocona',
          description: 'Fruta amazónica cocida en almíbar. Sabor entre tomate y limón, textura de mermelada.',
          image: 'https://recetascocinaperuana.com/wp-content/uploads/2025/06/mermelada-de-cocona.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Casabe con melao',
          description: 'Torta crujiente de yuca (herencia indígena) con melado de panela. Pan ancestral de la Amazonía.',
          image: 'https://tuguiadominicana.com/wp-content/uploads/2023/03/casabe-1-@guaraguano-edited-768x576.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Fariña dulce',
          description: 'Harina de yuca tostada mezclada con panela y frutas. Postre energético de comunidades indígenas.',
          image: 'https://mejorconsalud.as.com/wp-content/uploads/2022/09/farina-harina-500x333.jpg',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Reserva Natural Tanimboca', 
        category: 'Eco-lodge', 
        location: 'Selva', 
        price: '$280.000 COP/noche', 
        promo: 'Canopy tour incluido', 
        description: 'Lodge en selva con dosel canopy.', 
        image: 'https://th.bing.com/th/id/R.93fef12f81eab8795950cc5561bcb464?rik=iw7EryJN5UpNDA&pid=ImgRaw&r=0', 
        amenities: ['Canopy', 'Tours selva', 'Hamacas', 'Restaurante', 'Guías nativos'], 
        rating: 4.7 
      },
      { name: 'Hotel Anaconda', 
        category: '3 estrellas', 
        location: 'Leticia', 
        price: '$180.000 COP/noche', 
        promo: 'City tour gratis', 
        description: 'Hotel céntrico en Leticia.', 
        image: 'https://pix10.agoda.net/hotelImages/482/482532/482532_13091611510015411224.jpg?ca=0&ce=1&s=1024x768', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Tours', 'AC'], 
        rating: 4.3 
      },
      { name: 'Hotel Decamerón Decalodge Ticuna', 
        category: 'Lodge', 
        location: 'Leticia', 
        price: '$320.000 COP/noche', 
        promo: 'Todo incluido con tours', 
        description: 'Lodge amazónico con tours a la selva y comunidades indígenas.', 
        image: 'https://th.bing.com/th/id/R.c0233d36417f93ac4a5582759eecbe7d?rik=dNOSSEstK3oAyw&pid=ImgRaw&r=0', 
        amenities: ['Piscina', 'Restaurante', 'Tours selva', 'Guías', 'Aire acondicionado'], 
        rating: 4.5 
      },
      { name: 'Amazon B&B Leticia', 
        category: 'Boutique', 
        location: 'Leticia', 
        price: '$200.000 COP/noche', 
        promo: 'Desayuno amazónico', 
        description: 'Pequeño hotel boutique con jardín tropical y ambiente familiar en Leticia.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/63/0c/2b/fachada-principal.jpg?w=1200&h=-1&s=1', 
        amenities: ['Jardín tropical', 'Desayuno', 'WiFi', 'Tours Tres Fronteras', 'Hamacas'], 
        rating: 4.4 
      },
      { name: 'Hostal Mahatu Amazónico', 
        category: 'Hostal', 
        location: 'Leticia', 
        price: '$100.000 COP/noche', 
        promo: 'Tour Isla de los Micos gratis', 
        description: 'Hostal económico a pasos del Amazonas, ideal para mochileros.', 
        image: 'https://th.bing.com/th/id/R.dfdc95f5d4aad99f47f9f65d1aa1863b?rik=%2bVAzHaepFqwl8Q&pid=ImgRaw&r=0', 
        amenities: ['WiFi', 'Hamacas', 'Tours', 'Cocina', 'Ventilador'], 
        rating: 4.2 
      },
      { name: 'Apart-hotel Amazonas Leticia', 
        category: 'Apart-hotel', 
        location: 'Leticia', 
        price: '$180.000 COP/noche', 
        promo: 'Cocina + AC + tours opcionales', 
        description: 'Apart-hotel con cocina propia en Leticia, ideal para estadías largas explorando la Amazonía.', 
        image: 'https://tse2.mm.bing.net/th/id/OIP.C1ownVr9RocC2qZ-4MgPSwHaEU?rs=1&pid=ImgDetMain&o=7&rm=3', 
        amenities: ['Cocina equipada', 'AC', 'WiFi', 'Tours opcionales', 'Lavandería'], 
        rating: 4.1 
      },
    ],
    touristSites: [
      {
        name: 'Isla de los Micos',
        description: 'Santuario de monos rescatados ubicado en una isla en medio del río Amazonas, donde primates que fueron víctimas del tráfico ilegal ahora viven en semi-libertad bajo protección. La isla alberga varias especies de monos amazónicos: tití leoncito, mono araña, capuchino, mico de noche, y el juguetón mono ardilla que salta sobre los visitantes buscando frutas. Los guías explican el trabajo de rescate y rehabilitación, y cómo algunos monos fueron mascota ilegal antes de ser liberados aquí. Los visitantes pueden alimentarlos con plátano y observar sus comportamientos sociales: madres cargando crías, machos alfa marcando territorio, juegos entre juveniles. Es experiencia educativa sobre conservación y tráfico de fauna. La navegación en lancha ofrece vistas del río inmenso.',
        image: 'https://4.bp.blogspot.com/_9qoxV2RHjdo/S_8MamF8BUI/AAAAAAAAACs/a1JbTjZplRk/s1600/isla+de+los+micos.jpg',
        hours: 'Tours 8:00 AM - 4:00 PM todos los días',
        price: 'Tour $120.000-$180.000 COP por persona',
        duration: 'Medio día (4-5 horas)',
        highlights: [
          'Interacción directa con monos rescatados del tráfico ilegal',
          'Varias especies: tití leoncito, araña, capuchino, ardilla',
          'Educación sobre rescate de fauna y conservación amazónica',
          'Navegación por el río Amazonas con vistas panorámicas'
        ],
        tips: [
          'Lleva frutas (plátano, papaya) para alimentar a los monos',
          'Cuidado con objetos brillantes, los monos los roban',
          'Usa ropa que pueda ensuciarse, los monos saltan sobre ti',
          'Protector solar y repelente, estarás expuesto al sol y mosquitos'
        ]
      },
      {
        name: 'Tres Fronteras',
        description: 'Punto geográfico único donde convergen Colombia, Brasil y Perú en el río Amazonas, permitiendo visitar tres países en un solo día sin mayores trámites migratorios. Leticia (Colombia) se conecta caminando con Tabatinga (Brasil), mientras que Santa Rosa (Perú) se alcanza en lancha cruzando el río. Cada país ofrece experiencias distintas: en Tabatinga se compran productos brasileños, se come açaí y se escucha bossa nova; en Santa Rosa se degusta ceviche peruano y pisco sour; en Leticia se vive la biodiversidad colombiana. El hito de las tres fronteras marca simbólicamente el punto exacto de encuentro. Es experiencia cultural única, mercados locales vibrantes, monedas diferentes (real, sol, peso), idiomas (portugués, español), y la sensación de estar en el corazón multinacional de la Amazonía.',
        image: 'https://images.squarespace-cdn.com/content/v1/55f702a4e4b0794fbe24736b/1453566745050-R0146UJTCGQ1449PQNP9/Peru-Colombia-Brazil+Frontier',
        hours: 'Frontera abierta 24/7, tours 8:00 AM - 6:00 PM',
        price: 'Tour guiado $150.000-$250.000 COP',
        duration: 'Día completo (8-10 horas)',
        highlights: [
          'Tres países en un día: Colombia, Brasil y Perú sin visas',
          'Mercado de Tabatinga con productos brasileños, açaí y artesanías',
          'Gastronomía peruana en Santa Rosa: ceviche amazónico y pisco',
          'Hito trinacional marcando el punto exacto de convergencia'
        ],
        tips: [
          'Lleva pasaporte, aunque muchos cruces no lo piden siempre tenerlo',
          'Cambia un poco de dinero a reales y soles para compras',
          'El mercado de Tabatinga es excelente para souvenirs baratos',
          'Prueba el ceviche de pescado amazónico en Santa Rosa, es único'
        ]
      },
      {
        name: 'Lago Tarapoto',
        description: 'Lago de aguas negras espejo de cielo, hogar de los míticos delfines rosados (toninas) y grises que habitan las aguas amazónicas. El lago, ubicado a 70 km de Leticia por río, es refugio de biodiversidad acuática extraordinaria: además de delfines, alberga paiches (pez gigante), pirañas, rayas de río, y caimanes negros. Las victorias regias flotan en la superficie con sus hojas circulares gigantes de hasta 2 metros de diámetro capaces de sostener un niño. Los tours permiten nadar con delfines rosados que se acercan curiosos, observar el momento mágico cuando salen a respirar, y pescar pirañas usando carne como carnada. Amaneceres y atardeceres en el lago son espectáculos de colores reflejados en el agua inmóvil, mientras miles de aves regresan a sus nidos.',
        image: 'https://cdn.colombia.com/sdi/2013/11/23/lago-tarapoto-854739.jpg',
        hours: 'Tours 6:00 AM - 5:00 PM (mejor temprano)',
        price: '$180.000-$280.000 COP incluye transporte',
        duration: 'Día completo o tour de 2 días',
        highlights: [
          'Delfines rosados que nadan junto a ti, experiencia mágica',
          'Victorias regias con hojas gigantes flotando en el lago',
          'Pesca de pirañas con guías expertos usando técnicas locales',
          'Amaneceres de colores imposibles reflejados en aguas negras'
        ],
        tips: [
          'Madruga para el mejor avistamiento, delfines más activos temprano',
          'Lleva traje de baño, nadar con delfines es inolvidable',
          'Cámara con zoom para fotografías de delfines saltando',
          'Viaje largo en lancha, lleva agua, snacks y protección solar'
        ]
      },
      {
        name: 'Parque Nacional Natural Amacayacu',
        description: 'Área protegida de 293,500 hectáreas de selva virgen en el trapecio amazónico, considerado uno de los lugares con mayor biodiversidad por metro cuadrado del planeta. El parque alberga 468 especies de aves, 150 de mamíferos (jaguar, tapir, delfines, manatíes), y miles de plantas, insectos y anfibios. Los senderos interpretativos llevan a árboles gigantes de 40 metros, ceibas sagradas, lianas que cuelgan formando columnas, orquídeas silvestres, y puntos de observación donde avistar guacamayas, tucanes, y perezosos. El dosel amazónico se puede explorar desde torres de observación de 30 metros de altura. La comunidad indígena Tikuna de San Martín de Amacayacu vive dentro del parque manteniendo prácticas ancestrales. Hay centro de visitantes con museo y hospedaje básico en cabañas ecológicas.',
        image: 'https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2022/06/pnn_amacayacu_-_sdc10163_-_merly_pacheco_-_abr_2010_-_archivoparques.jpg',
        hours: '8:00 AM - 5:00 PM todos los días',
        price: 'Entrada $20.000 COP, tours desde $200.000 COP',
        duration: '2-3 días recomendados',
        highlights: [
          'Mayor biodiversidad por m² del planeta: 468 aves, 150 mamíferos',
          'Torre de observación del dosel a 30 metros sobre la selva',
          'Árboles gigantes de 40 metros y ceibas sagradas milenarias',
          'Comunidad Tikuna viviendo ancestralmente dentro del parque'
        ],
        tips: [
          'Hospédate en las cabañas del parque para experiencia completa',
          'Contrata guía indígena, conocen fauna y flora mejor que nadie',
          'Lleva binoculares para avistamiento de aves en el dosel',
          'Botas de caucho obligatorias, senderos lodosos todo el año'
        ]
      },
      {
        name: 'Puerto Nariño',
        description: 'Pueblo ecológico modelo a 75 km de Leticia por río, conocido como el "Pesebre de la Amazonía" por su limpieza impecable y conciencia ambiental. No hay carros ni motos, solo bicicletas y carretas. Las calles de ladrillo rojo están impolutas, las casas pintadas de colores vivos tienen jardines floridos, y un sistema de reciclaje funciona desde hace décadas. La comunidad indígena mayoritariamente Tikuna ha desarrollado turismo sostenible ejemplar: tours de observación de delfines, artesanías, gastronomía local. El mirador Naipata ofrece vista de 360° sobre el río Loretoyacu, la selva infinita y las islas flotantes. Hay museo etnocultural, talleres de artesanía, y posibilidad de compartir con familias indígenas. Es ejemplo mundial de desarrollo sostenible en la Amazonía.',
        image: 'https://geographic.media/wp-content/uploads/co0089.jpg',
        hours: 'Pueblo abierto 24/7, mirador 6:00 AM - 6:00 PM',
        price: 'Entrada gratuita, tours desde $150.000 COP',
        duration: '1-2 días',
        highlights: [
          'Pueblo 100% ecológico sin autos: solo bicicletas y cero basura',
          'Mirador Naipata con vista 360° de la selva y el río',
          'Comunidad Tikuna con turismo sostenible ejemplar mundial',
          'Tours de avistamiento de delfines rosados desde el pueblo'
        ],
        tips: [
          'Alójate una noche para experimentar el ritmo tranquilo del pueblo',
          'Visita temprano el mirador Naipata para amanecer espectacular',
          'Compra artesanías directamente a los artesanos Tikuna',
          'Respeta las normas ecológicas: no botar basura, usar bicicleta'
        ]
      },
      {
        name: 'Caminata Nocturna en la Selva',
        description: 'Experiencia transformadora donde la selva amazónica revela su cara nocturna: un mundo completamente diferente de sonidos, movimientos y criaturas que solo emergen cuando cae el sol. Armados con linternas frontales, los guías nativos llevan a grupos pequeños por senderos oscuros donde cada paso es descubrimiento: ranas venenosas de colores eléctricos (azul, rojo, amarillo) durmiendo en hojas, tarántulas gigantes cazando, serpientes enrolladas en ramas, insectos palo perfectamente camuflados, escorpiones que brillan bajo luz ultravioleta, y los ojos rojos de caimanes reflejando la linterna. Los sonidos son sinfónía: ranas croando en coro, búhos ululando, monos nocturnos llamándose, insectos zumbando. El guía explica adaptaciones nocturnas de especies y medicina ancestral.',
        image: 'https://aventuras.pe/public/img/galerias/-2dc47eb0f6.jpg',
        hours: 'Tours 7:00 PM - 10:00 PM (después del atardecer)',
        price: '$80.000-$150.000 COP por persona',
        duration: '2-3 horas',
        highlights: [
          'Ranas venenosas de colores brillantes activas solo de noche',
          'Tarántulas gigantes, serpientes, y escorpiones que brillan con UV',
          'Ojos de caimanes reflejando rojo en la oscuridad del agua',
          'Concierto nocturno de la selva: ranas, búhos, monos nocturnos'
        ],
        tips: [
          'Linterna frontal propia de buena calidad, no confíes solo en la del guía',
          'Pantalón largo metido en las botas, protege de insectos y serpientes',
          'Silencio total, el ruido espanta la fauna y arruina la experiencia',
          'Cámara con buen flash para capturar ranas y fauna nocturna'
        ]
      },
      {
        name: 'Comunidad Indígena Macedonia',
        description: 'Comunidad Tikuna ubicada en el kilómetro 11 de la vía Leticia-Tarapacá que abre sus puertas al turismo comunitario ético y respetuoso. Los visitantes son recibidos con danza ceremonial al son de tambores y flautas tradicionales, luego participan en actividades de la vida diaria: aprender a tejer cestas con fibras de palma, tallar figuras en madera de balsa, preparar casabe (pan crujiente de yuca rallada y exprimida cocinada en budare), y pescar con técnicas ancestrales. El chaman comparte conocimientos sobre plantas medicinales que curan desde malaria hasta mordeduras de serpiente. La pintura corporal con jagua (tinte negro natural) es ritual de bienvenida. Se duerme en hamacas dentro de la maloca comunal escuchando historias de la creación del mundo según cosmovisión Tikuna.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.wIndA-6-JlMVTGSFCacfqAHaFI?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Visitas 9:00 AM - 5:00 PM con reserva previa',
        price: '$180.000-$300.000 COP incluye actividades',
        duration: 'Medio día o estadía nocturna',
        highlights: [
          'Recibimiento con danza ceremonial Tikuna y música ancestral',
          'Talleres de cestería, tallado en madera y preparación de casabe',
          'Conocimiento de plantas medicinales con el chamán de la comunidad',
          'Pintura corporal con jagua, tinte natural que dura 10 días'
        ],
        tips: [
          'Reserva con anticipación, cupos limitados para preservar autenticidad',
          'Lleva efectivo para comprar artesanías directas a los artesanos',
          'Pregunta respetuosamente, los Tikuna disfrutan compartiendo su cultura',
          'Si te quedas a dormir, lleva repelente y acepta la sencillez de la maloca'
        ]
      },
      {
        name: 'Observación de Aves Amazónicas',
        description: 'La Amazonía colombiana alberga más de 1,800 especies de aves, convirtiendo la región en paraíso para observadores y fotógrafos de aves. Tours especializados con guías ornitólogos locales permiten avistar especies emblemáticas: guacamayas escarlata, azul-amarillo y roja volando en pareja, tucanes toco con pico naranja enorme, hoatzines prehistóricos con cresta punk, martín pescador de pecho verde brillante, garzas multicolores pescando, águilas harpías (una de las aves más grandes del mundo), colibríes diminutos revoloteando a velocidad imposible, y el esquivo gallito de roca anaranjado. Las mejores horas son amanecer (5:30-8:00 AM) y atardecer (4:00-6:00 PM) cuando las aves están más activas. Torres de observación y puntos estratégicos permiten vistas privilegiadas del dosel.',
        image: 'https://storage.googleapis.com/48877118-7272-4a4d-b302-0465d8aa4548/a76624d6-550d-498f-9fef-e643fa0e4263/02118c31-6959-4ce6-ad74-4484ea82f634.jpg',
        hours: 'Tours 5:30 AM - 8:00 AM y 4:00 PM - 6:00 PM',
        price: '$150.000-$280.000 COP con guía ornitólogo',
        duration: 'Medio día o día completo',
        highlights: [
          'Guacamayas escarlata y azul-amarillo volando en parejas de por vida',
          'Tucanes toco con pico naranja desproporcionado, icónicos del Amazonas',
          'Águila harpía, una de las aves más grandes y poderosas del mundo',
          'Más de 1,800 especies registradas, diversidad incomparable'
        ],
        tips: [
          'Binoculares de buena calidad son imprescindibles, no lo olvides',
          'Madruga, las mejores avistamientos son entre 5:30 y 8:00 AM',
          'Ropa de colores opacos (verde, café) no espantes a las aves',
          'Guía de aves de Colombia o app Merlin para identificar especies'
        ]
      },
      {
        name: 'Pesca Deportiva Amazónica',
        description: 'El Amazonas y sus tributarios ofrecen pesca deportiva de trofeos únicos en el mundo: el pavón (peacock bass) con colores tornasol y pelea explosiva, la payara con colmillos de vampiro que puede saltar fuera del agua, el pirarucú gigante que alcanza 3 metros y 200 kilos (el pez de escamas más grande de agua dulce), el surubí (bagre rayado gigante), y obviamente la famosa piraña roja de dientes afilados. Los guías pescadores locales conocen los mejores puntos según temporada: pozos profundos, confluencias de ríos, áreas de remanso. La técnica varía: señuelos de superficie para pavón, cebo vivo para payara, carne para pirañas. Todo es captura y liberación (catch & release) excepto pirañas que se cocinan al almuerzo. La navegación por caños estrechos entre vegetación espesa es aventura en sí misma.',
        image: 'https://www.lorenzoexpeditions.com/wp-content/uploads/2024/03/Pesca-deportiva-en-el-rio-Tambopata-Amazonas-6.jpg',
        hours: 'Salidas 5:30 AM y 3:00 PM (mejor actividad de peces)',
        price: '$350.000-$550.000 COP con equipo incluido',
        duration: 'Medio día o día completo',
        highlights: [
          'Pavón (peacock bass) multicolor con pelea explosiva y saltos',
          'Payara con colmillos de vampiro, uno de los depredadores más fieros',
          'Pirarucú gigante hasta 3 metros, pez de escamas más grande del mundo',
          'Almuerzo con las pirañas pescadas, asadas o en caldo'
        ],
        tips: [
          'Todo el equipo se provee, pero lleva caña propia si eres experto',
          'Protección solar extrema, estarás expuesto en lancha todo el día',
          'Hidratación constante, el calor amazónico deshidrata rápido',
          'Practica catch & release, ayuda a conservar las poblaciones de peces'
        ]
      },
      {
        name: 'Mirador del Dosel - Torre de Observación',
        description: 'Torre de madera y metal de 35 metros de altura que emerge del suelo de la selva hasta atravesar el dosel arbóreo, permitiendo estar al nivel de las copas de los árboles gigantes donde vive el 80% de la biodiversidad amazónica. Subir los 150 escalones en espiral es viaje vertical por los estratos de la selva: sotobosque oscuro y húmedo, estrato medio con lianas y epífitas, y finalmente el dosel luminoso donde las copas se tocan formando un mar verde ondulante hasta el horizonte. Desde arriba se observan guacamayas volando a la altura de tus ojos, monos araña saltando entre ramas, perezosos inmóviles camuflados, y la inmensidad del río Amazonas serpenteando plateado. Amaneceres y atardeceres desde aquí son experiencias místicas mientras la neblina sube desde el suelo.',
        image: 'https://revistapanorama.com/wp-content/uploads/2023/03/torre-de-observacion-1024x282.jpg',
        hours: '6:00 AM - 6:00 PM (mejor al amanecer)',
        price: '$50.000-$100.000 COP entrada con guía',
        duration: '2-3 horas',
        highlights: [
          'Vista 360° desde 35 metros sobre el dosel de la selva infinita',
          'Aves volando a tu altura: guacamayas, tucanes, águilas',
          'Amaneceres con neblina emergiendo del suelo de la selva',
          'Perspectiva única del río Amazonas serpenteando al horizonte'
        ],
        tips: [
          'Sube al amanecer (6:00 AM) para mejores vistas y fauna activa',
          'Lleva agua, la subida de 150 escalones cansa con el calor',
          'Cámara con buena batería, las vistas merecen muchas fotos',
          'No apto para personas con miedo a las alturas, la torre se mueve con el viento'
        ]
      }
    ]
  },

  'La Guajira': {
    name: 'La Guajira',
    region: 'La Guajira',
    description: 'Desierto y cultura wayúu.',
    price: 'Desde $580.000 COP',
    image: 'https://th.bing.com/th/id/R.f75e9ed2e4b049411b223a5537973474?rik=TRCJcZv6FH21fQ&pid=ImgRaw&r=0',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2ClhR0VJ01aKFVHjpjf2OM7FVGv_UjpcEQ&s',
      'https://www.triviantes.com/wp-content/uploads/2022/07/Que-hacer-en-La-Guajira-3.jpg',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/de/93/2d/camellon-de-riohacha.jpg?w=500&h=500&s=1',
    ],
    highlights: ['Cabo de la Vela', 'Punta Gallinas', 'Dunas de Taroa', 'Cultura Wayúu'],
    detailedInfo: {
      history: 'La Guajira es el fin del mundo colombiano, la península donde el desierto abraza el Caribe y los vientos alisios soplan incesantes. Es territorio ancestral del pueblo Wayúu, guardianes de una cultura milenaria que sobrevive entre dunas de arena dorada, rancherías dispersas y el mar turquesa. Punta Gallinas, el punto más septentrional de Sudamérica, ofrece paisajes surrealistas donde las Dunas de Taroa se encuentran con el océano, y donde el silencio del desierto contrasta con el rugir de las olas. El Cabo de la Vela es santuario sagrado wayúu y paraíso para los amantes del kitesurf. Las Salinas de Manaure, explotadas artesanalmente por el pueblo wayúu, crean un mar de sal blanca bajo el sol implacable. Aquí la cultura wayúu se expresa en los chinchorros tejidos a mano, en el idioma wayuunaiki que suena en las rancherías, en el sistema matrilineal que organiza la sociedad, en la resolución de conflictos a través de palabreros (püch). La gastronomía incluye el friche de chivo y pescados del Caribe. La Guajira es extrema en todo: calor intenso, paisajes áridos de belleza brutal, cielos estrellados sin igual, y una espiritualidad profunda que impregna cada piedra, cada duna, cada ola que rompe en Bahía Hondita.',
      climate: 'Desértico tropical, 28-38°C, muy seco, vientos fuertes constantes, casi sin lluvia',
      bestTime: 'Diciembre-abril (menos calor); evitar mayo-agosto (calor extremo y vientos muy fuertes)',
      population: '1 millón de habitantes'
    },
    tourPlans: [
      { 
        name: 'Cabo de la Vela Mágico', 
        duration: '3 días / 2 noches', 
        price: '$750.000 COP', 
        description: 'Descubre el desierto, playas y cultura wayúu en el Cabo de la Vela.', 
        image: 'https://th.bing.com/th/id/R.db170c440dccb30a8fcba548924ff817?rik=QODP7HKnmVfUVA&pid=ImgRaw&r=0', 
        includes: ['Transporte 4x4', 'Hospedaje ranchería', 'Alimentación', 'Guía wayúu', 'Tours'], 
        itinerary: [
        { day: 1, title: 'Riohacha a Cabo', 
          activities: ['Salida de Riohacha', 'Manaure (salinas)', 'Uribia capital indígena', 'Llegada Cabo de la Vela', 'Playa El Pilón', 'Atardecer'] 
        },
        { day: 2, title: 'Explora el Cabo', 
          activities: ['Playa del Faro', 'Subida al Faro', 'Ojo de Agua', 'Kite surf', 'Artesanías wayúu', 'Noche estrellada'] 
        },
        { day: 3, title: 'Punta Gallinas', 
          activities: ['Tour a Punta Gallinas', 'Punto más al norte de Sudamérica', 'Dunas de Taroa', 'Playa Bahía Hondita', 'Regreso'] 
        }
      ]},
      { 
        name: 'Punta Gallinas Extremo', 
        duration: '4 días / 3 noches', price: '$980.000 COP', 
        description: 'Aventura al punto más septentrional de Sudamérica.', 
        image: 'https://tse1.mm.bing.net/th/id/OIP.ZSX6CppRyzkdWx39X3k65wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['4x4 todo el tour', 'Hospedaje wayúu', 'Todas las comidas', 'Guías nativos', 'Actividades'], 
        itinerary: [
        { day: 1, title: 'Hacia el desierto', 
          activities: ['Riohacha-Uribia', 'Manaure salinas', 'Cabo de la Vela', 'Instalación ranchería'] 
        },
        { day: 2, title: 'Punta Gallinas', 
          activities: ['Salida madrugada 4x4', 'Cruce desierto', 'Punta Gallinas', 'Faro', 'Bahía Hondita'] 
        },
        { day: 3, title: 'Dunas y Mar', 
          activities: ['Dunas de Taroa', 'Playa virgen', 'Snorkeling', 'Cultura wayúu', 'Tejidos tradicionales'] 
        },
        { day: 4, title: 'Regreso', 
          activities: ['Amanecer en dunas', 'Últimas fotos', 'Regreso a Riohacha'] 
        }
      ]},
      { name: 'Salinas de Manaure y Flamencos', 
        duration: '1 día', price: '$220.000 COP', 
        description: 'Descubre las salinas artesanales wayúu y los flamencos rosados que las habitan.', 
        image: 'https://tse4.mm.bing.net/th/id/OIP.znkPx1hrsGvUYerMj0qrhQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', includes: ['Transporte', 'Guía wayúu', 'Almuerzo', 'Entrada salinas'], 
        itinerary: [
        { day: 1, title: 'Mar de Sal', 
          activities: ['Salida Riohacha', 'Salinas de Manaure', 'Proceso artesanal extracción sal', 'Flamencos rosados en salmuera', 'Trabajadores wayúu', 'Montañas de sal blanca', 'Almuerzo pescado', 'Regreso'] 
        }
      ]},
      { name: 'Kitesurf en el Cabo', 
        duration: '2 días / 1 noche', 
        price: '$680.000 COP', 
        description: 'Aprende o practica kitesurf en uno de los mejores spots de Latinoamérica.', 
        image: 'https://th.bing.com/th/id/R.2afe1128951f16390864919383c941b6?rik=FuoWhqI2bJNTRQ&pid=ImgRaw&r=0', 
        includes: ['Hospedaje Cabo', 'Alimentación', 'Clases de kitesurf', 'Equipo completo', 'Instructor certificado'], 
        itinerary: [
        { day: 1, title: 'Primer Día Kite', 
          activities: ['Llegada Cabo de la Vela', 'Clase teórica kitesurf', 'Práctica en playa', 'Control de cometa', 'Primeras navegadas', 'Atardecer'] 
        },
        { day: 2, title: 'Navegación', 
          activities: ['Práctica intensiva', 'Navegación independiente', 'Saltos (nivel avanzado)', 'Última sesión', 'Regreso'] 
        }
      ]},
      { name: 'Cultura Wayúu Inmersión', 
        duration: '2 días / 1 noche', 
        price: '$520.000 COP', 
        description: 'Convive con una familia wayúu y aprende su lengua, tejidos y cosmogonía.', 
        image: 'https://2.bp.blogspot.com/-mOit4vUY8eA/V6yxl8MwljI/AAAAAAAAC2k/nalMcVVUoOAqMgQ-RmlDDBxFuFbpCpMLgCK4B/w1200-h630-p-k-no-nu/8029341883_5f032e6eda_k.jpg', 
        includes: ['Alojamiento ranchería', 'Alimentación wayúu', 'Taller tejido', 'Guía palabrero', 'Artesanía'], 
        itinerary: [
        { day: 1, title: 'Integración Wayúu', 
          activities: ['Llegada ranchería tradicional', 'Bienvenida en wayuunaiki', 'Taller tejido chinchorro', 'Aprende wayuunaiki básico', 'Preparación friche', 'Historias del palabrero', 'Noche estrellada'] 
        },
        { day: 2, title: 'Tradiciones', 
          activities: ['Ordenar chivos', 'Sistema matrilineal explicación', 'Artesanías mochilas', 'Ceremonia cierre', 'Regreso con artesanía propia'] 
        }
      ]},
      { name: 'Bahía Hondita Virgen', 
        duration: '3 días / 2 noches', 
        price: '$820.000 COP', 
        description: 'Descubre la playa más virgen de La Guajira, refugio natural paradisíaco.', 
        image: 'https://th.bing.com/th/id/R.510ef15146fa5de334c074d999fbe793?rik=67WorJwgyHHyKw&pid=ImgRaw&r=0', 
        includes: ['Transporte 4x4', 'Hospedaje playa', 'Todas las comidas', 'Kayak', 'Snorkel'], 
        itinerary: [
        { day: 1, title: 'Viaje Bahía', 
          activities: ['Salida a Punta Gallinas', 'Cruce desierto', 'Llegada Bahía Hondita', 'Playa virgen turquesa', 'Snorkel arrecifes', 'Atardecer desértico'] 
        },
        { day: 2, title: 'Exploración', 
          activities: ['Kayak en bahía', 'Playas secretas', 'Pesca artesanal', 'Observación aves marinas', 'Noche bajo estrellas'] 
        },
        { day: 3, title: 'Regreso', 
          activities: ['Último baño', 'Fotografías', 'Regreso Riohacha'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'Juyasirru', 
        type: 'Comida wayúu', 
        priceRange: 'Desde $30.000 hasta $80.000 COP', 
        description: 'Restaurante wayúu con platos tradicionales del desierto.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/f3/54/a3/vibes.jpg?w=1200&h=900&s=1', 
        specialties: ['Friche de chivo', 'Chicha wayúu', 'Pescado guajiro'], 
        rating: 4.4 
      },
      { name: 'La Casa del Marisco', 
        type: 'Mariscos', 
        priceRange: 'Desde $30.000 hasta $150.000 COP', 
        description: 'Mariscos frescos del Caribe en Riohacha.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP.VI-VzyMFtRU2IFLbh3p2wAHaLr?rs=1&pid=ImgDetMain&o=7&rm=3', 
        specialties: ['Langosta', 'Caracol', 'Arroz de coco con camarón'], 
        rating: 4.5 }
    ],
    gastronomy: {
      description: 'Gastronomía guajira mezcla influencias wayúu con productos del mar y del desierto.',
      typicalDishes: [
        { name: 'Friche de Chivo', 
          description: 'Vísceras de chivo guisadas con especias wayúu, plato ceremonial.', 
          image: 'https://th.bing.com/th/id/R.802d5e03e888b0e3526c0d4b3b14e781?rik=foKLNFRTJ5o%2fcA&pid=ImgRaw&r=0', 
          price: '$25.000 - $38.000 COP' 
        },
        { name: 'Yuca Cocida con Suero', 
          description: 'Yuca hervida acompañada con suero costeño y carne salada.', 
          image: 'https://tse1.mm.bing.net/th/id/OIP.apUdwhw5U5lVWMh3UTkR7AHaFe?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$12.000 - $18.000 COP' 
        },
        { name: 'Chicha de Maíz Wayúu', 
          description: 'Bebida tradicional fermentada de maíz.', 
          image: 'https://tse3.mm.bing.net/th/id/OIP.tiPt-70CLFi0ek2KtbEuRgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Pescado Guajiro', 
          description: 'Pescado fresco asado con sal marina y limón.', 
          image: 'https://tse3.mm.bing.net/th/id/OIP.u38Y_XQeB_S4NOE9-Lq1-wHaG6?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$22.000 - $35.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Chicha wayúu',
          description: 'Bebida ceremonial indígena de maíz fermentado. Preparación ancestral del pueblo wayúu, fuerte y tradicional.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.tiPt-70CLFi0ek2KtbEuRgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Shampola (champola)',
          description: 'Bebida cremosa de guanábana con leche. Refrescante para el calor del desierto guajiro.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.nO9jI6RvCktpNjeg923ymgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Agua de panela con limón',
          description: 'Panela disuelta en agua fría con limón. Hidratante esencial para el clima desértico de La Guajira.',
          image: 'https://s1.abcstatics.com/media/gurme/2024/02/15/s/agua-panela-con-limon.jpg-kdKF--940x529@abc.jpg',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Jugo de piña con coco',
          description: 'Mezcla tropical de piña fresca con agua de coco. Refrescante del Caribe guajiro.',
          image: 'https://images.mrcook.app/recipe-image/0192a5a5-934a-7b39-8a5f-88ee7ba908f9?cacheKey=U3VuLCAxMiBKYW4gMjAyNSAwMzozODoyNCBHTVQ=',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Guarapo de sal',
          description: 'Bebida de las salinas de Manaure: agua con sal marina y panela. Reponedor de electrolitos natural.',
          image: 'https://colombia.gastronomia.com/media/cache/noticia_grande/uploads/noticias/guarapo.TVFTRUQycDBvQnRlaW9sMS8vMTc2MDg3OTk4MC8.png',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Agua de coco natural',
          description: 'Coco fresco recién cortado de las palmas del Cabo de la Vela. Hidratación pura del desierto.',
          image: 'https://th.bing.com/th/id/R.380b886d483ca1e996a267127699c795?rik=0GePtuixsZLOtw&riu=http%3a%2f%2fnutricionsinmas.com%2fwp-content%2fuploads%2f2016%2f05%2fbeneficios-agua-coco.jpg&ehk=3Z81xJe48mr30b7WTrhii7S3g0tlY4FcVv1xVz%2fLreE%3d&risl=&pid=ImgRaw&r=0',
          price: '$6.000 - $12.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cocadas guajiras',
          description: 'Dulce de coco rallado con panela. Preparadas artesanalmente por mujeres wayúu, crujientes y dulces.',
          image: 'https://cdn.colombia.com/gastronomia/2014/01/31/cocadas-1625.gif',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Dulce de icaco',
          description: 'Fruta silvestre del desierto cocida en almíbar. Sabor único de La Guajira, tradición wayúu.',
          image: 'https://imagedelivery.net/EQ9J4E81YII5qTansvaICQ/e621e67b-5a02-42d5-f71e-df1e65267200/normal',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Enyucado wayúu',
          description: 'Dulce de yuca rallada con coco y anís, horneado. Receta tradicional del pueblo indígena wayúu.',
          image: 'https://images.squarespace-cdn.com/content/v1/63515e366f5358621712ed72/a89da573-7df4-41ca-99cb-5cdc5faf50d7/King',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Dulce de leche de cabra',
          description: 'Arequipe hecho con leche de cabra guajira. Sabor intenso y textura cremosa del desierto.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.UO73U8H4WhyIxalrKtb22AHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Alegrías de ajonjolí',
          description: 'Bolas de semillas tostadas con panela. Energéticas y crujientes, típicas del Caribe colombiano.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.yg1naD4hyWGAqgpdiZYXOgHaEv?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Dulce de coco con coco',
          description: 'Postre cremoso de leche de coco con coco rallado caramelizado. Doble concentración de coco guajiro.',
          image: 'https://gourmetopiawiki.com/wp-content/uploads/2024/10/piclumen-1728743114621.png',
          price: '$6.000 - $12.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Ranchería Utta', 
        category: 'Hospedaje wayúu', 
        location: 'Cabo de la Vela', 
        price: '$120.000 COP/noche', 
        promo: 'Experiencia cultural incluida', 
        description: 'Hospedaje tradicional wayúu en hamacas o chinchorros.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/495684142.jpg?k=04ae76e015e31dd0d927e36c250bb33edbe013cc3a1af979fbd0ae621c5ab379&o=', 
        amenities: ['Hamacas wayúu', 'Comida típica', 'Guías nativos', 'Playa privada', 'Fogatas'], 
        rating: 4.5 
      },
      { name: 'Hotel Arimaka', 
        category: '3 estrellas', 
        location: 'Riohacha', 
        price: '$180.000 COP/noche', 
        promo: 'Tour gratis', 
        description: 'Hotel malecón en Riohacha.', 
        image: 'https://th.bing.com/th/id/R.86fdf980d03be5303e20cec7926a7e76?rik=VcVV7NQX08107Q&pid=ImgRaw&r=0', 
        amenities: ['Frente al mar', 'AC', 'WiFi', 'Restaurante', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Punta Gallinas Ecolodge', 
        category: 'Eco-lodge', 
        location: 'Punta Gallinas', 
        price: '$350.000 COP/noche', 
        promo: 'Dunas de Taroa incluidas', 
        description: 'Lodge en el punto más septentrional de Sudamérica con experiencia wayúu auténtica.', 
        image: 'https://th.bing.com/th/id/R.5ff9c80c4e0f5330f9db9952118e054f?rik=NNSrdrkpt6vawQ&pid=ImgRaw&r=0', 
        amenities: ['Hamacas', 'Comidas wayúu', 'Tours Punta Gallinas', 'Dunas Taroa', 'Guía nativo'], 
        rating: 4.7 
      },
      { name: 'Hotel Gimaura Uribia', 
        category: '3 estrellas', 
        location: 'Uribia', 
        price: '$160.000 COP/noche', 
        promo: 'Tour desierto incluido', 
        description: 'Hotel en la capital indígena de Colombia, punto estratégico para explorar La Guajira.', 
        image: 'https://gimaura.com/wp-content/uploads/2023/11/51222715.jpg', 
        amenities: ['WiFi', 'Restaurante', 'AC', 'Tours Guajira', 'Parqueadero'], 
        rating: 4.1 
      },
      { name: 'Ranchería Celestial Manaure', 
        category: 'Hospedaje wayúu', 
        location: 'Manaure', 
        price: '$140.000 COP/noche', 
        promo: 'Tour salinas incluido', 
        description: 'Ranchería wayúu cerca de las Salinas de Manaure con vista al mar de sal.', 
        image: 'https://th.bing.com/th/id/R.85951a5077d34b643c849a5c94edcde0?rik=NaTnQx7R4D%2fq1w&pid=ImgRaw&r=0', 
        amenities: ['Hamacas', 'Comidas típicas', 'Tour salinas', 'Fogatas', 'Vista al mar'], 
        rating: 4.3 
      },
      { name: 'Hotel Castillo del Mar Riohacha', 
        category: '4 estrellas', 
        location: 'Riohacha', 
        price: '$250.000 COP/noche', 
        promo: '20% descuento + atardecer Caribe', 
        description: 'Hotel frente al malecón de Riohacha con piscina y vistas al Caribe guajiro.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/452156829.jpg?k=e87fc2ed8737f8908264a11e8da468f733addfcd5b29635e7e6bf3f9e66e5dac&o=&hp=1', 
        amenities: ['Piscina', 'Vista mar', 'Restaurante', 'AC', 'WiFi', 'Tours Guajira'], 
        rating: 4.5 
      },
    ],
    touristSites: [
      {
        name: 'Punta Gallinas',
        description: 'El punto más septentrional de toda Sudamérica donde el desierto guajiro abraza el mar Caribe creando paisajes surrealistas de contrastes extremos. Accesible solo en vehículos 4x4 después de 3-4 horas cruzando desierto árido desde Uribia, Punta Gallinas ofrece las famosas Dunas de Taroa (dunas de arena dorada que caen directamente al mar turquesa), Bahía Hondita (playa virgen de aguas cristalinas), el Faro de Punta Gallinas en el extremo norte, y territorios ancestrales wayúu donde rancherías tradicionales conviven con la naturaleza salvaje.',
        image: 'https://expotur-eco.com/wp-content/uploads/2019/05/Faro-Punta-Gallinas-la-Guajira-Colombia.jpg',
        hours: 'Tours de 3-4 días con operadores autorizados',
        price: 'Tour completo $950.000-$1.200.000 COP',
        duration: '3-4 días mínimo',
        highlights: [
          'Punto más septentrional de Sudamérica, extremo norte del continente',
          'Dunas de Taroa: arena dorada cayendo directamente al mar Caribe',
          'Bahía Hondita con aguas cristalinas turquesa y playa virgen',
          'Hospedaje en rancherías wayúu, experiencia cultural auténtica'
        ],
        tips: [
          'Solo accesible en 4x4, no intentes llegar por tu cuenta sin experiencia',
          'Lleva efectivo, no hay cajeros ni señal de celular en Punta Gallinas',
          'Protector solar factor 50+ y mucha agua, el calor y sol son extremos',
          'Contrata tour de al menos 3 días para disfrutar sin apuros el viaje'
        ]
      },
      {
        name: 'Cabo de la Vela',
        description: 'Santuario sagrado para el pueblo wayúu donde Juyá (la lluvia) y Pulowi (la sequía) luchan eternamente según la cosmogonía indígena, creando vientos constantes de 20-40 km/h que convirtieron el Cabo en meca del kitesurf en Colombia. El Pilón de Azúcar (cerro rocoso de 70m) ofrece vistas 360° del desierto y mar, Ojo de Agua es manantial de agua dulce en medio del desierto, y las playas del Faro y El Pilón tienen aguas turquesa perfectas. Hospedaje en hamacas wayúu, cero electricidad, solo cielo estrellado infinito.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.D2-F-Cx_h9lvmdgy3k8_mAHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso permanente 24/7, tours desde Riohacha',
        price: 'Tour 2-3 días $650.000-$850.000 COP',
        duration: '2-3 días',
        highlights: [
          'Pilón de Azúcar: cerro de 70m con vista 360° de desierto y Caribe',
          'Vientos constantes de 20-40 km/h, paraíso del kitesurf en Colombia',
          'Ojo de Agua: manantial sagrado wayúu en medio del desierto',
          'Hospedaje en hamacas bajo cielo estrellado sin contaminación lumínica'
        ],
        tips: [
          'El viento es constante y fuerte, lleva ropa ligera que se sujete bien',
          'Hospedaje básico: hamacas wayúu, baños compartidos, sin electricidad 24/7',
          'Lleva linterna frontal, las noches son completamente oscuras',
          'Respeta los sitios sagrados wayúu, pregunta antes de fotografiar personas'
        ]
      },
      {
        name: 'Salinas de Manaure',
        description: 'Las salinas marítimas artesanales más grandes de Colombia con 4,200 hectáreas de charcas donde familias wayúu extraen sal usando métodos tradicionales desde hace siglos. El agua del mar se evapora bajo el sol inclemente dejando montañas de sal blanca brillante que contrastan con el azul del cielo. Miles de flamencos rosados habitan las salmueras alimentándose de artemia, creando paisaje surrealista de aves rosadas sobre fondos blancos. La sal de Manaure abastece gran parte de Colombia y se exporta internacionalmente.',
        image: 'https://panoramacultural.com.co/media/images/articulos/2022/05/28053224.jpg',
        hours: 'Tours diarios 8:00am-4:00pm',
        price: '$20.000-$30.000 COP entrada',
        duration: '2-3 horas',
        highlights: [
          '4,200 hectáreas de salinas artesanales explotadas por familias wayúu',
          'Miles de flamencos rosados alimentándose en charcas de salmuera',
          'Montañas de sal blanca brillante contrastando con cielo azul intenso',
          'Proceso artesanal tradicional de extracción de sal marina'
        ],
        tips: [
          'Mejor hora es temprano (8:00am-10:00am) antes del calor extremo del mediodía',
          'Gafas de sol obligatorias, el reflejo del sol en la sal es cegador',
          'Los flamencos están más activos en las mañanas y atardeceres',
          'Puedes comprar sal artesanal directamente a los trabajadores wayúu'
        ]
      },
      {
        name: 'Dunas de Taroa',
        description: 'Formaciones de dunas de arena dorada de hasta 30 metros de altura que descienden dramáticamente hasta el mar Caribe creando uno de los paisajes más fotografiados de Colombia. Las dunas cambian de forma con el viento constante, creando crestas perfectas y valles. Desde la cima se obtienen vistas de 360 grados: mar turquesa infinito al norte, desierto árido al sur. Al amanecer y atardecer, la luz pinta las dunas de naranja, rosa y dorado. Bajar corriendo por las dunas hasta el agua es experiencia obligatoria.',
        image: 'https://blog.redbus.co/wp-content/uploads/2019/04/dunas-my-social-1024x1024.jpg',
        hours: 'Acceso dentro de tours a Punta Gallinas',
        price: 'Incluido en tour a Punta Gallinas',
        duration: '2-3 horas en las dunas',
        highlights: [
          'Dunas de 30m de altura cayendo directamente al mar Caribe',
          'Vistas 360°: océano al norte, desierto infinito al sur',
          'Amaneceres y atardeceres espectaculares con luz dorada',
          'Experiencia de correr/rodar por las dunas hasta el agua'
        ],
        tips: [
          'Sube las dunas en la mañana temprano o tarde, el mediodía es agotador',
          'Lleva agua abundante, subir y bajar dunas bajo el sol deshidrata rápido',
          'Protector solar en toda superficie de piel expuesta, el sol es brutal',
          'Las mejores fotos son al amanecer (6:00am) o atardecer (5:30pm)'
        ]
      },
      {
        name: 'Bahía Hondita',
        description: 'Bahía paradisíaca de aguas cristalinas color turquesa rodeada de desierto, accesible solo en 4x4 después de llegar a Punta Gallinas. La playa es virgen y casi sin turistas, con arena blanca, aguas tranquilas perfectas para nadar, snorkel con vida marina, y palmeras dispersas que ofrecen sombra escasa. El contraste entre el desierto árido circundante y las aguas caribeñas es surreal. Silencio total roto solo por olas suaves y ocasional canto de aves marinas. Es el Caribe salvaje e intocado.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.UwZ7uXqwmNn9_N5WCYfl5QHaEj?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso dentro de tours a Punta Gallinas',
        price: 'Incluido en tour a Punta Gallinas',
        duration: 'Medio día-día completo',
        highlights: [
          'Playa virgen con aguas cristalinas turquesa y arena blanca',
          'Contraste surreal entre desierto árido y Caribe paradisíaco',
          'Snorkel con peces tropicales y tortugas marinas ocasionales',
          'Silencio absoluto, playa casi sin turistas ni construcciones'
        ],
        tips: [
          'Lleva tu propio equipo de snorkel, no hay alquiler en la bahía',
          'No hay sombra artificial, las palmeras son pocas, usa protector solar',
          'El agua está cálida (28-30°C) todo el año, perfecta para nadar',
          'Respeta la naturaleza virgen, lleva tu basura de vuelta'
        ]
      },
      {
        name: 'Uribia - Capital Indígena de Colombia',
        description: 'Pueblo designado oficialmente como Capital Indígena de Colombia con 95% de población wayúu, donde la cultura ancestral wayúu se vive en cada esquina: mujeres tejiendo mochilas en las aceras, hombres con sombreros vueltiao, idioma wayuunaiki sonando en mercados, rancherías tradicionales en la periferia. El mercado central vende artesanías auténticas (mochilas wayúu, mantas, hamacas tejidas a mano), cabras vivas, productos del desierto. Es punto de partida obligatorio para Punta Gallinas y Cabo de la Vela.',
        image: 'https://www.viajarenverano.com/wp-content/uploads/2019/12/Uribia-Obelisco-768x576.jpg',
        hours: 'Pueblo accesible 24/7, mercado 6:00am-5:00pm',
        price: 'Gratis acceso, artesanías desde $30.000 COP',
        duration: '2-4 horas',
        highlights: [
          'Capital Indígena de Colombia con 95% población wayúu',
          'Mercado con artesanías auténticas: mochilas, mantas, hamacas tejidas',
          'Idioma wayuunaiki hablado cotidianamente en calles y comercios',
          'Punto de partida para tours a Punta Gallinas y Cabo de la Vela'
        ],
        tips: [
          'Compra artesanías directamente a tejedoras para apoyar economía local',
          'Aprende frases básicas en wayuunaiki: "Jamaya" (hola), "Pia wayu" (gracias)',
          'Llena tanque de gasolina y compra provisiones, última parada antes del desierto',
          'Contrata guías wayúu certificados para tours seguros y respetuosos'
        ]
      },
      {
        name: 'Riohacha y Malecón',
        description: 'Capital del departamento de La Guajira y ciudad caribeña donde el Río Ranchería desemboca en el mar, con malecón de 4km bordeando la playa urbana de arena dorada. El malecón es centro de vida social guajira: vendedores de cocadas, artesanos wayúu, restaurantes de friche y pescado frito, atardeceres espectaculares con cielo naranja reflejándose en el Caribe. El Muelle Turístico ofrece paseos en lancha. La ciudad combina arquitectura colonial con modernidad caribeña. Es puerta de entrada a La Guajira.',
        image: 'https://cdn.britannica.com/54/141154-050-A8F7F3B2/Riohacha-Colom.jpg',
        hours: 'Ciudad accesible 24/7, malecón activo 6:00am-11:00pm',
        price: 'Gratis acceso, actividades opcionales',
        duration: 'Medio día-día completo',
        highlights: [
          'Malecón de 4km bordeando playa caribeña con atardeceres espectaculares',
          'Gastronomía guajira: friche de chivo, pescado frito, cocadas artesanales',
          'Muelle Turístico con paseos en lancha y vista del Caribe',
          'Centro histórico con arquitectura colonial y mercado de artesanías wayúu'
        ],
        tips: [
          'El atardecer desde el malecón (5:30pm-6:30pm) es imperdible',
          'Prueba friche de chivo en restaurantes tradicionales wayúu',
          'El mercado de artesanías tiene mejores precios que Bogotá o Cartagena',
          'Usa el malecón para trotar/caminar en las mañanas frescas (6:00am-8:00am)'
        ]
      },
      {
        name: 'Santuario de Fauna y Flora Los Flamencos',
        description: 'Área protegida de 7,682 hectáreas que incluye lagunas costeras, manglares, bosque seco tropical y playas donde habitan más de 15,000 flamencos rosados (Phoenicopterus ruber) que migran desde el Caribe. Las lagunas de Navío Quebrado, Ciénaga Grande y Tocoromanes son alimentadas por aguas saladas y dulces creando ecosistema único. Además de flamencos, el santuario alberga garzas, pelícanos, ibis, reptiles y 108 especies de aves. Tours en canoa permiten acercarse a las colonias de flamencos sin perturbarlas.',
        image: 'https://www.semana.com/resizer/v2/J3KEHOS5HVHLFLPPNJCHMSLIGI.jpg?auth=f849589d379a2046ca2f53ae67af801c5637c4f913518c7bf82b499e2240a5f2&smart=true&quality=75&width=1280&height=720',
        hours: 'Mar-Dom 8:00am-4:00pm',
        price: '$18.500 COP entrada + tour en canoa $40.000 COP',
        duration: '3-4 horas',
        highlights: [
          'Más de 15,000 flamencos rosados en lagunas costeras protegidas',
          'Tours en canoa tradicional para observar flamencos de cerca',
          'Ecosistema único de lagunas, manglares y bosque seco tropical',
          '108 especies de aves incluyendo garzas, pelícanos e ibis'
        ],
        tips: [
          'Mejor época para flamencos es noviembre-abril (mayor concentración)',
          'Lleva binoculares y cámara con buen zoom para fotografía de aves',
          'Los tours en canoa son temprano en la mañana (7:00am-9:00am)',
          'Usa repelente biodegradable y ropa de manga larga para mosquitos'
        ]
      },
      {
        name: 'Playas de Mayapo',
        description: 'Serie de playas vírgenes entre Riohacha y Manaure con arena dorada, aguas turquesa, palmeras dispersas y casi sin turistas. Mayapo es pueblo pesquero wayúu donde se puede observar pesca artesanal tradicional, comprar pescado fresco recién capturado, y aprender técnicas ancestrales de pesca. Las playas son perfectas para kitesurf por vientos constantes, snorkel en arrecifes cercanos, y simplemente relajarse bajo palmeras escuchando las olas. Ambiente tranquilo y auténtico, sin hoteles grandes ni desarrollo turístico masivo.',
        image: 'https://tse2.mm.bing.net/th/id/OIP.FfnwIPGti3bv7yXxuhLwVQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre 24/7',
        price: 'Gratis acceso',
        duration: 'Medio día-día completo',
        highlights: [
          'Playas vírgenes con arena dorada y aguas turquesa cristalinas',
          'Pueblo pesquero wayúu con pesca artesanal tradicional',
          'Vientos constantes perfectos para kitesurf y windsurf',
          'Ambiente auténtico sin desarrollo turístico masivo'
        ],
        tips: [
          'Llega temprano (7:00am-8:00am) para ver pescadores regresar con pesca del día',
          'Lleva tu propia comida y agua, opciones de restaurantes son limitadas',
          'Si practicas kitesurf, este es spot menos conocido que Cabo de la Vela',
          'Respeta las redes de pesca y pregunta antes de fotografiar pescadores'
        ]
      },
      {
        name: 'Cerro Kamash (Pilón de Azúcar)',
        description: 'Formación rocosa de 70 metros de altura en el Cabo de la Vela considerada sagrada por el pueblo wayúu como residencia de Mareiwa, el ser supremo creador. La subida de 30 minutos por sendero rocoso recompensa con vistas panorámicas de 360 grados: desierto guajiro extendiéndose infinitamente hacia el sur, mar Caribe brillando turquesa al norte, playas del Cabo de la Vela, Ojo de Agua, rancherías wayúu dispersas. Al amanecer o atardecer, la luz transforma el paisaje en espectáculo de colores dorados, naranjas y rojos.',
        image: 'https://tse4.mm.bing.net/th/id/OIP.faa74jehXWaHdWd3k1c-jgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        hours: 'Acceso libre durante tours al Cabo de la Vela',
        price: 'Incluido en hospedaje/tour Cabo de la Vela',
        duration: '1-2 horas (subida, cumbre, bajada)',
        highlights: [
          'Sitio sagrado wayúu, residencia de Mareiwa el creador',
          'Vista 360° del desierto guajiro y mar Caribe desde 70m de altura',
          'Subida de 30 minutos con sendero rocoso accesible',
          'Amaneceres y atardeceres espectaculares con panorámica completa'
        ],
        tips: [
          'Sube al amanecer (5:30am) o atardecer (5:00pm) para mejores vistas y fotos',
          'Lleva agua abundante, no hay sombra en la subida ni cumbre',
          'Usa zapatos cerrados con buen agarre, las rocas pueden ser resbalosas',
          'Respeta el sitio sagrado, no dejes basura ni hagas ruido excesivo'
        ]
      }
    ]
  },

  'Huila': {
    name: 'Huila',
    region: 'Huila',
    description: 'Desierto de la Tatacoa y San Agustín.',
    price: 'Desde $390.000 COP',
    image: 'https://th.bing.com/th/id/R.878c1934655d2b3c7b5c679b865b074b?rik=DLfrhmrkNDMGyg&riu=http%3a%2f%2f4.bp.blogspot.com%2f-M6mBOOs0CFs%2fTa7dKKB1W4I%2fAAAAAAAANX4%2fP9o8eEYr65c%2fs1600%2fNEIVA%2bHUILA%2bCOLOMBIA%2b%2bDESDE%2bEL%2bAIRE%2b1.jpg&ehk=tmIsjGRsqq6szZr64%2b26VPsSuqXHOVVeBj%2fXl5v1T10%3d&risl=&pid=ImgRaw&r=0',
    gallery: [
      'https://www.triviantes.com/wp-content/uploads/2022/12/turismo-en-huila-6.jpg',
      'https://regioncentralrape.gov.co/wp-content/uploads/2022/10/El-Huila-tiene-uno-de-los-patrimonios-turi%CC%81sticos-ma%CC%81s-hermosos-del-pai%CC%81s.jpg',
      'https://cdn.colombia.com/images/v2/turismo/sitios-turisticos/huila/parque-arqueologico-san-agustin-huila-800.jpg', 
    ],
    highlights: ['Neiva', 'Desierto de la Tatacoa', 'San Agustín', 'Estrecho del Magdalena'],
    detailedInfo: {
      history: 'Huila es tierra de misterios arqueológicos y paisajes contrastantes, donde las culturas precolombinas dejaron su legado más impresionante en el Parque Arqueológico de San Agustín, declarado Patrimonio de la Humanidad. Aquí, entre colinas verdes y cafetales, se encuentran cientos de estatuas megalíticas talladas hace más de 3,000 años: guerreros de piedra, jaguares, dioses con colmillos, figuras que custodian tumbas antiguas y guardan secretos que arqueólogos aún intentan descifrar.',
      climate: 'Cálido en valle y Tatacoa (28-38°C), templado en zona cafetera (18-24°C)',
      bestTime: 'Junio-agosto y diciembre-febrero (seco en Tatacoa); todo el año para San Agustín',
      population: '1.2 millones de habitantes'
    },
    tourPlans: [
      { name: 'San Agustín Arqueológico', 
        duration: '3 días / 2 noches', 
        price: '$520.000 COP', 
        description: 'Explora el parque arqueológico más importante de Colombia con estatuas de 3,000 años.', 
        image: 'https://visitmycolombia.com/wp-content/uploads/2025/08/parc-archeologique-de-san-agustin-colombie-2048x1213.jpg', 
        includes: ['Hotel', 'Desayunos', 'Entradas parques', 'Guía arqueológico', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Parque Arqueológico', 
          activities: ['Llegada a San Agustín', 'Parque arqueológico principal', 'Bosque de las Estatuas', 'Fuente de Lavapatas', 'Museo arqueológico'] 
        },
        { day: 2, title: 'Sitios Secundarios', 
          activities: ['Alto de los Ídolos', 'Alto de las Piedras', 'Estrecho del Magdalena', 'Cabalgata opcional', 'Cascadas'] 
        },
        { day: 3, title: 'Última Mañana', 
          activities: ['Mercado artesanal', 'Miradores', 'Café local', 'Regreso'] 
        }
      ]},
      { name: 'Desierto de la Tatacoa', 
        duration: '2 días / 1 noche', 
        price: '$380.000 COP', 
        description: 'Astronomía y paisajes desérticos en el segundo desierto más grande de Colombia.', 
        image: 'https://www.premiumtripinc.com/wp-content/uploads/2020/06/desierto-de-la-tatacoa.jpg', 
        includes: ['Hospedaje', 'Alimentación', 'Tour desierto', 'Observatorio', 'Guía'], 
        itinerary: [
        { day: 1, title: 'Explora el Desierto', 
          activities: ['Neiva-Villavieja', 'Desierto rojo (Cuzco)', 'Caminata laberintos', 'Piscina natural', 'Observación astronómica nocturna'] 
        },
        { day: 2, title: 'Desierto Gris', 
          activities: ['Amanecer fotográfico', 'Desierto gris (Los Hoyos)', 'Fósiles', 'Valle de los Xilópalos', 'Regreso'] 
        }
      ]},
      { name: 'Estrecho del Magdalena Aventura', 
        duration: '1 día', price: '$180.000 COP', 
        description: 'Conoce el punto donde el río más importante de Colombia mide solo 2.20 metros de ancho.', 
        image: 'https://tse2.mm.bing.net/th/id/OIP.b-eei4jxt2lHZdfbijtk5wHaE-?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entrada'], 
        itinerary: [
        { day: 1, title: 'Nacimiento Magdalena', 
          activities: ['Salida desde San Agustín', 'Estrecho del Magdalena (2.20m de ancho)', 'Salto sobre el río', 'Explicación hidrográfica', 'Caminata ecológica', 'Almuerzo típico', 'Regreso'] 
        }
      ]},
      { name: 'Astronomía Tatacoa Premium', 
        duration: '1 día', 
        price: '$220.000 COP', 
        description: 'Noche de astronomía profesional en el mejor cielo de Colombia.', 
        image: 'https://cr00.epimg.net/emisora/imagenes/2017/11/11/neiva/1510407039_224314_1510407190_noticia_normal.jpg', 
        includes: ['Transporte', 'Observatorio profesional', 'Charla astrónomo', 'Cena', 'Telescopios'], 
        itinerary: [
        { day: 1, title: 'Noche Estelar', 
          activities: ['Llegada Tatacoa al atardecer', 'Cena desierto', 'Charla astronomía', 'Observación con telescopios profesionales', 'Vía Láctea visible', 'Constelaciones del sur', 'Regreso nocturno'] 
        }
      ]},
      { name: 'Cascadas y Aventura San Agustín', 
        duration: '2 días / 1 noche', 
        price: '$420.000 COP', 
        description: 'Combina arqueología con aventura acuática en las cascadas de San Agustín.', 
        image: 'https://tse1.mm.bing.net/th/id/OIP.qKGvmLnAoZNdhE0omnXuDQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Hotel', 'Alimentación', 'Tours', 'Cabalgata', 'Guía'], 
        itinerary: [
        { day: 1, title: 'Cascadas', 
          activities: ['Salida cabalgata', 'Cascadas de Mortiño', 'Salto de Bordones (400m altura)', 'Baño natural', 'Regreso a caballo'] 
        },
        { day: 2, title: 'Arqueología', 
          activities: ['Alto de los Ídolos', 'Estatuas megalíticas', 'Cultura San Agustín', 'Artesanías', 'Regreso'] 
        }
      ]},
      { name: 'Café del Huila Premium', 
        duration: '2 días / 1 noche', 
        price: '$450.000 COP', 
        description: 'Descubre por qué el café del Huila es reconocido mundialmente.', 
        image: 'https://tse1.mm.bing.net/th/id/OIP.UN8CSjUCyIBQAIQVemz8gwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Hacienda cafetera', 'Alimentación', 'Tour café completo', 'Catación', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Finca Cafetera', 
          activities: ['Llegada hacienda cafetera', 'Proceso completo del café', 'Recolección manual', 'Beneficio y secado', 'Tostión', 'Catación profesional', 'Alojamiento finca'] 
        },
        { day: 2, title: 'Cultura Cafetera', 
          activities: ['Desayuno cafetero', 'Historia del café huilense', 'Compra café premium', 'Paisaje Cultural', 'Regreso'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'El Regio', 
        type: 'Comida huilense', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Restaurante tradicional con asado huilense y tamales.', 
        image: 'https://media.licdn.com/dms/image/sync/v2/D4E27AQGVHiDdHU27lw/articleshare-shrink_1280_800/articleshare-shrink_1280_800/0/1744661629937?e=2147483647&v=beta&t=hUF73hCwgSciWr6owyTFqtlUwLF1AwlSzQSZWOFE480', 
        specialties: ['Asado huilense', 'Tamal huilense', 'Bizcocho de achira'], 
        rating: 4.6 
      },
      { name: 'La Tatacoa', 
        type: 'Cocina regional', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Comida típica con vista al desierto.', 
        image: 'https://th.bing.com/th/id/R.a8d59526e8876df10d478821be840fb2?rik=CnSmGOt0qXqnrg&pid=ImgRaw&r=0', 
        specialties: ['Carne a la llanera', 'Mojarra frita', 'Viudo de pescado'], 
        rating: 4.4 
      }
    ],
    gastronomy: {
      description: 'La gastronomía huilense combina preparaciones del valle cálido con influencias de la región andina.',
      typicalDishes: [
        { name: 'Asado Huilense', 
          description: 'Cerdo asado con especias típicas, acompañado de insulso y arepa.', 
          image: 'https://tse1.mm.bing.net/th/id/OIP.OgiriakNBdMhIjY20qyA4gHaEA?rs=1&pid=ImgDetMain&o=7&rm=3', 
          price: '$28.000 - $42.000 COP' 
        },
        { name: 'Tamal Huilense', 
          description: 'Tamal grande con arroz, carne de cerdo, pollo, garbanzo y huevo.', 
          image: 'https://th.bing.com/th/id/R.bf6f3bca5eaab32891f0b19dfa926566?rik=%2bUqtx%2fSMPr%2fC%2bw&riu=http%3a%2f%2f1.bp.blogspot.com%2f-VIbF-1h7s_M%2fULrjU2e0K4I%2fAAAAAAAAABs%2f8EZpF9K-08I%2fs1600%2fstore-8.jpg&ehk=E6S5h06ECMnhWkNfJVaTmzmp0Y6tOaQQ9oLeFkm80T4%3d&risl=&pid=ImgRaw&r=0', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Bizcocho de Achira', 
          description: 'Pan dulce hecho con harina de achira, especialidad huilense.', 
          image: 'https://www.cocina-colombiana.com/base/stock/Recipe/bizcocho-de-achira/bizcocho-de-achira_web.jpg.webp',
          price: '$3.000 - $6.000 COP' 
        },
        { name: 'Insulso', 
          description: 'Masa de yuca y queso que acompaña el asado huilense.', 
          image: 'https://cdn.colombia.com/sdi/2020/01/17/platos-tradicionales-insulsos-huilenses-802616.jpg', 
          price: '$8.000 - $12.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Masato de arroz huilense',
          description: 'Bebida fermentada de arroz con panela, canela y clavo. Refrescante y dulce, tradición del sur colombiano.',
          image: 'https://tse3.mm.bing.net/th/id/OIP.h9odrYl91uLNfnFXVPhsjwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.500 - $7.000 COP'
        },
        {
          name: 'Guarapo de caña',
          description: 'Jugo fresco de caña de azúcar recién molida. Energizante natural de las fincas huilenses.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.NNnMvB0I0jDirmRlC_e5hwHaFa?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Chicha de maíz huilense',
          description: 'Bebida ancestral de maíz fermentado. Herencia indígena del pueblo Yalcón y Tama.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.gIC0joRsW5PXovRxqzluJQHaFK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Café del Huila',
          description: 'Café premium del sur colombiano, reconocido mundialmente. Cultivado en San Agustín y Pitalito, perfil cítrico.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.n-dFoLo5-8NRCWWbJa3hUwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.500 - $15.000 COP'
        },
        {
          name: 'Aguapanela con limón',
          description: 'Panela disuelta en agua fría con limón. Hidratante para el calor de Neiva y la Tatacoa.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.HieGATJxAK4VahJvN-qd7gHaFD?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Jugo de lulo huilense',
          description: 'Lulo de los huertos del Huila, sabor ácido y refrescante. Rico en vitamina C.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2025/02/lulo-juice-720x720.jpg',
          price: '$4.000 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Achiras del Huila',
          description: 'Galletas crujientes de almidón de achira. Especialidad huilense famosa en todo Colombia, textura única.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.RtFb-xmOAmNOvQfjIH-hTQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP (paquete)'
        },
        {
          name: 'Quesillo huilense',
          description: 'Postre cremoso de leche cuajada con melado de panela. Suave como flan, sabor tradicional del Huila.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.tsvRJDvODWVwc36wvaG7GwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Gelatina de pata',
          description: 'Postre tradicional de colágeno de pata de res con panela y canela. Textura gelatinosa única del Huila.',
          image: 'https://eltiempomx.com/i/2022/10/634751c547a5d.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Melcochas huilenses',
          description: 'Dulce artesanal de panela estirada y aireada hasta color dorado. Chicloso y dulce, artesanía comestible.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.16W5kJv5vO1F3yz2e1HXdAHaG_?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Bizcocho de achira',
          description: 'Pan dulce esponjoso de harina de achira. Se come con chocolate o queso, icónico del Huila.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.bOWn9MOnRlWP9-tdu9w5FwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$3.000 - $6.000 COP c/u'
        },
        {
          name: 'Cuajada con melao',
          description: 'Queso fresco cuajado con miel espesa de panela. Contraste perfecto entre salado y dulce.',
          image: 'https://tse1.mm.bing.net/th/id/OIP.A_eeKEe3mapZOusM9bHx2gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Akawanka Lodge', 
        category: 'Eco-lodge', 
        location: 'San Agustín', 
        price: '$220.000 COP/noche', 
        promo: 'Tour arqueológico incluido', 
        description: 'Lodge ecológico con vista a montañas.', 
        image: 'https://www.thehotelguru.com/_images/9e/36/9e36df2a3e229a036280eac37c5cfc21/akawanka-lodge-s1180x560.jpg', 
        amenities: ['Naturaleza', 'Piscina', 'Restaurante', 'Tours', 'Jardines'], 
        rating: 4.7 
      },
      { name: 'Hospedaje Tatacoa', 
        category: 'Hostal', 
        location: 'Desierto Tatacoa', 
        price: '$80.000 COP/noche', 
        promo: 'Observatorio gratis', 
        description: 'Hospedaje sencillo en el desierto con observatorio.', 
        image: 'https://tse1.mm.bing.net/th/id/OIP.rzxN13jJhjnMfbznafDtrQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', 
        amenities: ['Hamacas', 'Piscina', 'Observatorio', 'Tours', 'Restaurante básico'], 
        rating: 4.2 
      },
      { name: 'Hotel Neiva Plaza', 
        category: '4 estrellas', 
        location: 'Neiva', 
        price: '$230.000 COP/noche', 
        promo: 'Desayuno huilense incluido', 
        description: 'Hotel moderno en la capital del Huila, ideal para explorar el departamento.', 
        image: 'https://th.bing.com/th/id/OIP.v7VONCiI00C0dM-OSG6V6AHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Bar', 'Gimnasio', 'Parking'], 
        rating: 4.4 
      },
      { name: 'Finca Hotel Pitalito', 
        category: 'Lodge', 
        location: 'Pitalito', 
        price: '$190.000 COP/noche', 
        promo: 'Tour café huilense', 
        description: 'Lodge campestre en Pitalito, puerta de entrada a San Agustín y la zona cafetera del Huila.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/648135041.jpg?k=42e02f9edfed913c3c85992e187de9e905469356c15e37415aa58ee572f089f8&o=&hp=1', 
        amenities: ['Jardines', 'Piscina', 'Restaurante', 'Tour café', 'WiFi'], 
        rating: 4.5 
      },
      { name: 'Hostal La Tatacoa', 
        category: 'Hostal', 
        location: 'Villavieja', 
        price: '$90.000 COP/noche', 
        promo: 'Caminata desierto gratis', 
        description: 'Hostal artesanal en el corazón del Desierto de la Tatacoa con pozas naturales cercanas.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/2e/0e/94/f7/tubohotel-la-tatacoa.jpg', 
        amenities: ['Piscina natural', 'Restaurante', 'Observatorio', 'Hamacas', 'WiFi'], 
        rating: 4.3 
      },
      { name: 'Hotel Timana Huila', 
        category: '3 estrellas', 
        location: 'Pitalito', 
        price: '$160.000 COP/noche', 
        promo: 'Tour Cueva de los Guácharos', 
        description: 'Hotel en Pitalito con tours a la Cueva de los Guácharos y San Agustín.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/21/6d/92/cd/atrio.jpg', 
        amenities: ['WiFi', 'Restaurante', 'AC', 'Tours', 'Parqueadero'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Parque Arqueológico San Agustín', 
        description: 'Mayor necrópolis prehispánica de América con estatuas monumentales.', 
        image: 'https://th.bing.com/th/id/R.01b7d7f96609e4930b34871cc48b1fc6?rik=GfhdFlDqJS%2fUWQ&pid=ImgRaw&r=0', 
        hours: 'Todos los días 8am-4pm', 
        price: '$25.000 COP nacionales', 
        duration: '1-2 días' 
      },
      { name: 'Desierto de la Tatacoa', 
        description: 'Segundo desierto más grande de Colombia con paisajes rojos y grises.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP.PqyEEOvjzj8ftdEG2O0-dAHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3', 
        hours: 'Acceso libre', 
        price: 'Tours desde $80.000 COP', 
        duration: '1-2 días' 
      },
      { name: 'Estrecho del Magdalena', 
        description: 'El río Magdalena se reduce a solo 2 metros de ancho.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP._-Dm1lml6AtOyt3CUvjitAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3', 
        hours: 'Todos los días', 
        price: '$5.000 COP', 
        duration: '1 hora' 
      }
    ]
  },

  'Risaralda': {
    name: 'Risaralda',
    region: 'Risaralda',
    description: 'Eje Cafetero con Pereira y termales.',
    price: 'Desde $310.000 COP',
    image: 'https://th.bing.com/th/id/R.17bedba68478c33a6b700ed19b4cec76?rik=d3vlR08UglMY7A&pid=ImgRaw&r=0',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/58/b8/b7/termales-balneario-santa.jpg?w=1200&h=700&s=1',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGHLlACy19hh6J2L1DQCa5nYNcynkVYEungg&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4uiy1KHafnvjTzxBYG_TOJ0wbDwxuO43mkw&s',


    ],
    highlights: ['Pereira', 'Santa Rosa de Cabal', 'Termales', 'Parque Ucumarí'],
    detailedInfo: {
      history: 'Risaralda es el corazón verde del Eje Cafetero, tierra de termales humeantes y montañas cubiertas de cafetales que forman parte del Paisaje Cultural Cafetero, Patrimonio de la Humanidad. Pereira, su capital pujante, es puerta de entrada a experiencias únicas: Santa Rosa de Cabal ofrece los Termales de San Vicente, aguas termales naturales que brotan de la montaña creando pozas de temperatura perfecta para relajarse mientras se admiran cascadas.',
      climate: 'Templado de montaña, 18-25°C, clima primaveral agradable todo el año',
      bestTime: 'Todo el año (clima estable); evitar abril-mayo y octubre-noviembre (picos de lluvia)',
      population: '950,000 habitantes'
    },
    tourPlans: [
      { name: 'Termales y Café', 
        duration: '2 días / 1 noche', 
        price: '$380.000 COP', 
        description: 'Relájate en termales y conoce fincas cafeteras.', 
        image: 'https://lirp.cdn-website.com/8d5b5412/dms3rep/multi/opt/hoteles+en+Santar+Rosa+de+Cabal-+termales-1920w.jpg', 
        includes: ['Hotel termal', 'Entrada termales', 'Tour café', 'Alimentación', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Termales', 
          activities: ['Llegada a Santa Rosa', 'Termales de San Vicente', 'Piscinas naturales', 'Masaje', 'Hotel termal'] 
        },
        { day: 2, title: 'Café y Naturaleza', 
          activities: ['Finca cafetera', 'Proceso del café', 'Parque Ucumarí', 'Avistamiento fauna', 'Regreso'] 
        }
      ]},
      { name: 'Aventura Otún Quimbaya', 
        duration: '3 días / 2 noches', 
        price: '$450.000 COP', 
        description: 'Ecoturismo en el Santuario de Fauna y Flora Otún Quimbaya.', 
        image: 'https://aventurecolombia.com/wp-content/uploads/2020/08/SFF-Otun-Quimbaya-Colombia-Jordan-@MathieuPerrot-Bohringer-1.jpg', 
        includes: ['Eco-lodge', 'Alimentación', 'Guía naturalista', 'Senderos', 'Observación fauna'], 
        itinerary: [
        { day: 1, title: 'Llegada', 
          activities: ['Pereira-santuario', 'Caminata introductoria', 'Laguna del Otún', 'Observación aves', 'Instalación'] 
        },
        { day: 2, title: 'Exploración', 
          activities: ['Senderos ecológicos', 'Avistamiento perezosos', 'Monos aulladores', 'Cascadas', 'Fotografía naturaleza'] 
        },
        { day: 3, title: 'Despedida', 
          activities: ['Última caminata', 'Café local', 'Regreso a Pereira'] 
        }
      ]},
      { name: 'Pereira City Tour', 
        duration: '1 día', 
        price: '$150.000 COP', 
        description: 'Conoce la capital risaraldense con sus parques y monumentos.', 
        image: 'https://tse4.mm.bing.net/th/id/OIP.6mp9q7dFEPVidmND9xYhgAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'], 
        itinerary: [
        { day: 1, title: 'Pereira', 
          activities: ['Bolívar Desnudo', 'Catedral', 'Parque del Lago Uribe', 'Jardín Botánico', 'Almuerzo', 'Viaducto César Gaviria', 'Mirador La Cancela'] 
        }
      ]},
      { name: 'Marsella Colonial', 
        duration: '1 día', 
        price: '$180.000 COP', 
        description: 'Visita el pueblo cafetero mejor preservado de Risaralda.', 
        image: 'https://th.bing.com/th/id/R.830c77be2a54ff67cb9a6a7e4e7a6864?rik=yl9NzF18LFatuA&pid=ImgRaw&r=0', 
        includes: ['Transporte', 'Guía', 'Almuerzo típico', 'Tour café'], 
        itinerary: [
        { day: 1, title: 'Marsella', 
          activities: ['Arquitectura cafetera', 'Plaza principal', 'Finca cafetera', 'Miradores', 'Artesanías', 'Café marsellés'] 
        }
      ]},
      { name: 'Parque Ukumarí Completo', 
        duration: '2 días / 1 noche', 
        price: '$420.000 COP', 
        description: 'Camping y trekking en el Parque Nacional Ucumarí.', 
        image: 'https://tse4.mm.bing.net/th/id/OIP.hx95BowkvLw2Q0EfIiZWvAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Camping', 'Alimentación', 'Guía', 'Equipo', 'Entrada parque'], 
        itinerary: [
        { day: 1, title: 'Inmersión', 
          activities: ['Entrada parque', 'Caminata 5km', 'Campamento', 'Avistamiento fauna', 'Fogata'] 
        },
        { day: 2, title: 'Exploración', 
          activities: ['Amanecer en bosque', 'Caminata larga', 'Cascadas', 'Aves endémicas', 'Regreso'] 
        }
      ]},
      { name: 'Fin de Semana Termal', 
        duration: '2 días / 1 noche', 
        price: '$350.000 COP', 
        description: 'Relájate en termales con spa y masajes.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP.tC7TC3m2sUdb7T1E3WHWnwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3', 
        includes: ['Hotel termal', 'Desayunos', 'Termales ilimitadas', 'Masaje', 'Spa'], 
        itinerary: [
        { day: 1, title: 'Relax Total', 
          activities: ['Llegada termales', 'Piscinas naturales', 'Masaje terapéutico', 'Cena', 'Termales nocturnas'] 
        },
        { day: 2, title: 'Última Sesión', 
          activities: ['Desayuno', 'Última sesión termal', 'Spa facial', 'Almuerzo', 'Check-out'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'La Ruana', 
        type: 'Comida paisa', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Restaurante tradicional paisa con bandeja y sancocho.', 
        image: 'https://trabajadorinmigrante.com/wp-content/uploads/2018/03/web-fachadaruana-1024x399.jpg', 
        specialties: ['Bandeja paisa', 'Sancocho', 'Trucha'], 
        rating: 4.5 
      },
      { name: 'Helena Adentro', 
        type: 'Gourmet', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Alta cocina con productos del Eje Cafetero.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP.yVYre_eEPqPez0aBkstx6wHaFS?rs=1&pid=ImgDetMain&o=7&rm=3', 
        specialties: ['Menú degustación', 'Café gourmet', 'Postres'], 
        rating: 4.8 
      }
    ],
    gastronomy: {
      description: 'Gastronomía del Eje Cafetero con influencias paisas y productos locales.',
      typicalDishes: [
        { name: 'Bandeja Paisa', 
          description: 'Frijoles, carne, chicharrón, huevo, aguacate, arepa y plátano.', 
          image: 'https://recetasdecocina.elmundo.es/wp-content/uploads/2025/05/bandeja-paisa-1024x683.jpg', 
          price: '$22.000 - $35.000 COP' 
        },
        { name: 'Trucha Arcoíris', 
          description: 'Trucha fresca de criaderos locales.', 
          image: 'https://thumbs.dreamstime.com/b/comida-asada-la-parilla-de-la-trucha-de-arco-iris-18087387.jpg', 
          price: '$25.000 - $38.000 COP' 
        },
        { name: 'Sancocho de Gallina', 
          description: 'Sopa tradicional con gallina criolla y verduras.', 
          image: 'https://images-gmi-pmc.edge-generalmills.com/a32379ab-65fb-4242-9e07-28fbb087524e.jpg', 
          price: '$18.000 - $28.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Café de altura risaraldense',
          description: 'Café premium de las montañas de Risaralda, cultivado a más de 1,600 msnm. Notas afrutadas y cuerpo balanceado.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.EpxsUbm_5PJRhjd3obqCdAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.500 - $15.000 COP'
        },
        {
          name: 'Aguapanela con queso',
          description: 'Panela disuelta en agua caliente con trozos de queso campesino que se derriten. Tradicional del eje cafetero.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/02/agua-de-panela-1595-1.gif',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Chocolate santafereño',
          description: 'Chocolate espeso con agua o leche, servido con queso y pan. Herencia colonial paisa.',
          image: 'https://th.bing.com/th/id/R.9b0702dbc4d5861878f622e4bbec04c1?rik=c6mpL9PcK3%2fYYA&pid=ImgRaw&r=0',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Guarapo de caña',
          description: 'Jugo fresco de caña de azúcar de trapiches locales. Dulce natural de las fincas risaraldenses.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.gz89MCwjsLd3hUlutxnSYAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Mazamorra con panela',
          description: 'Bebida espesa de maíz blanco cocido con leche y panela. Nutritiva y tradicional paisa.',
          image: 'https://tse2.mm.bing.net/th/id/OIP.tFmsFtXh3AwEnWHT-pyTywHaFK?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Jugo de lulo de las montañas',
          description: 'Lulo fresco de los cultivos de Risaralda. Ácido y refrescante, rico en vitamina C.',
          image: 'https://www.elpais.com.co/resizer/v2/ODPSCGHQKBAXDKI7K7TGFO3LMI.jpg?auth=9ef64fa67da978be5bc98dbb9f7047beb00dddffc3f6b6ca557641172a3e76bb&smart=true&quality=75&width=1280&fitfill=false',
          price: '$4.000 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe risaraldense',
          description: 'Dulce de leche artesanal cremoso hecho con leche de la región. Cocción lenta y tradicional.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.3lbEKwwD9eVlKN4J6xFyKAHaFE?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Brevas con arequipe',
          description: 'Higos verdes cocidos en almíbar de panela, servidos con arequipe casero. Dulce paisa tradicional.',
          image: 'https://i.pinimg.com/originals/83/de/db/83dedba50c282a64cfa4ab3338e5c505.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Postre de natas',
          description: 'Natas de leche fresca mezcladas con panela rallada. Cremoso y dulce de las fincas lecheras.',
          image: 'https://tse4.mm.bing.net/th/id/OIP.j3B271jL0gVVKPUBflNj9AHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Buñuelos risaraldenses',
          description: 'Bolitas fritas de masa de maíz y queso. Crujientes por fuera, esponjosas por dentro.',
          image: 'https://www.eluniversal.com.co/resizer/v2/receta-de-bunuelos-colombianos-trucos-para-que-queden-crujientes-redondos-y-esponjosos-7MUJEQXT5BATTENZX4IZA2QSAM.jpg?auth=baa66b5dbf82c5348b4721aa6795a28f28822ce15c9274dd54cfd69c2b823cb2&smart=true&width=1200&height=800&quality=70',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Natilla con buñuelos',
          description: 'Natilla cremosa de maíz y panela servida con buñuelos calientes. Postre navideño del eje cafetero.',
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/APN5QZ4ZW5CL7MRQPLVBS7B3TI.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Bocadillo con queso',
          description: 'Dulce compacto de guayaba acompañado con queso campesino. Combinación clásica paisa.',
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/11/Receta-de-Bocadillo-con-Queso.jpg',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Termales de Santa Rosa', 
        category: 'Resort termal', 
        location: 'Santa Rosa de Cabal', 
        price: '$280.000 COP/noche', 
        promo: 'Spa incluido', 
        description: 'Resort con piscinas termales naturales.', 
        image: 'https://tse4.mm.bing.net/th/id/OIP.JU4OocRAyuBM8ryTEM0ejQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3', 
        amenities: ['Termales', 'Spa', 'Restaurante', 'Senderos', 'Cascada'], 
        rating: 4.7 
      },
      { name: 'Sazagua Hotel', 
        category: '3 estrellas', 
        location: 'Pereira', 
        price: '$180.000 COP/noche', 
        promo: 'Desayuno gratis', 
        description: 'Hotel campestre cerca de Pereira.', 
        image: 'https://www.sazagua.com/wp-content/uploads/2024/07/banner-sazagiua-home-2.webp', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Zonas verdes', 'Parqueadero'], 
        rating: 4.4 
      },
      { name: 'Hotel Movich Pereira', 
        category: '5 estrellas', 
        location: 'Pereira', 
        price: '$380.000 COP/noche', 
        promo: 'Desayuno + spa 20% off', 
        description: 'Hotel de lujo en Pereira con spa y restaurante de cocina cafetera gourmet.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/46401892.jpg?k=1b2b1f23decc3b47a99082cfad365fc7b7042e58a497adf2940d71750762538a&o=', 
        amenities: ['Spa', 'Piscina', 'Restaurante gourmet', 'WiFi', 'Gimnasio', 'Bar'], 
        rating: 4.8 
      },
      { name: 'Hacienda Termales Balneario', 
        category: 'Resort', 
        location: 'Santa Rosa de Cabal', 
        price: '$320.000 COP/noche', 
        promo: 'Termales ilimitadas', 
        description: 'Resort termal de montaña con cascadas naturales y bosque de niebla.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/28/3d/a3/hacienda-termales-la.jpg?w=500&h=-1&s=1', 
        amenities: ['Termales', 'Cascadas', 'Spa', 'Restaurante', 'Senderos ecológicos'], 
        rating: 4.7 
      },
      { name: 'Hostal Café y Camino Pereira', 
        category: 'Hostal', 
        location: 'Pereira', 
        price: '$100.000 COP/noche', 
        promo: 'Catación de café gratis', 
        description: 'Hostal con identidad cafetera en el centro de Pereira, fácil acceso a termales y fincas.', 
        image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9c6bVrqwMJFs5ecOT1BGQ4vqBhKp7DWkfpYh-JO4YrmP6R4dfyTa15hPp1RZ-AcHIfe1wq7San0s4jqEeFkYBdfvlv_qCEN-IcKuxb_wp_OqMWbUVn2MLRbatVyrX_5_puTlzDWsoB-8/w1200-h630-p-k-no-nu/fachadas.png', 
        amenities: ['WiFi', 'Cocina', 'Terraza', 'Catación café', 'Tours termales'], 
        rating: 4.4 
      },
      { name: 'Finca Hotel Marsella Risaralda', 
        category: 'Lodge', 
        location: 'Marsella', 
        price: '$210.000 COP/noche', 
        promo: 'Tour cafetero + jardín botánico', 
        description: 'Finca hotel en Marsella, uno de los pueblos más conservados del Eje Cafetero.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/ef/f1/22/getlstd-property-photo.jpg?w=1200&h=-1&s=1', 
        amenities: ['Cafetal', 'Jardín botánico', 'Piscina', 'Desayuno', 'WiFi'], 
        rating: 4.6 
      },
    ],
    touristSites: [
      {
        name: 'Termales de Santa Rosa',
        description: 'Aguas termales naturales que brotan a 72°C del volcán Santa Isabel, creando piscinas terapéuticas en medio de montañas verdes. El complejo cuenta con cascadas naturales de agua termal, senderos ecológicos y pozas de diferentes temperaturas. Las propiedades minerales del agua alivian dolores musculares y estrés, mientras el paisaje de bosque de niebla ofrece un entorno de relajación total.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/ed/2b/20/cascada-santa-helena.jpg?w=1200&h=-1&s=1',
        hours: 'Todos los días 8:00am-10:00pm',
        price: '$45.000 - $80.000 COP según paquete',
        duration: '3-5 horas',
        highlights: [
          'Pozas termales de diferentes temperaturas (38°C a 72°C)',
          'Cascada termal natural de 15 metros de altura',
          'Senderos ecológicos en bosque de niebla',
          'Aguas con propiedades medicinales ricas en azufre y minerales'
        ],
        tips: [
          'Visita entre semana para evitar multitudes de fin de semana',
          'Lleva traje de baño y toalla, aunque también se puede alquilar',
          'Las aguas más calientes están cerca de las cascadas naturales',
          'Combina la visita con un almuerzo de trucha en restaurantes cercanos'
        ]
      },
      {
        name: 'Santuario de Fauna y Flora Otún Quimbaya',
        description: 'Reserva natural de 489 hectáreas de bosque húmedo tropical donde habitan perezosos, monos aulladores, más de 200 especies de aves y el emblemático loro orejiamarillo en peligro de extinción. Los senderos atraviesan bosques primarios junto al río Otún, ofreciendo avistamiento de fauna, fotografía de naturaleza y conexión profunda con ecosistemas andinos perfectamente conservados.',
        image: 'https://www.parquesnacionales.gov.co/wp-content/uploads/2020/09/04-sff-otun-quimbaya.jpg',
        hours: 'Jue-Dom 8:00am-4:00pm, reserva previa',
        price: '$18.000 COP entrada + guía $50.000 COP',
        duration: '4-6 horas',
        highlights: [
          'Avistamiento de perezosos y monos aulladores en su hábitat natural',
          'Más de 200 especies de aves incluyendo loro orejiamarillo endémico',
          'Senderos ecológicos junto al cristalino río Otún',
          'Centro de interpretación ambiental con educación sobre conservación'
        ],
        tips: [
          'Contrata guía local obligatorio para maximizar avistamiento de fauna',
          'Lleva binoculares, la observación de aves es excepcional en la mañana',
          'Usa repelente biodegradable y ropa de colores neutros',
          'La mejor época es temporada seca (dic-feb, jun-ago) para senderos accesibles'
        ]
      },
      {
        name: 'Parque Natural Ucumarí',
        description: 'Parque Nacional Natural de 4,240 hectáreas con ecosistemas desde bosque húmedo hasta páramo, hogar del oso de anteojos, pumas, dantas y cientos de especies de aves. Senderos como La Pastora atraviesan bosques primarios con cascadas, puentes colgantes y miradores naturales. Es refugio del loro orejiamarillo y santuario de biodiversidad andina con paisajes que quitan el aliento.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/84/07/f1/disfruta-de-una-aventura.jpg?w=1200&h=-1&s=1',
        hours: 'Mar-Dom 8:00am-4:00pm',
        price: '$15.000 COP entrada, camping $25.000 COP',
        duration: 'Día completo o 2 días con camping',
        highlights: [
          'Hábitat del oso de anteojos, pumas y dantas (avistamiento muy raro)',
          'Senderos de trekking desde 2 horas hasta expediciones de varios días',
          'Cascadas escondidas y puentes colgantes sobre quebradas',
          'Zona de páramo con frailejones y lagunas de alta montaña'
        ],
        tips: [
          'Lleva ropa impermeable y botas de trekking, llueve con frecuencia',
          'Para camping, reserva con anticipación y lleva equipo completo',
          'Madruga para avistamiento de aves (5:30am-8:00am es el mejor horario)',
          'Contrata guía si es tu primera vez, los senderos pueden ser confusos'
        ]
      },
      {
        name: 'Laguna del Otún',
        description: 'Laguna glacial a 3,950 metros sobre el nivel del mar en el Parque Los Nevados, rodeada de frailejones gigantes y paisajes de páramo que parecen de otro planeta. El agua cristalina refleja el volcán Nevado Santa Isabel y montañas circundantes. La caminata de 14km (ida y vuelta) es exigente pero recompensa con uno de los paisajes más impresionantes del Eje Cafetero.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/1f/8c/11/caption.jpg?w=1200&h=-1&s=1',
        hours: 'Tours con guía, salida 6:00am',
        price: 'Tour completo $120.000-$180.000 COP',
        duration: '8-10 horas (incluye transporte)',
        highlights: [
          'Laguna glacial a 3,950 msnm con aguas cristalinas y reflejos del nevado',
          'Paisajes de páramo con frailejones de hasta 4 metros de altura',
          'Vista panorámica del Nevado Santa Isabel (si el clima lo permite)',
          'Avifauna de alta montaña como cóndor andino y águila paramuna'
        ],
        tips: [
          'La caminata es exigente, evalúa tu condición física antes de ir',
          'Lleva ropa por capas, el clima cambia drásticamente en minutos',
          'Usa bloqueador solar de alto factor, la radiación UV es muy fuerte',
          'Hidrátate constantemente pero evita comidas pesadas por la altitud'
        ]
      },
      {
        name: 'Bolívar Desnudo - Pereira',
        description: 'Icónica estatua ecuestre de Simón Bolívar completamente desnudo sobre su caballo, obra controversial del escultor Rodrigo Arenas Betancourt inaugurada en 1963. Esta representación avant-garde del Libertador generó debates nacionales pero se convirtió en símbolo de Pereira. La plaza circundante es punto de encuentro social, eventos culturales y corazón del centro histórico pereirano con cafés, tiendas y arquitectura republicana.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Bolivar_Desnudo_Pereira.JPG',
        hours: 'Acceso libre 24/7',
        price: 'Gratis',
        duration: '30 minutos-1 hora',
        highlights: [
          'Estatua de bronce de 8.5 metros de altura, única en su tipo en Colombia',
          'Plaza principal con arquitectura republicana y ambiente urbano vibrante',
          'Cafés tradicionales pereiranos para probar tinto del Eje Cafetero',
          'Eventos culturales, conciertos y ferias artesanales frecuentes'
        ],
        tips: [
          'Combina la visita con recorrido por el centro histórico de Pereira',
          'Los mejores cafés están en la Carrera 7 cerca de la plaza',
          'Visita en las tardes cuando locales se reúnen en la plaza',
          'Pregunta por tours a pie gratuitos del centro que salen desde aquí'
        ]
      },
      {
        name: 'Viaducto César Gaviria Trujillo',
        description: 'Puente vehicular de 440 metros de longitud y 220 metros de altura sobre el valle del río Otún, una de las obras de ingeniería más impresionantes de Colombia. Sus 8 pilas de concreto soportan la vía Pereira-Marsella creando vistas vertiginosas. Miradores permiten apreciar la magnitud de la estructura, el valle verde profundo y montañas cafeteras. Es símbolo del desarrollo de Risaralda y atractivo para amantes de arquitectura y fotografía.',
        image: 'https://i.ytimg.com/vi/1tdA4YcL5hg/maxresdefault.jpg',
        hours: 'Acceso libre, miradores abiertos todo el día',
        price: 'Gratis',
        duration: '30 minutos-1 hora',
        highlights: [
          'Puente de 220 metros de altura sobre el valle del río Otún',
          'Miradores con vistas panorámicas del valle y montañas cafeteras',
          'Fotografía de ingeniería civil y paisajes verdes impresionantes',
          'Ruta hacia Marsella, pueblo cafetero tradicional'
        ],
        tips: [
          'Los mejores miradores están en el kilómetro 7 vía Pereira-Marsella',
          'Lleva cámara con buen zoom para capturar la escala del viaducto',
          'Visita en día despejado para máxima visibilidad del valle',
          'Combina con visita a Marsella, está a solo 15 minutos'
        ]
      },
      {
        name: 'Marsella',
        description: 'Pueblo del Eje Cafetero que conserva perfectamente su arquitectura cafetera tradicional con casas de bahareque, balcones de madera tallada y techos de teja de barro. Fundado en 1860 por colonos antioqueños, Marsella mantiene la esencia de la cultura paisa cafetera: plazas empedradas, cafés artesanales, fincas visitables y miradores con vistas de montañas verdes infinitas. Es pueblo patrimonio del Paisaje Cultural Cafetero de la UNESCO.',
        image: 'https://caracoltv.brightspotcdn.com/dims4/default/f00395e/2147483647/strip/true/crop/1280x720+0+0/resize/1280x720!/format/webp/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F91%2F41%2Fa89bc20742debdc8f1e71cfe637e%2Fmarsella.jpg',
        hours: 'Pueblo accesible 24/7, fincas con reserva',
        price: 'Gratis, tours a fincas $30.000-$50.000 COP',
        duration: 'Medio día-día completo',
        highlights: [
          'Arquitectura cafetera tradicional perfectamente conservada (Patrimonio UNESCO)',
          'Fincas cafeteras visitables con tours del proceso completo del café',
          'Miradores naturales con vistas de 360° del Eje Cafetero',
          'Plaza principal con cafés artesanales que venden café local premiado'
        ],
        tips: [
          'Reserva tour a fincas cafeteras con anticipación para catación incluida',
          'Prueba el café marsellés en tostadoras artesanales de la plaza',
          'El mejor mirador es el Alto del Nudo con vista panorámica completa',
          'Visita el mercado campesino los domingos para productos locales'
        ]
      },
      {
        name: 'Jardín Botánico Universidad Tecnológica de Pereira',
        description: 'Jardín botánico de 13 hectáreas con más de 600 especies de plantas nativas del Eje Cafetero, incluyendo palmas, orquídeas, heliconias y árboles maderables en peligro. Senderos señalizados atraviesan colecciones temáticas, un mariposario con especies tropicales, invernaderos de orquídeas y zonas de conservación de bosque secundario. Es centro de investigación botánica y espacio de educación ambiental con ambiente tranquilo perfecto para caminatas.',
        image: 'https://s3.pagegear.co/76/74/imagenes-editor/catalogo/2020/0207_dsfz81.png',
        hours: 'Lun-Vie 8:00am-5:00pm, Sáb-Dom 9:00am-4:00pm',
        price: '$8.000 COP adultos, $5.000 COP estudiantes',
        duration: '2-3 horas',
        highlights: [
          'Más de 600 especies de flora nativa del Eje Cafetero y bosque andino',
          'Mariposario con especies tropicales en vuelo libre',
          'Colección de orquídeas nativas con más de 100 especies',
          'Senderos ecológicos con señalización educativa y miradores naturales'
        ],
        tips: [
          'Lleva repelente y protector solar, los senderos son sombreados pero hay zonas abiertas',
          'El mariposario es más activo en las mañanas (9:00am-11:00am)',
          'Pregunta por visitas guiadas gratuitas que salen a las 10am los sábados',
          'Ideal para familias con niños, hay zonas de picnic y áreas educativas'
        ]
      },
      {
        name: 'Parque del Lago Uribe Uribe',
        description: 'Parque urbano más grande de Pereira con lago artificial rodeado de zonas verdes, senderos para trotar, ciclovías y áreas recreativas. El lago alberga garzas, patos y tortugas, mientras el parque ofrece canchas deportivas, juegos infantiles, quioscos para picnic y espacios de relajación. Los fines de semana se llena de familias pereiranas disfrutando actividades al aire libre, vendedores de comida típica y artesanos.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/a9/13/b9/parque-tradicional-en.jpg?w=1200&h=-1&s=1',
        hours: 'Todos los días 5:00am-7:00pm',
        price: 'Gratis',
        duration: '1-2 horas',
        highlights: [
          'Lago artificial con fauna acuática (garzas, patos, tortugas)',
          'Senderos de 3km alrededor del lago para trotar o caminar',
          'Alquiler de botes a pedal para recorrer el lago',
          'Zona de food trucks con comida típica paisa los fines de semana'
        ],
        tips: [
          'Mejor horario es temprano en la mañana (6:00am-9:00am) para trotar sin calor',
          'Los domingos hay ciclovía recreativa y clases de yoga gratuitas',
          'Lleva protector solar, las zonas abiertas pueden ser calurosas al mediodía',
          'Prueba obleas y empanadas de los vendedores ambulantes alrededor del lago'
        ]
      },
      {
        name: 'Mirador La Cancela',
        description: 'Mirador natural ubicado en las montañas que rodean Pereira, ofreciendo vistas panorámicas de 360 grados de la ciudad, el valle del río Otún y las montañas del Eje Cafetero. Al atardecer, el espectáculo de luces de Pereira iluminándose es mágico. El mirador cuenta con senderos, zonas de picnic, restaurantes campestres con comida típica y ambiente familiar. Es punto de encuentro popular para caminatas de fin de semana.',
        image: 'https://s3.pagegear.co/333/70/imagenes-editor/2024/02/0220_whatsapp_image_2024_02_19_at_15.27.42_5uggl.jpg',
        hours: 'Todos los días 8:00am-8:00pm',
        price: 'Gratis, consumo en restaurantes opcional',
        duration: '1-2 horas',
        highlights: [
          'Vista panorámica de 360° de Pereira y el valle del río Otún',
          'Atardeceres espectaculares con luces de la ciudad encendiéndose',
          'Senderos ecológicos con miradores múltiples',
          'Restaurantes campestres con bandeja paisa y trucha al ajillo'
        ],
        tips: [
          'Llega al atardecer (5:30pm-6:30pm) para la mejor luz y vistas',
          'Lleva chaqueta, la temperatura baja en las tardes en la montaña',
          'El acceso es por vía empinada, mejor en vehículo o taxi',
          'Combina con cena en uno de los restaurantes del mirador'
        ]
      }
    ]
  },

  'Caldas': {
    name: 'Caldas',
    region: 'Caldas',
    description: 'Parte del Eje Cafetero con paisajes verdes.',
    price: 'Desde $350.000 COP',
    image: 'https://blog.redbus.co/wp-content/uploads/2018/09/81877165-beautiful-blue-and-white-church-in-manizales-colombia.jpg',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKS01qtV6x150s2LzWl1EUXWfVxsxnLoGWGQ&s', 
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnzTJqud8Jl7EfDqrf7n24-f7ZyAbC9kUhgw&s', 
      'https://www.triviantes.com/wp-content/uploads/2021/03/Manizales-1200x900.jpg'
    ],
    highlights: ['Manizales', 'Nevado del Ruiz', 'Café', 'Recinto del Pensamiento'],
    detailedInfo: {
      history: 'Caldas es tierra de montañas empinadas y café de altura, con Manizales construida sobre laderas imposibles como demostración de la tenacidad paisa. Esta ciudad desafía la geografía con su arquitectura adaptada a pendientes extremas, su cable aéreo que cruza el cielo, y su Feria de Manizales en enero que llena las calles de toros, música y alegría. Pero la joya natural de Caldas es el Nevado del Ruiz, volcán activo de 5,321 metros que ofrece paisajes lunares de páramo, termales naturales como las de Tierra Viva, y vistas de glaciares que cada año se reducen más. El Parque Los Nevados, compartido con otros departamentos, muestra frailejones gigantes y lagunas de alta montaña. El Recinto del Pensamiento ofrece senderos ecológicos y mariposarios. El café caldense, cultivado en laderas pronunciadas, es reconocido internacionalmente. La arquitectura del Eje Cafetero, con sus haciendas tradicionales de bahareque, cuenta la historia de la colonización antioqueña. Caldas es montaña, es café, es el frío de Manizales contrastando con el calor de los termales, es la resiliencia de un pueblo que construyó una ciudad donde parecía imposible.',
      climate: 'Templado-frío en Manizales (12-22°C), varía según altitud',
      bestTime: 'Todo el año; enero (Feria de Manizales); junio-agosto (seco)',
      population: '1 millón de habitantes'
    },
    tourPlans: [
      { name: 'Nevado del Ruiz', 
        duration: '2 días / 1 noche', 
        price: '$520.000 COP', 
        description: 'Ascenso al Nevado del Ruiz con termales y paisaje de páramo.', 
        image: 'https://img.canal1.com.co/wp-content/uploads/2023/04/13112651/Diseno-sin-titulo-4-1.jpg?format=auto&width=1200', 
        includes: ['Hotel', 'Entrada parque', 'Guía', 'Transporte', 'Seguro'], 
        itinerary: [
        { day: 1, title: 'Termales y Páramo', 
          activities: ['Manizales-Nevado', 'Termales Tierra Viva', 'Paisaje lunar', 'Valle de Frailejones', 'Hotel'] 
        },
        { day: 2, title: 'Nevado', 
          activities: ['Madrugada ascenso', 'Cráter (si condiciones permiten)', 'Glaciares', 'Fotografía', 'Regreso'] 
        }
      ]},
      { name: 'Café y Cultura', 
        duration: '3 días / 2 noches', 
        price: '$480.000 COP', 
        description: 'Fincas cafeteras, cable aéreo y cultura paisa.', 
        image: 'https://i0.wp.com/cms.babbel.news/wp-content/uploads/2023/10/Cultural_History_Coffee.png?resize=640%2C360', 
        includes: ['Hotel', 'Desayunos', 'Tours café', 'Cable aéreo', 'Entradas'], 
        itinerary: [
        { day: 1, title: 'Manizales', 
          activities: ['City tour', 'Catedral Basílica', 'Torre de Chipre', 'Cable aéreo', 'Recinto del Pensamiento'] 
        },
        { day: 2, title: 'Ruta del Café', 
          activities: ['Finca cafetera', 'Recolección', 'Proceso completo', 'Catación', 'Hacienda tradicional'] 
        },
        { day: 3, title: 'Salento', 
          activities: ['Salento pueblo', 'Valle de Cocora', 'Palmas de cera', 'Regreso'] 
        }
      ]},
      { name: 'Feria de Manizales', 
        duration: '4 días / 3 noches', 
        price: '$620.000 COP', 
        description: 'Vive la Feria de Manizales con corridas de toros, conciertos y desfiles.', 
        image: 'https://colombia.travel/sites/default/files/styles/imagen_650x450_escala_y_recorte/public/actividades/Disfruta%20de%20la%20Feria%20de%20Manizales.jpg.webp?itok=Sp2noEQ8', 
        includes: ['Hotel', 'Desayunos', 'Palcos', 'Eventos', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Apertura', 
          activities: ['Cabalgata inaugural', 'Desfile autos clásicos', 'Fiestas populares', 'Rumba'] 
        },
        { day: 2, title: 'Corridas', 
          activities: ['Plaza de toros', 'Corrida', 'Conciertos', 'Zona rosa'] 
        },
        { day: 3, title: 'Eventos', 
          activities: ['Desfiles', 'Reinado', 'Shows', 'Fiesta'] 
        },
        { day: 4, title: 'Cierre', 
          activities: ['Eventos finales', 'Despedida', 'Compras'] 
        }
      ]},
      { name: 'Parque Los Nevados', 
        duration: '3 días / 2 noches', 
        price: '$680.000 COP', 
        description: 'Trekking completo por el Parque Los Nevados con lagunas de alta montaña.', 
        image: 'https://cdn.colombia.com/sdi/2014/01/04/parque-nacional-natural-los-nevados-autentica-emocion-natural-853806.jpg', 
        includes: ['Alojamiento refugio', 'Alimentación', 'Guía montaña', 'Entrada parque', 'Transporte 4x4'], 
        itinerary: [
        { day: 1, title: 'Ascenso', 
          activities: ['Manizales-parque', 'Aclimatación', 'Refugio', 'Caminata corta', 'Frailejones'] 
        },
        { day: 2, title: 'Lagunas', 
          activities: ['Laguna del Otún', 'Valle de frailejones', 'Glaciares a distancia', 'Fotografía'] 
        },
        { day: 3, title: 'Regreso', 
          activities: ['Última caminata', 'Termales opcionales', 'Descenso'] 
        }
      ]},
      { name: 'Pueblos Cafeteros de Caldas', 
        duration: '2 días / 1 noche', 
        price: '$380.000 COP', 
        description: 'Recorre los pueblos patrimonio del café caldense.', 
        image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/6BE5SLBQKFEH7CUKT36SIYPUXE.jpg', 
        includes: ['Hotel', 'Alimentación', 'Tours', 'Guía', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Salamina y Aguadas', 
          activities: ['Salamina colonial', 'Arquitectura bahareque', 'Aguadas', 'Sombreros artesanales', 'Hotel'] 
        },
        { day: 2, title: 'Pácora y Aranzazu', 
          activities: ['Pácora', 'Finca cafetera', 'Aranzazu', 'Santuario Nuestra Señora', 'Regreso'] 
        }
      ]},
      { name: 'Aventura Extrema Caldas', 
        duration: '1 día', 
        price: '$250.000 COP', 
        description: 'Canopy, rappel y deportes extremos en naturaleza caldense.', 
        image: 'https://colombia.co/sites/default/files/inline-images/parapente-en-colombia.jpeg', 
        includes: ['Transporte', 'Equipo', 'Guías certificados', 'Almuerzo', 'Seguro'], 
        itinerary: [
        { day: 1, title: 'Adrenalina', 
          activities: ['Canopy en bosque', 'Rappel en cascada', 'Puentes colgantes', 'Torrentismo', 'Almuerzo', 'Regreso'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'El Cable', 
        type: 'Cocina paisa', 
        priceRange: 'Desde $30.000 hasta $ 50.000 COP', 
        description: 'Vista panorámica con comida típica.', 
        image: 'https://images.trvl-media.com/lodging/4000000/3760000/3751100/3751037/9091c28d.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 
        specialties: ['Bandeja paisa', 'Sancocho', 'Mondongo'], 
        rating: 4.6 
      },
      { name: 'Donde Lucía', 
        type: 'Casera', 
        priceRange: 'Desde $30.000 hasta $ 50.000 COP', 
        description: 'Comida casera paisa auténtica.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/9f/e7/65/imagen-principal-restaurante.jpg?w=900&h=500&s=1', 
        specialties: ['Frijoles', 'Sancocho', 'Mazamorra'], 
        rating: 4.7 
      }
    ],
    gastronomy: {
      description: 'Gastronomía paisa de montaña con influencia cafetera.',
      typicalDishes: [
        { name: 'Bandeja Paisa', 
          description: 'Plato completo con frijoles, arroz, carne, chicharrón, huevo, aguacate y arepa.', 
          image: 'https://recetasdecocina.elmundo.es/wp-content/uploads/2025/05/bandeja-paisa.jpg', 
          price: '$25.000 - $38.000 COP' 
        },
        { name: 'Sancocho de Gallina', 
          description: 'Sopa contundente perfecta para el clima frío.', 
          image: 'https://www.infobae.com/resizer/v2/R4VENSPXO5DZBJ7M5CNWTKEAJQ.jpg?auth=e17bf2694a3eaf395d58a160b09cac133ff395e55f3e48295ed3c66173c5af23&smart=true&width=350&height=196&quality=85', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Arepa de Chócolo', 
          description: 'Arepa dulce de maíz tierno típica de la región.', 
          image: 'https://recetas.encolombia.com/wp-content/uploads/2018/10/Receta-Arepa-Chocolo.jpg', 
          price: '$5.000 - $10.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Café caldense de altura',
          description: 'Café premium cultivado en las laderas empinadas de Caldas, entre 1,500 y 2,000 msnm. Perfil cítrico y dulce.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzu_oLU8rhunwz1MWvq2TZLKZ8kIFIuW7yiw&s',
          price: '$5.000 - $15.000 COP'
        },
        {
          name: 'Aguapanela caliente con queso',
          description: 'Bebida caliente de panela con queso campesino. Perfecta para el clima frío de Manizales.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzF9twyiptweu5Y1NCnajrChVQTcgEX04URQ&s',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Chocolate caldense con almojábanas',
          description: 'Chocolate espeso preparado con leche, servido con almojábanas de queso. Tradición paisa de Manizales.',
          image: 'https://media.istockphoto.com/id/1136000092/es/foto/almojabana-comida-tradicional-colombiana-bebida-de-chocolate-panader%C3%ADa-tradicional.jpg?s=612x612&w=0&k=20&c=daI4vzLAh5yoK2ig-5-trUy90cR4HS2IabQGGZpxLus=',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Canelazo caldense',
          description: 'Aguardiente con aguapanela, canela, clavo y limón. Caliente y reconfortante para el frío de montaña.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBjliYnpskItfMH5dqMaOUWJGHSceW0cu1BQ&s',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Guarapo de caña',
          description: 'Jugo fresco de caña de azúcar de trapiches tradicionales caldenses. Dulce natural y energizante.',
          image: 'https://lapalmaisland.com/wp-content/uploads/2023/05/guarapo-jugo-de-cana.webp',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Hervido (vino caliente)',
          description: 'Vino tinto caliente con panela, frutas y especias. Tradicional de las noches frías manizaleñas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq0d2xsGGm5013Y8PNTYoOQQ06-x_Rx8KAVw&s',
          price: '$10.000 - $18.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe caldense',
          description: 'Dulce de leche artesanal de las fincas lecheras de Caldas. Cremoso y tradicional.',
          image: 'https://colombia.co/sites/default/files/marca-pais/media/images/Manjar-Blanco-dulce-tradicional-de-Colombia.webp',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Natilla caldense',
          description: 'Postre cremoso de maíz y panela cocido lentamente. Tradicional de diciembre en Manizales.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/04/natilla-3039-0.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Buñuelos caldenses',
          description: 'Bolitas fritas de masa de maíz y queso doble crema. Crujientes por fuera, esponjosos por dentro.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/05/bunuelos-1628-1.gif',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Brevas con arequipe',
          description: 'Higos confitados en almíbar con arequipe caldense. Postre tradicional paisa.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlXVZD1HAC34ebfOEWJE744f1xwQFjrMDnVg&s',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Obleas manizaleñas',
          description: 'Dos obleas rellenas con arequipe, mora, queso y brevas. Postre callejero de Manizales.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoufXYgX4-xIYu8QdKF9FDYW4cwbH4p9cYxg&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Postre de natas con mora',
          description: 'Natas de leche fresca con dulce de mora. Contraste perfecto entre cremoso y ácido.',
          image: 'https://tofuu.getjusto.com/orioneat-local/resized2/rzZMhZsXh525ewmZY-300-x.webp',
          price: '$7.000 - $13.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Termales del Ruiz', 
        category: 'Resort', 
        location: 'Nevado del Ruiz', 
        price: '$380.000 COP/noche', 
        promo: 'Piscinas termales todo incluido', 
        description: 'Hotel con termales a 3,200 msnm.', 
        image: 'https://images.trvl-media.com/lodging/11000000/10490000/10482000/10481996/ea473b12.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 
        amenities: ['Termales', 'Restaurante', 'Spa', 'Vista nevado', 'Bar'], 
        rating: 4.6 
      },
      { name: 'Hotel Carretero', 
        category: '3 estrellas', 
        location: 'Manizales', 
        price: '$200.000 COP/noche', 
        promo: 'Cable aéreo incluido', 
        description: 'Hotel céntrico en Manizales.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/02/d6/40/bd/hotel-carretero.jpg', 
        amenities: ['WiFi', 'Desayuno', 'Estacionamiento', 'Tours', 'Calefacción'], 
        rating: 4.4 
      },
      { name: 'Hotel Varuna Manizales', 
        category: '4 estrellas', 
        location: 'Manizales', 
        price: '$280.000 COP/noche', 
        promo: '20% descuento Feria', 
        description: 'Hotel con vista panorámica a la ciudad y montañas cafeteras.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/238625113.jpg?k=21d5f02a8e3de5c82711338bf5ea3ba295dd3d33d25de08b3a9d40c7402b23de&o=&hp=1', 
        amenities: ['Vista panorámica', 'Restaurante', 'WiFi', 'Spa', 'Bar'], 
        rating: 4.6 
      },
      { name: 'Casa Museo Salamina', 
        category: 'Boutique', 
        location: 'Salamina', 
        price: '$180.000 COP/noche', 
        promo: 'Tour arquitectura patrimonial', 
        description: 'Hotel boutique en casa de bahareque del pueblo patrimonio de Caldas.', 
        image: 'https://d3nmwx7scpuzgc.cloudfront.net/sites/default/files/books/gallery/ch-360-poblaciones-que-hicieron-historia-salamina-casa-de-esquina.jpg', 
        amenities: ['Patio colonial', 'Desayuno', 'WiFi', 'Tour patrimonial', 'Artesanías'], 
        rating: 4.7 
      },
      { name: 'Finca Hotel Aguadas Caldas', 
        category: 'Lodge', 
        location: 'Aguadas', 
        price: '$210.000 COP/noche', 
        promo: 'Tour sombrero aguadeño', 
        description: 'Lodge cafetero en Aguadas con taller de sombreros artesanales y finca cafetera.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/0a/0a/f8/piscina-noche.jpg?w=400&h=-1&s=1', 
        amenities: ['Cafetal', 'Taller sombreros', 'Piscina', 'Desayuno', 'WiFi'], 
        rating: 4.5 
      },
      { name: 'Hostal Chipre Manizales', 
        category: 'Hostal', 
        location: 'Manizales', 
        price: '$110.000 COP/noche', 
        promo: 'Vista desde el Chipre', 
        description: 'Hostal con terraza panorámica en el barrio Chipre, el más emblemático de Manizales.', 
        image: 'https://hotelesbeijing.com.co/wp-content/uploads/hotel-la-finca-300x200.jpg', 
        amenities: ['Vista panorámica', 'WiFi', 'Cocina', 'Terraza', 'Tour Recinto del Pensamiento'], 
        rating: 4.4 
      },
    ],
    touristSites: [
      {
        name: 'Nevado del Ruiz',
        description: 'Volcán activo de 5,321 metros sobre el nivel del mar, parte del complejo volcánico del Parque Los Nevados y conocido como "El León Dormido". A pesar de la erupción devastadora de 1985, hoy ofrece paisajes lunares de páramo, glaciares en retroceso, fumarolas activas y aguas termales naturales. El ascenso atraviesa todos los pisos térmicos desde bosque andino hasta nieve perpetua, mostrando frailejones gigantes, lagunas glaciales y vistas de la Cordillera Central.',
        image: 'https://www.utb.edu.co/wp-content/uploads/2023/05/Nevado_del_Ruiz.jpg',
        hours: 'Tours con verificación de actividad volcánica, salida 4:00am',
        price: 'Tour completo $500.000-$650.000 COP',
        duration: '1-2 días con aclimatación',
        highlights: [
          'Volcán activo con cráter, fumarolas y glaciares a 5,321 msnm',
          'Termales naturales de Tierra Viva a 3,200 msnm rodeadas de páramo',
          'Paisaje lunar con frailejones gigantes y lagunas glaciales',
          'Vista de la Cordillera Central y otros nevados en días despejados'
        ],
        tips: [
          'Requiere aclimatación previa, pasa una noche en Termales del Ruiz (3,200m)',
          'El acceso puede cerrarse por actividad volcánica, confirma condiciones antes',
          'Lleva ropa térmica extrema, la temperatura puede bajar a -10°C en la cumbre',
          'Contrata guía especializado obligatorio, el clima cambia rápidamente'
        ]
      },
      {
        name: 'Cable Aéreo de Manizales',
        description: 'Sistema de teleférico urbano que conecta el centro de Manizales con el barrio Los Yarumos, atravesando el cielo de la ciudad construida en laderas imposibles. Durante el recorrido de 2.1 km en cabinas modernas, se obtienen vistas panorámicas de 360 grados de Manizales, la catedral, los tejados narjas característicos, valles profundos y montañas cafeteras. Es transporte público pero también atracción turística que muestra la geografía extrema de la ciudad.',
        image: 'https://manizales.gov.co/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-02-at-4.53.59-PM-1024x683-1.jpeg',
        hours: 'Lun-Sáb 5:00am-10:00pm, Dom 6:00am-9:00pm',
        price: '$4.500 COP tarifa regular, $12.000 COP turístico',
        duration: '1.5-2 horas con miradores',
        highlights: [
          'Recorrido aéreo de 2.1km sobre la ciudad construida en pendientes',
          'Vistas panorámicas de 360° de Manizales, catedral y montañas',
          'Acceso al mirador Los Yarumos con vistas del Nevado del Ruiz',
          'Experiencia única de transporte público que cruza el cielo urbano'
        ],
        tips: [
          'Usa la tarifa turística para paradas ilimitadas y tiempo sin prisa',
          'Los mejores días son despejados, podrás ver el Nevado del Ruiz desde Los Yarumos',
          'El atardecer desde el cable es espectacular (5:30pm-6:30pm)',
          'Combina con visita a barrios tradicionales de Manizales'
        ]
      },
      {
        name: 'Recinto del Pensamiento',
        description: 'Reserva natural y jardín botánico de 52 hectáreas a 2,200 msnm dedicado a la conservación del bosque de niebla andino. Senderos ecológicos atraviesan bambuzales, bosques de palma de cera, jardines de plantas nativas y el impresionante mariposario con más de 25 especies de mariposas tropicales en vuelo libre. El recinto incluye orquideario, torre mirador con vistas de Manizales y el nevado, museo del café y espacios de meditación en naturaleza.',
        image: 'https://image-tc.galaxy.tf/wijpeg-4k2jluw3gcwzmyle6k7xw7muu/recinto-del-pensamiento-wide.jpg',
        hours: 'Mar-Dom 9:00am-4:00pm',
        price: '$20.000 COP adultos, $12.000 COP niños',
        duration: '3-4 horas',
        highlights: [
          'Mariposario con 25+ especies de mariposas tropicales en ambiente natural',
          'Torre mirador de 18m de altura con vista panorámica de Manizales y el nevado',
          'Senderos ecológicos entre bambuzales y palmas de cera del Quindío',
          'Orquideario con especies nativas y museo del café caldense'
        ],
        tips: [
          'El mariposario es más activo en las mañanas soleadas (10:00am-12:00pm)',
          'Lleva cámara, las oportunidades para fotografía de naturaleza son infinitas',
          'Usa calzado cómodo, los senderos pueden estar húmedos',
          'El restaurante del recinto sirve trucha fresca y café caldense excelente'
        ]
      },
      {
        name: 'Parque Nacional Natural Los Nevados',
        description: 'Parque nacional de 58,300 hectáreas que protege ecosistemas de páramo y glaciares de la Cordillera Central, compartido entre Caldas, Risaralda, Quindío y Tolima. Además del Nevado del Ruiz, incluye los nevados Santa Isabel y El Cisne (Tolima), lagunas glaciales como Laguna Verde y Laguna del Otún, valles de frailejones que parecen de otro mundo y fauna de alta montaña como cóndores y osos de anteojos.',
        image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/portadas_relaciona_4_3/public/node/article/field_image/COLP_EXT_059317_0.jpg?h=6eb229a4&itok=bRJNYak7',
        hours: 'Mar-Dom con reserva previa, entrada desde Caldas',
        price: '$18.500 COP entrada + tour guiado $150.000+ COP',
        duration: '1-3 días según ruta',
        highlights: [
          'Tres nevados: Ruiz (5,321m), Santa Isabel (4,965m) y El Cisne (4,750m)',
          'Lagunas glaciales de alta montaña con aguas cristalinas',
          'Páramos con frailejones de hasta 5 metros de altura',
          'Avistamiento de cóndor andino, oso de anteojos y águila paramuna'
        ],
        tips: [
          'Requiere aclimatación gradual, no subas directamente desde ciudad',
          'Contrata operador autorizado, el parque tiene regulaciones estrictas',
          'La mejor época es diciembre-febrero y julio-agosto (menos lluvia)',
          'Lleva equipo completo de montaña, el clima es impredecible y extremo'
        ]
      },
      {
        name: 'Salamina',
        description: 'Pueblo Patrimonio de Colombia conocido como "La Ciudad Luz" por su arquitectura colonial republicana perfectamente conservada, con casas de bahareque pintadas en colores vivos, balcones tallados en madera, puertas coloniales y calles empedradas. Fundado en 1825, Salamina fue cuna de poetas y escritores, mantiene tradición artesanal de sombreros aguadeños y ofrece ambiente bohemio con cafés literarios, galerías de arte y festivales culturales.',
        image: 'https://cloudfront-us-east-1.images.arcpublishing.com/prisaradioco/E7Z7AK44OREERA3D7PXI72YROQ.jpg',
        hours: 'Pueblo accesible 24/7, museos 9:00am-5:00pm',
        price: 'Gratis, tours guiados $25.000 COP',
        duration: 'Medio día-día completo',
        highlights: [
          'Arquitectura republicana declarada Patrimonio Nacional (1982)',
          'Calles empedradas con balcones coloniales tallados en madera',
          'Casa Museo Alfonso López Pumarejo (expresidente de Colombia)',
          'Tradición artesanal de sombreros aguadeños y café orgánico local'
        ],
        tips: [
          'Visita el mercado central los sábados para artesanías y productos locales',
          'Prueba el café Salamina, cultivado orgánicamente en fincas cercanas',
          'Los mejores balcones coloniales están en las calles 6 y 7',
          'Hospédate en casas coloniales convertidas en hoteles boutique'
        ]
      },
      {
        name: 'Termales Tierra Viva',
        description: 'Complejo de aguas termales naturales a 3,200 metros de altitud en las faldas del Nevado del Ruiz, donde el agua volcánica brota a temperaturas entre 38°C y 65°C creando piscinas terapéuticas en medio de paisaje lunar de páramo. Las aguas ricas en minerales (azufre, calcio, magnesio) tienen propiedades medicinales comprobadas. El complejo incluye spa, baños de barro volcánico, senderos por páramo y hospedaje para aclimatación antes de ascender al nevado.',
        image: 'https://dcdn-us.mitiendanube.com/stores/001/040/346/products/foto-piscina-ruta-web1-8d117fd47527f299f016494682055767-640-0.webp',
        hours: 'Todos los días 8:00am-6:00pm',
        price: '$65.000 COP día, $320.000+ COP con hospedaje',
        duration: '4 horas-2 días',
        highlights: [
          'Piscinas termales a 3,200 msnm con agua volcánica rica en minerales',
          'Paisaje de páramo con vista al Nevado del Ruiz cuando el clima lo permite',
          'Baños de barro volcánico con propiedades terapéuticas para la piel',
          'Punto de aclimatación ideal antes de ascender al Nevado del Ruiz'
        ],
        tips: [
          'Si planeas subir al Nevado, hospédate aquí 1-2 noches para aclimatarte',
          'Lleva ropa abrigada, fuera del agua la temperatura es de 5-10°C',
          'Los baños de barro volcánico están incluidos en la entrada',
          'Reserva con anticipación en temporada alta, el cupo es limitado'
        ]
      },
      {
        name: 'Catedral Basílica de Nuestra Señora del Rosario',
        description: 'Imponente catedral neogótica de Manizales construida entre 1928-1939, con torre de 106 metros que la convierte en una de las iglesias más altas de Colombia. Su arquitectura combina estilo neogótico alemán con adaptaciones sísmicas (Manizales es zona de alta actividad sísmica), vitrales europeos traídos en la década de 1930, y la emblemática torre-campanario que domina el skyline de la ciudad construida en laderas imposibles.',
        image: 'https://fotografias.lasexta.com/clipping/cmsimages02/2023/10/21/B6678842-499E-4CFC-9430-FCC10D476C94/catedral-basilica-nuestra-senora-rosario-manizales_69.jpg?crop=1280,720,x0,y61&width=1280&height=720&optimize=low&format=jpg',
        hours: 'Lun-Sáb 7:00am-12:00pm y 3:00pm-7:00pm, Dom misas',
        price: 'Gratis entrada, subida a torre $15.000 COP',
        duration: '1-2 horas',
        highlights: [
          'Torre-campanario de 106 metros, una de las más altas de Colombia',
          'Arquitectura neogótica alemana con adaptaciones antisísmicas únicas',
          'Vitrales europeos originales de la década de 1930',
          'Vista panorámica de Manizales desde la torre (si está abierta)'
        ],
        tips: [
          'La torre no siempre está abierta al público, consulta disponibilidad',
          'Visita en días despejados para apreciar la arquitectura y vistas completas',
          'La misa dominical de 10:00am incluye coro y órgano',
          'Ubicada en la Plaza de Bolívar, combina con recorrido del centro histórico'
        ]
      },
      {
        name: 'Hacienda Venecia - Finca Cafetera',
        description: 'Finca cafetera tradicional de 120 hectáreas en las montañas de Manizales que ofrece experiencia completa de agroturismo cafetero: desde la siembra y recolección manual del café hasta el secado, tostado y catación. La hacienda, en operación desde 1890, combina producción de café orgánico de altura con conservación de bosque nativo, avistamiento de aves (más de 150 especies), senderos ecológicos y hospedaje en casa de hacienda colonial.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/f9/0d/a7/main-house-accomodarion.jpg?w=900&h=500&s=1',
        hours: 'Tours 9:00am, 11:00am, 2:00pm con reserva',
        price: 'Tour café $45.000 COP, hospedaje desde $180.000 COP',
        duration: '3-4 horas tour, 1-3 días hospedaje',
        highlights: [
          'Experiencia completa del café: siembra, recolección, beneficio y catación',
          'Avistamiento de más de 150 especies de aves del Eje Cafetero',
          'Senderos ecológicos por 120 hectáreas de cafetales y bosque nativo',
          'Hospedaje en hacienda cafetera histórica de 1890'
        ],
        tips: [
          'La temporada de cosecha (sep-dic y mar-may) es la mejor para recolección',
          'Lleva binoculares, el avistamiento de aves es excepcional en la mañana',
          'Reserva hospedaje para experiencia completa de vida en finca cafetera',
          'El tour incluye catación profesional de 5+ perfiles de café caldense'
        ]
      },
      {
        name: 'Aguadas - Pueblo del Sombrero',
        description: 'Pueblo Patrimonio de Colombia famoso por la fabricación artesanal del sombrero aguadeño (también llamado "sombrero suazano"), tejido 100% a mano con fibras de palma de iraca. Fundado en 1808, Aguadas conserva arquitectura colonial republicana con casas de bahareque, balcones tallados, calles empedradas y tradición artesanal transmitida de generación en generación. Los talleres familiares permiten ver el proceso completo del sombrero, desde el tejido hasta el terminado.',
        image: 'https://d2yoo3qu6vrk5d.cloudfront.net/images/20241008133911/cual-es-el-pueblo-de-los-sombreros-en-colombia-aguadas-con-dicho-famoso-y-mas.jpg',
        hours: 'Pueblo accesible 24/7, talleres 8:00am-5:00pm',
        price: 'Gratis pueblo, sombreros $80.000-$500.000 COP',
        duration: 'Medio día',
        highlights: [
          'Talleres artesanales del sombrero aguadeño tejido 100% a mano',
          'Arquitectura colonial republicana declarada Patrimonio Nacional',
          'Proceso completo del sombrero desde la palma de iraca hasta el producto final',
          'Plaza principal con balcones coloniales y ambiente paisa tradicional'
        ],
        tips: [
          'Visita los talleres familiares para ver artesanos tejiendo sombreros',
          'Un sombrero fino puede tomar 2-3 semanas de trabajo manual',
          'Compra directamente a artesanos para apoyar la economía local',
          'Combina con visita a Salamina (35 minutos) para ruta de Pueblos Patrimonio'
        ]
      },
      {
        name: 'Laguna Negra',
        description: 'Laguna glacial de origen volcánico a 4,000 metros sobre el nivel del mar en el Parque Los Nevados, con aguas oscuras que le dan su nombre debido a la profundidad (60+ metros) y las rocas volcánicas del fondo. Rodeada de frailejones gigantes, páramo virgen y vistas del Nevado del Ruiz, la laguna es destino de trekking de alta montaña que requiere guía especializado. El paisaje es extraterrestre: niebla constante, silencio absoluto y naturaleza en estado puro.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/3d/55/98/paraiso-natural.jpg?w=900&h=-1&s=1',
        hours: 'Tours con guía, salida 5:00am',
        price: 'Tour completo $180.000-$250.000 COP',
        duration: '8-10 horas (incluye transporte y caminata)',
        highlights: [
          'Laguna glacial de 60+ metros de profundidad con aguas oscuras misteriosas',
          'Páramo virgen a 4,000 msnm con frailejones de 3-5 metros de altura',
          'Vistas del Nevado del Ruiz y paisajes lunares de alta montaña',
          'Trekking de nivel medio-alto en uno de los lugares más remotos de Caldas'
        ],
        tips: [
          'Requiere buena condición física, la caminata es de 5-6 horas total',
          'Lleva ropa térmica por capas, la temperatura varía de 5°C a -5°C',
          'Contrata guía especializado obligatorio, el clima cambia en minutos',
          'La mejor época es diciembre-febrero (menos lluvia y mejor visibilidad)'
        ]
      }
    ]
  },

  'Chocó': {
    name: 'Chocó',
    region: 'Chocó',
    description: 'Biodiversidad del Pacífico y ballenas.',
    price: 'Desde $720.000 COP',
    image: 'https://tse2.mm.bing.net/th/id/OIP.oaPGS1aPWnXLP9wAJzGFlwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/49/dd/a1/capurgana.jpg?w=600&h=-1&s=1', 
      'https://cloudfront-us-east-1.images.arcpublishing.com/semana/ZUDPNRSC4NHXBOVKSTXCMADAHY.jpg', 
      'https://www.triviantes.com/wp-content/uploads/2023/06/Departamento-Choco-de-Colombia-3.jpg'],
    highlights: ['Nuquí', 'Bahía Solano', 'Ballenas', 'Selva y playa'],
    detailedInfo: {
      history: 'Chocó es el departamento de la biodiversidad extrema y la lluvia constante, donde el Pacífico colombiano muestra su cara más salvaje y auténtica. Considerado uno de los puntos más biodiversos del planeta (hotspot de biodiversidad), Chocó concentra selva húmeda tropical impenetrable, playas vírgenes de arena negra, y una cultura afrocolombiana vibrante expresada en la marimba, el currulao y la voz de las cantaoras. Entre julio y octubre, las ballenas jorobadas llegan desde la Antártida para dar a luz en las aguas cálidas de Nuquí, Bahía Solano y Utría, ofreciendo un espectáculo natural conmovedor: saltos, cantos, madres enseñando a sus crías. Las playas son escenario del desove de tortugas marinas. El Parque Nacional Utría protege manglares, selva y mar. La gastronomía chocoana celebra el coco en todas sus formas: encocados, pusandao, arroz atollado. Lloró, uno de los lugares más lluviosos del mundo, registra hasta 13,000 mm de lluvia al año. El Chocó biogeográfico es naturaleza en estado puro, donde el ser humano convive humildemente con el poder de la selva y el océano.',
      climate: 'Tropical muy lluvioso, 25-30°C constante, humedad extrema, llueve 300+ días al año',
      bestTime: 'Julio-octubre (ballenas); diciembre-marzo (relativamente menos lluvia)',
      population: '530,000 habitantes'
    },
    tourPlans: [
      { name: 'Avistamiento de Ballenas', 
        duration: '4 días / 3 noches', 
        price: '$1.450.000 COP', 
        description: 'Observa ballenas jorobadas en su migración al Pacífico colombiano.', 
        image: 'https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2019/07/jorobada2.jpg', 
        includes: ['Vuelo + lancha', 'Hospedaje playa', 'Alimentación', 'Tours ballenas', 'Guías'], 
        itinerary: [
        { day: 1, title: 'Llegada al Paraíso', 
          activities: ['Vuelo a Nuquí/Bahía Solano', 'Lancha al hotel', 'Playa', 'Atardecer', 'Cena con marimba'] 
        },
        { day: 2, title: 'Ballenas', 
          activities: ['Tour avistamiento ballenas', 'Saltos y cantos', 'Snorkeling', 'Playa virgen', 'Fogata nocturna'] 
        },
        { day: 3, title: 'Selva y Mar', 
          activities: ['Caminata selva', 'Cascadas', 'Tortugas (temporada)', 'Pesca artesanal', 'Cena mariscos'] 
        },
        { day: 4, title: 'Despedida', 
          activities: ['Última mañana playa', 'Artesanías', 'Vuelo retorno'] 
        }
      ]},
      { name: 'Ecoturismo Pacífico', 
        duration: '5 días / 4 noches', 
        price: '$1.750.000 COP', 
        description: 'Inmersión total en biodiversidad del Chocó biogeográfico.', 
        image: 'https://visitvalle.travel/wp-content/uploads/2024/09/aventura-natural-en-el-pacifico-colombiano.webp', 
        includes: ['Todo transporte', 'Lodge ecológico', 'Todas comidas', 'Guías naturalistas', 'Actividades'], 
        itinerary: [
        { day: 1, title: 'Inicio', 
          activities: ['Llegada', 'Instalación eco-lodge', 'Charla conservación', 'Caminata introductoria'] 
        },
        { day: 2, title: 'Ballenas', 
          activities: ['Avistamiento ballenas', 'Fotografía', 'Educación ambiental'] 
        },
        { day: 3, title: 'Selva', 
          activities: ['Senderos selva', 'Ranas venenosas', 'Aves endémicas', 'Cascadas', 'Baño termal natural'] 
        },
        { day: 4, title: 'Comunidad', 
          activities: ['Visita comunidad afro', 'Aprendizaje marimba', 'Gastronomía local', 'Artesanías'] 
        },
        { day: 5, title: 'Última Mañana', 
          activities: ['Amanecer en playa', 'Última caminata', 'Regreso'] 
        }
      ]},
      { name: 'Bahía Solano Completo', 
        duration: '4 días / 3 noches', 
        price: '$1.350.000 COP', 
        description: 'Explora Bahía Solano con playas, selva y cultura afro.', 
        image: 'https://bahiasolano.com.co/wp-content/uploads/2019/07/Bah%C3%ADa-Solano-720x400.jpeg', 
        includes: ['Vuelo + lancha', 'Hospedaje', 'Alimentación', 'Tours', 'Actividades'], 
        itinerary: [
        { day: 1, title: 'Llegada', 
          activities: ['Vuelo a Bahía Solano', 'Lancha hotel', 'Playa El Valle', 'Atardecer', 'Marimba']
        },
        { day: 2, title: 'Selva', 
          activities: ['Sendero Nabugá', 'Cascadas', 'Piscinas naturales', 'Fauna', 'Plantas medicinales'] 
        },
        { day: 3, title: 'Ballenas y Tortugas', 
          activities: ['Avistamiento ballenas', 'Tortugas (temporada)', 'Snorkeling', 'Kayak'] 
        },
        { day: 4, title: 'Despedida', 
          activities: ['Artesanías', 'Última playa', 'Vuelo retorno'] 
        }
      ]},
      { name: 'Parque Nacional Utría', 
        duration: '3 días / 2 noches', 
        price: '$1.100.000 COP', 
        description: 'Explora el Parque Utría con manglares, selva y avistamiento.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDKFEf4RRV8gRbnFZgy5aQcWQ6MaXEzeFLbw&s', 
        includes: ['Transporte todo', 'Hospedaje parque', 'Alimentación', 'Guía parques', 'Entradas'], 
        itinerary: [
        { day: 1, title: 'Entrada Utría', 
          activities: ['Lancha a Utría', 'Sendero selva', 'Estación científica', 'Playa Cocalito'] 
        },
        { day: 2, title: 'Manglar y Mar', 
          activities: ['Kayak en manglares', 'Ballenas (temporada)', 'Snorkeling', 'Charla conservación'] 
        },
        { day: 3, title: 'Exploración', 
          activities: ['Caminata larga', 'Miradores', 'Regreso'] 
        }
      ]},
      { name: 'Surfing en Nuquí', 
        duration: '5 días / 4 noches', 
        price: '$1.600.000 COP', 
        description: 'Semana de surf en las mejores olas del Pacífico.', 
        image: 'https://static.wixstatic.com/media/c10ef5_a38c5ca86d79402382047f0acacc5ff4~mv2.jpg/v1/fill/w_1280,h_854,al_c/c10ef5_a38c5ca86d79402382047f0acacc5ff4~mv2.jpg', 
        includes: ['Todo incluido', 'Clases de surf', 'Equipo', 'Lodge surfero'], 
        itinerary: [
        { day: 1, title: 'Llegada', 
          activities: ['Vuelo a Nuquí', 'Instalación', 'Primera sesión surf', 'Atardecer']
         },
        { day: 2, title: 'Surf Intenso', 
          activities: ['Sesión mañana', 'Clase técnica', 'Sesión tarde', 'Video análisis'] 
        },
        { day: 3, title: 'Exploración', 
          activities: ['Surf diferentes playas', 'Guachalito', 'Tribugá'] 
        },
        { day: 4, title: 'Competencia', 
          activities: ['Mini torneo', 'Premios', 'Fogata', 'Marimba'] 
        },
        { day: 5, title: 'Última Ola', 
          activities: ['Sesión final', 'Certificado', 'Regreso'] 
        }
      ]},
      { name: 'Cultura Afrocolombiana del Pacífico', 
        duration: '3 días / 2 noches', 
        price: '$950.000 COP', 
        description: 'Inmersión en la cultura afro del Chocó con música, cocina y tradición.', 
        image: 'https://spanishincolombia.caroycuervo.gov.co/documentos/imagenes/RegionPacifica_cultura_negra.jpg', 
        includes: ['Hospedaje comunidad', 'Alimentación tradicional', 'Actividades culturales', 'Guías locales'], 
        itinerary: [
        { day: 1, title: 'Bienvenida', 
          activities: ['Llegada a comunidad', 'Bienvenida con currulao', 'Presentación familias', 'Cena tradicional'] 
        },
        { day: 2, title: 'Aprendizaje', 
          activities: ['Taller marimba', 'Cocina afro', 'Pesca artesanal', 'Medicina tradicional', 'Noche cultural'] 
        },
        { day: 3, title: 'Despedida', 
          activities: ['Misa gospel', 'Artesanías', 'Ceremonia despedida', 'Regreso'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'El Almejal', 
        type: 'Mariscos del Pacífico', 
        priceRange: 'Desde $30.000 hasta $80.000 C0P', 
        description: 'Lodge con restaurante de mariscos frescos.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuKJ2e8DPdBmBMUBdXUg5mdR4xs-AgxqwM7w&s', 
        specialties: ['Langosta', 'Pescado con coco', 'Encocado'], 
        rating: 4.6 
      },
      { name: 'Donde Doña Rosa', 
        type: 'Comida chocoana', 
        priceRange: 'Desde $30.000 hasta $80.000 C0P', 
        description: 'Cocina tradicional afrocolombiana.', 
        image: 'https://cloudfront-us-east-1.images.arcpublishing.com/semana/5HH2HIPZKJFONIO3VNIWFQAG5U.jpg', 
        specialties: ['Tapao de pescado', 'Arroz clavado', 'Pusandao'], 
        rating: 4.7 
      }
    ],
    gastronomy: {
      description: 'La cocina chocoana es un himno al coco y al mar, expresión pura de la tradición culinaria afrocolombiana del Pacífico. El coco está presente en casi todos los platos, desde el desayuno hasta la cena, rallado y exprimido para extraer su leche cremosa que se convierte en la base de encocados, arroces y sopas. Los pescadores salen cada madrugada a buscar pargo, corvina, sierra, toyo y camarón langostino en las aguas del Pacífico, ingredientes que llegan fresquísimos a las cocinas donde las señoras preparan recetas heredadas de generación en generación, acompañadas siempre de plátano verde, maduro, yuca, ñame y el infaltable ají chocoano.',
      typicalDishes: [
        { name: 'Encocado de Pescado', 
          description: 'El plato más emblemático del Chocó, donde pescado fresco (pargo, corvina o sierra) se cocina lentamente en una salsa espesa de leche de coco recién exprimida, cebolla, ajo, pimentón y especias secretas de cada cocinera. El pescado absorbe los sabores del coco hasta quedar tierno y jugoso, creando una salsa cremosa color marfil que se sirve abundante sobre arroz blanco con coco y patacones crujientes. Cada familia tiene su versión: algunas agregan camarón langostino, otras prefieren toyo o sierra; lo esencial es el coco fresco rallado a mano y exprimido con paciencia, nunca enlatado.', 
          image: 'https://comedera.com/wp-content/uploads/sites/9/2022/08/pescado-encocado.jpg', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Pusandao', 
          description: 'Plato genuino del Pacífico donde plátano verde se cocina hasta estar completamente blando, luego se machaca en pilón de madera hasta formar una masa suave y pegajosa que se mezcla con queso costeño rallado y chicharrón de cerdo desmenuzado. Se sirve caliente formando una especie de tortilla gruesa o bola, acompañado de más chicharrón encima y hogao de tomate y cebolla. Es un plato contundente, perfecto para desayuno o almuerzo, que representa la fusión de ingredientes africanos y americanos en la cocina chocoana.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/08/01/pusandao-de-bagre-1697.gif', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Arroz Clavado (Arroz con Coco)', 
          description: 'Arroz cocinado en leche de coco hasta que los granos quedan brillantes, esponjosos y llenos de sabor. El proceso tradicional requiere paciencia: primero se calienta la leche de coco hasta que se separa el aceite, luego se agrega el arroz y se cocina lentamente hasta que absorbe todo el líquido y queda con textura perfecta, ni duro ni pasado. Se sirve como base para pescado frito, camarón apanado o encocados, y a menudo se acompaña con tajadas de plátano maduro frito. El arroz clavado es tan esencial en la mesa chocoana como el arroz blanco en el resto de Colombia.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdFK1wip759Z1tjvLpXbySd6YTi-9rvpeDLQ&s', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Tapao de Pescado', 
          description: 'Sopa espesa y reconfortante donde pescado fresco se cocina con yuca, plátano verde, ñame, cilantro cimarrón y leche de coco, creando un caldo cremoso color blanco que alimenta cuerpo y alma. El pescado (generalmente pargo o corvina) se añade entero o en trozos grandes con espinas, y mientras hierve suelta su sabor al caldo junto con las verduras que se deshacen parcialmente espesando la sopa. Se sirve bien caliente en platos hondos, con arroz blanco aparte y limón para exprimir, perfecta para los días lluviosos del Pacífico. Cada cucharada es un abrazo líquido.', 
          image: 'https://recetas123.net/wp-content/uploads/tapao-de-pescado.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Atollado de Mariscos', 
          description: 'Arroz caldoso cocinado con una mezcla generosa de mariscos del Pacífico: camarón langostino, jaiba, piangua (molusco negro de manglar), pulpo y pescado, todo sofrito con cebolla, ajo, pimentón, cilantro y leche de coco. El arroz se cocina hasta quedar meloso, casi cremoso, absorbiendo los jugos de los mariscos. Se diferencia del arroz con mariscos tradicional por su textura húmeda y untuosa, similar a un risotto. Se sirve bien caliente con aguacate en tajadas, limón y ají chocoano picante. Es plato de celebración, reservado para domingos y fechas especiales.', 
          image: 'https://molinosvesga.com/wp-content/uploads/2024/02/arroz-con-mariscos-1024x576.jpg', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Sancocho de Pescado Chocoano', 
          description: 'Versión chocoana del sancocho que usa pescados del Pacífico (bocachico, bagre o pargo) cocinados en caldo aromático con yuca, plátano verde y maduro, ñame, mazorca de choclo tierno, cebolla larga, cilantro y ají. A diferencia de otros sancochos colombianos, este lleva un toque de leche de coco que redondea los sabores y le da cremosidad sutil. Se cocina en olla grande sobre fogón de leña, dejando que los ingredientes suelten sus sabores lentamente. Se sirve con arroz blanco, aguacate y limón, perfecto para reuniones familiares en las comunidades del río.', 
          image: 'https://lamatriarca.com/wp-content/uploads/2024/01/sancocho-de-pescado.webp', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Pescado Frito con Patacones', 
          description: 'Pescado entero (generalmente sierra, pargo o corvina) sazonado con sal, ajo y limón, luego frito en aceite bien caliente hasta quedar crujiente por fuera y jugoso por dentro. Se sirve acompañado de patacones (tajadas de plátano verde aplastadas y fritas dos veces hasta quedar doradas y crujientes), arroz con coco, ensalada de repollo y tomate, y hogao de cebolla y tomate. El secreto está en el punto de fritura del pescado: debe quedar con piel crujiente como papel y carne que se desprende fácilmente de la espina. Se acompaña con ají chocoano y limón.', 
          image: 'https://micevichedehoy.com/assets/images/pescado-frito-con-patacones_800x534.webp', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Piangua Guisada', 
          description: 'La piangua es un molusco negro que crece en las raíces de los mangles, recolectado a mano por las mujeres "piangueras" durante la marea baja. Se cocina guisada con cebolla, tomate, ajo, pimentón y leche de coco, creando un guiso oscuro y aromático de sabor intenso a mar. La carne de la piangua es firme y jugosa, parecida a un mejillón grande pero con sabor más fuerte. Se sirve con arroz blanco, plátano maduro frito y a veces con ñame cocido. Es plato de orgullo para las comunidades del manglar, símbolo de su relación ancestral con el ecosistema.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/elespectador/GA2RFNXLWVBFVH5GP7LQV3WFPE.jpg', 
          price: '$20.000 - $35.000 COP' }
      ],
      drinks: [
        {
          name: 'Viche',
          description: 'Aguardiente artesanal destilado de caña de azúcar en alambiques tradicionales. Fuerte licor ancestral del Pacífico chocoano.',
          image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/portadas_relaciona_4_3/public/node/article/field_image/viche%20ok.jpg?h=8abcec71&itok=UjaWoe5t',
          price: '$10.000 - $20.000 COP'
        },
        {
          name: 'Arrechón',
          description: 'Viche macerado con hierbas afrodisíacas del Pacífico (chontaduro, borojó, pipilongo). Licor tradicional de las fiestas chocoanas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWIkP9gEFtcpqPSMrSyX0eRMjY-Co3An_n6w&s',
          price: '$12.000 - $25.000 COP'
        },
        {
          name: 'Jugo de borojó',
          description: 'Fruta del Pacífico conocida como "viagra natural", sabor intenso y energizante. Rico en minerales y proteínas.',
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/elespectador/6VPGLR4YMNDBZBDINDZQJF7Q4A.jpeg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Lulada chocoana',
          description: 'Lulo machacado con hielo, limón y azúcar. Versión chocoana más refrescante que la valluna.',
          image: 'https://vecinavegetariana.com/wp-content/uploads/2022/05/Lulada-Lulo-Drink-Bebida-de-Lulo-Naranjilla-2-1.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Agua de coco natural',
          description: 'Coco fresco recién cortado de las palmas del Pacífico. Hidratación pura con electrolitos naturales.',
          image: 'https://content.cuerpomente.com/medio/2024/03/20/agua-coco-propiedades_0240399a_240320131640_1280x720.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Champús chocoano',
          description: 'Bebida espesa de maíz fermentado con lulo, piña, canela y clavo. Refrescante y tradicional afrocolombiana.',
          image: 'https://www.tropicanafm.com/wp-content/uploads/2025/01/champus.png',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Biche',
          description: 'Guarapo de caña de azúcar fermentado. Bebida ancestral del Pacífico, sabor dulce con toque alcohólico.',
          image: 'https://recetas.encolombia.com/wp-content/uploads/2022/07/Mango-Biche.webp',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Jugo de chontaduro con sal',
          description: 'Fruta del Pacífico color naranja, batida con sal y miel. Nutritiva y energética, sabor único.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIrAZMjeXhwA2DOAmIJl8OIWq6Y2CuYWENzg&s',
          price: '$5.000 - $10.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cocadas blancas y morenas',
          description: 'Dulce de coco rallado con azúcar (blanca) o panela (morena). Crujientes y dulces, artesanía del Pacífico.',
          image: 'https://i0.wp.com/unacocinafeliz.com/wp-content/uploads/2022/07/11.png?fit=855%2C589&ssl=1',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Alegrías de coco con panela',
          description: 'Bolas de coco rallado y panela prensadas. Dulce energético tradicional chocoano.',
          image: 'https://www.eluniversal.com.co/resizer/v2/JXTYFZTNFNBLZACUOOPT25S3UA.jpg?auth=53c0c3b178e92691e90a48e0151ba1770589b3aeb8a4c6726bb37b58684cbad1&smart=true&quality=70&width=1200&height=675',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Pan de coco (enrollado)',
          description: 'Pan dulce enrollado con coco rallado y panela. Suave y aromático, horneado en leña.',
          image: 'https://i.ytimg.com/vi/GhOAE6UufZQ/maxresdefault.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Dulce de plátano maduro',
          description: 'Plátano maduro cocido en almíbar de panela con canela y clavo. Textura caramelizada única.',
          image: 'https://www.infobae.com/resizer/v2/PJCEQHIPFNBDPFZS6MFPF7K7F4.jpg?auth=b4a4536987501786f0765540e95442f3091d54aec250206f4a6e08c59c54a911',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Manjar de coco',
          description: 'Dulce cremoso de leche de coco con panela. Suave como arequipe pero con sabor tropical.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkshDGZzaN8HlYI3Fwa_xX_efOKhnYlvorvQ&s',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Natilla con coco rallado',
          description: 'Natilla tradicional mezclada con coco fresco rallado. Postre cremoso del Pacífico colombiano.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAwbkcEZzm0DE0F4txVPPSsWDhHYcLZvP_BQ&s',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Torta de naidí',
          description: 'Torta hecha con palmito de naidí, fruta del Pacífico. Sabor único afrocolombiano, textura densa.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj9oB7gKEuIFgDniuSVqWOjpqT2-dsLYRdWQ&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Enyucado chocoano',
          description: 'Dulce de yuca rallada con coco y anís, horneado. Receta afrocolombiana del Pacífico.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2R7nZ8ZGa6l1n641_6MSbM61knHcL0qe24Q&s',
          price: '$4.000 - $8.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'El Cantil Ecolodge', 
        category: 'Eco-lodge 4 estrellas', 
        location: 'Nuquí', 
        price: '$550.000 COP/noche', 
        promo: 'Todo incluido con tours', 
        description: 'Lodge ecológico frente al mar.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/fa/8b/ec/photo1jpg.jpg?w=1200&h=1200&s=1', 
        amenities: ['Playa privada', 'Restaurante', 'Tours ballenas', 'Energía solar', 'Spa natural'], 
        rating: 4.8 
      },
      { name: 'Posada del Mar', 
        category: 'Posada', 
        location: 'Bahía Solano', 
        price: '$280.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Posada sencilla frente a la playa.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/02/ef/4d/14/posada-del-mar.jpg?w=900&h=500&s=1', 
        amenities: ['Vista al mar', 'Restaurante', 'Hamacas', 'Tours', 'Kayaks'], 
        rating: 4.5 
      },
      { name: 'Playa de Oro Lodge Nuquí', 
        category: 'Lodge', 
        location: 'Nuquí', 
        price: '$420.000 COP/noche', 
        promo: 'Avistamiento ballenas incluido', 
        description: 'Lodge boutique en la playa virgen de Nuquí con experiencias de naturaleza únicas.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/1e/9e/ef/caption.jpg?w=1200&h=1200&s=1', 
        amenities: ['Playa virgen', 'Restaurante mariscos', 'Tours ballenas', 'Kayak', 'Snorkel'], 
        rating: 4.6 
      },
      { name: 'Hotel Bahía Solano Centro', 
        category: '3 estrellas', 
        location: 'Bahía Solano', 
        price: '$200.000 COP/noche', 
        promo: 'Tour selva gratis', 
        description: 'Hotel en el pueblo de Bahía Solano con acceso a playas y senderos.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/1e/9e/ef/caption.jpg?w=1200&h=1200&s=1', 
        amenities: ['WiFi', 'Restaurante', 'Tours', 'Guías locales', 'Aire'], 
        rating: 4.3 
      },
      { name: 'Hostal Río Quibdó', 
        category: 'Hostal', 
        location: 'Quibdó', 
        price: '$110.000 COP/noche', 
        promo: 'Tour cultura afro', 
        description: 'Hostal en la capital del Chocó con tours a comunidades afrocolombianas y selva.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/cd/82/fa/hostal-rio-arabia.jpg?w=1200&h=1200&s=1', 
        amenities: ['WiFi', 'Restaurante', 'Tours', 'Ventilador', 'Parqueadero'], 
        rating: 4.0 
      },
      { name: 'Hotel Quibdó Capital', 
        category: '4 estrellas', 
        location: 'Quibdó', 
        price: '$220.000 COP/noche', 
        promo: 'Desayuno + tour selva', 
        description: 'Hotel moderno en Quibdó, capital del Chocó, con tours organizados a la selva y el Pacífico.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/01/af/1d/hotel-quibdo-plaza.jpg?w=900&h=500&s=1', 
        amenities: ['AC', 'WiFi', 'Piscina', 'Restaurante', 'Tours selva', 'Bar'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      {
        name: 'Avistamiento Ballenas Jorobadas',
        description: 'Entre julio y octubre, las ballenas jorobadas migran desde las frías aguas de la Antártida hasta el cálido Pacífico colombiano para dar a luz y enseñar a sus crías. Nuquí, Bahía Solano y el Parque Utría se convierten en escenarios privilegiados para observar saltos espectaculares de hasta 15 metros fuera del agua, escuchar sus cantos hipnóticos bajo el mar, y presenciar la ternura de las madres amamantando a sus ballenatos. Los tours en lancha se acercan respetuosamente siguiendo protocolos de conservación, permitiendo fotografías inolvidables. El avistamiento tiene éxito del 95% en temporada alta. Es una experiencia que conecta con la naturaleza en su forma más pura, recordando la fragilidad y belleza de la vida marina.',
        image: 'https://cdn.viajala.com/img/blog/Avistamiento%20de%20ballenas_M.jpg?EIviPNLps6P5xtNFqPNay8PD8UT7U6fH',
        hours: 'Temporada julio-octubre, tours 7:00 AM-5:00 PM',
        price: 'Paquete 4 días $1.400.000-$1.800.000 COP',
        duration: '3-4 días',
        highlights: [
          'Avistamiento de ballenas jorobadas con tasa de éxito del 95% en temporada',
          'Saltos espectaculares y cantos submarinos grabables con hidrófonos',
          'Madres enseñando a nadar a sus crías recién nacidas',
          'Guías biólogos que explican comportamiento y conservación marina'
        ],
        tips: [
          'Reserva con 2-3 meses de anticipación, temporada se llena rápido',
          'Lleva cámara con zoom óptico y protección contra agua',
          'Toma biodramina si eres propenso a mareos en lancha',
          'Usa ropa de secado rápido, te mojarás con la brisa marina'
        ]
      },
      {
        name: 'Parque Nacional Natural Utría',
        description: 'Joya de conservación en el Pacífico donde convergen manglares, selva húmeda tropical y mar abierto en un anfiteatro natural rodeado de montañas cubiertas de vegetación. El parque protege ecosistemas únicos: bosques de manglar donde anidan garzas y se esconde el camarón langostino, playas vírgenes de arena oscura donde desovan tortugas carey y golfinas, ríos cristalinos que bajan de la montaña formando piscinas naturales, y aguas profundas donde llegan ballenas jorobadas en temporada. Senderos interpretativos atraviesan la selva permitiendo avistar ranas venenosas de colores brillantes, perezosos, monos aulladores y tucanes. La estación científica ofrece charlas sobre biodiversidad y conservación. Es naturaleza en estado puro bajo protección de Parques Nacionales.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx0on0dmDfZgiAGifhaAsnCQSibgYfiSxTow&s',
        hours: '8:00 AM - 5:00 PM todos los días',
        price: 'Entrada $20.000 COP, paquetes 3 días $1.100.000 COP',
        duration: '2-3 días recomendados',
        highlights: [
          'Ecosistema único con manglares, selva y mar en un solo lugar',
          'Playa Cocalito con arena volcánica y piscinas naturales',
          'Kayak por manglares observando fauna (garzas, caimanes, peces)',
          'Estación científica con charlas de conservación y biodiversidad'
        ],
        tips: [
          'Llega en lancha desde Nuquí o Bahía Solano, no hay acceso terrestre',
          'Hospedaje básico dentro del parque, lleva linterna y repelente',
          'Contrata guía local, conocen fauna y mejores horarios de avistamiento',
          'Lleva efectivo, no hay cajeros ni señal de celular'
        ]
      },
      {
        name: 'Cascadas El Tigre',
        description: 'Conjunto de cascadas de agua cristalina que caen desde las montañas chocoanas formando piscinas naturales color esmeralda en medio de la selva más biodiversa del planeta. El sendero de acceso atraviesa bosque primario donde es común avistar tucanes, guacamayas, monos, perezosos y ranas dardo venenosas de colores eléctricos. El sonido del agua cayendo entre helechos gigantes y palmas crea una sinfonía natural. Las piscinas permiten nadar en agua pura de montaña mientras la cascada principal cae con fuerza desde 25 metros de altura. El entorno es mágico: luz filtrada por el dosel del bosque, humedad constante, plantas trepadoras y orquídeas silvestres por todas partes. Guías locales explican medicina ancestral y plantas comestibles de la selva.',
        image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/07/ba/f0/7b.jpg',
        hours: 'Tours 8:00 AM - 3:00 PM (evita tarde por lluvia)',
        price: 'Tour guiado $80.000-$120.000 COP por persona',
        duration: '4-5 horas incluyendo caminata',
        highlights: [
          'Cascada principal de 25 metros con piscinas naturales para nadar',
          'Caminata por selva primaria con fauna visible (monos, tucanes, ranas)',
          'Agua cristalina de montaña, la más pura del Pacífico',
          'Guías locales enseñan sobre plantas medicinales y comestibles'
        ],
        tips: [
          'Usa zapatos cerrados con buen agarre, sendero es resbaloso',
          'Lleva traje de baño bajo la ropa, piscinas son irresistibles',
          'Bolsa impermeable para celular y cámara, ambiente muy húmedo',
          'Sal temprano, después de mediodía llueve casi siempre'
        ]
      },
      {
        name: 'Playa Guachalito',
        description: 'Playa virgen de arena negra volcánica bañada por las olas perfectas del Pacífico, considerada uno de los mejores spots de surf de Colombia. Las olas consistentes de 1-3 metros atraen surfistas de todo el mundo, mientras que la playa también es santuario de desove para tortugas marinas carey y golfinas que llegan entre septiembre y diciembre a depositar sus huevos bajo la arena. Rodeada de selva tropical que llega hasta la orilla, ofrece atardeceres de colores imposibles cuando el sol se hunde en el horizonte marino. Eco-lodges de bajo impacto permiten hospedaje frente a la playa, despertando con el sonido de las olas. No hay luz eléctrica de red, solo velas y plantas solares, lo que preserva el ambiente natural y el cielo estrellado.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/d4/db/e7/getlstd-property-photo.jpg?w=900&h=500&s=1',
        hours: 'Acceso libre 24/7, mejor surf 6:00 AM-10:00 AM',
        price: 'Acceso gratuito, lancha $50.000-$80.000 COP',
        duration: 'Día completo o estadía varios días',
        highlights: [
          'Olas perfectas para surf nivel intermedio-avanzado, consistentes todo el año',
          'Desove de tortugas marinas (septiembre-diciembre), tours nocturnos guiados',
          'Atardeceres espectaculares con el sol hundiéndose en el Pacífico',
          'Ambiente eco-friendly sin electricidad, conexión total con naturaleza'
        ],
        tips: [
          'Lleva tabla de surf o alquila en el lodge, olas potentes requieren experiencia',
          'Si visitas en temporada de tortugas, únete a patrullas nocturnas de conservación',
          'No hay cajeros, lleva todo el efectivo que necesitarás',
          'Protector solar biodegradable, la arena negra absorbe calor intensamente'
        ]
      },
      {
        name: 'Bahía Solano',
        description: 'Pueblo pesquero del Pacífico que combina el auténtico estilo de vida chocoano con acceso a experiencias naturales únicas: ballenas jorobadas, selva biodiversa, playas vírgenes y cultura afrocolombiana. Sus calles polvorientas albergan restaurantes familiares donde sirven pescado recién capturado en encocado de coco, tiendas de artesanías, y cantinas donde suena marimba en las noches. Desde aquí salen tours a El Valle (playa idílica), senderos hacia cascadas como Nabugá, y expediciones de pesca deportiva. El aeropuerto pequeño conecta con Medellín y Quibdó. Las posadas y eco-lodges ofrecen hospitalidad cálida. Bahía Solano es punto de partida perfecto para explorar el Chocó, equilibrando comodidades básicas con autenticidad cultural.',
        image: 'https://awake.travel/blog/wp-content/uploads/2019/09/Selva.jpg',
        hours: 'Pueblo 24/7, tours desde 7:00 AM',
        price: 'Estadía desde $200.000 COP/noche, tours variables',
        duration: '3-5 días ideales',
        highlights: [
          'Playa El Valle con arena dorada y palmeras, una de las más bellas del Pacífico',
          'Sendero Nabugá con cascadas y piscinas naturales en la selva',
          'Gastronomía afrochocoana auténtica: encocados, tapao, pescado frito',
          'Pesca deportiva de alto nivel: atún, pez vela, dorado en aguas profundas'
        ],
        tips: [
          'Vuelos desde Medellín son la forma más rápida, reserva con anticipación',
          'Cambio climático: llueve casi todos los días, empaca impermeable siempre',
          'Contrata tours con operadores locales certificados para mejor experiencia',
          'Aprende algunas palabras del argot local, la gente es muy cálida y conversadora'
        ]
      },
      {
        name: 'Nuquí',
        description: 'Epicentro del turismo de naturaleza en el Pacífico chocoano, pequeño puerto donde convergen surfistas buscando olas perfectas, observadores de ballenas en temporada, y viajeros que buscan desconexión total en la selva junto al mar. Las playas cercanas como Tribugá, Coquí, Guachalito y Joví ofrecen eco-lodges boutique donde la energía viene de paneles solares y el menú del día depende de lo que los pescadores traigan esa mañana. Termales naturales de agua caliente brotan en la playa de Termal, creando piscinas donde bañarse mientras las olas rompen a metros. La selva rodea todo, con senderos que llevan a cascadas, avistamiento de fauna, y comunidades indígenas Emberá. Nuquí es remoto, auténtico, y transforma a quienes lo visitan.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/10/87/ea/caption.jpg?w=900&h=500&s=1',
        hours: 'Pueblo 24/7, mejores experiencias 6:00 AM-6:00 PM',
        price: 'Eco-lodges desde $400.000 COP/noche todo incluido',
        duration: '4-5 días mínimo recomendado',
        highlights: [
          'Termales naturales en la playa donde agua caliente emerge de las rocas',
          'Surf de clase mundial en playas como Tribugá y Guachalito',
          'Eco-lodges sostenibles con experiencias de inmersión en naturaleza',
          'Cultura afrochocoana viva: marimba, currulao, gastronomía del Pacífico'
        ],
        tips: [
          'Vuelos desde Medellín o Quibdó, reserva con meses de anticipación en temporada alta',
          'Empaca liviano pero completo: repelente, bloqueador, impermeable son esenciales',
          'No hay cajeros ni buena señal, lleva efectivo suficiente',
          'Mentalízate para desconectarte: sin WiFi confiable, es parte del encanto'
        ]
      },
      {
        name: 'Comunidades Emberá',
        description: 'Visita a comunidades indígenas Emberá que habitan en tambos (casas tradicionales) a lo largo de los ríos del Chocó, preservando su cultura ancestral de caza, pesca, artesanía y medicina natural. La experiencia incluye navegación en canoa por ríos rodeados de selva, bienvenida con música de flautas y tambores, demostración de pintura corporal con jagua (tinte natural negro), talleres de cestería y talla en madera de tagua, y comida tradicional preparada en fogón de leña (pescado, plátano, yuca). Los Emberá comparten conocimientos sobre plantas medicinales que usan desde hace siglos. Las mujeres elaboran collares de chaquiras con diseños geométricos que representan elementos de la naturaleza. Es turismo comunitario ético que apoya económicamente a las familias indígenas.',
        image: 'https://www.shutterstock.com/image-photo/embera-puru-village-panama-traditional-260nw-2134121943.jpg',
        hours: 'Tours 9:00 AM - 3:00 PM con reserva previa',
        price: 'Tour $150.000-$250.000 COP por persona',
        duration: '5-6 horas (medio día)',
        highlights: [
          'Navegación en canoa tradicional por ríos de la selva',
          'Ceremonia de bienvenida con música ancestral de flautas y tambores',
          'Pintura corporal con jagua, el tinte natural que dura 7-10 días',
          'Almuerzo tradicional Emberá: pescado envuelto en hoja, plátano, yuca'
        ],
        tips: [
          'Lleva efectivo para comprar artesanías directamente a los artesanos',
          'Respeta las costumbres: pide permiso antes de tomar fotografías',
          'Usa repelente de insectos biodegradable, estarás en zona selvática',
          'Pregunta sobre plantas medicinales, los Emberá son maestros herbolarios'
        ]
      },
      {
        name: 'Playa Tribugá',
        description: 'Playa salvaje y virgen que representa el Pacífico en su estado más puro y auténtico, donde la selva tropical se encuentra directamente con el océano sin desarrollo urbano intermedio. Las olas rompen con fuerza constante creando uno de los spots de surf más desafiantes de Colombia, recomendado solo para surfistas experimentados. La playa se extiende por kilómetros sin construcciones, solo eco-lodges de bajo impacto escondidos entre cocoteros y almendros. Delfines y mantarrayas son avistamientos comunes desde la orilla. Por la noche, bioluminiscencia ocasional ilumina las olas con destellos azul eléctrico. El proyecto de puerto de aguas profundas que amenazaba la zona fue suspendido, manteniendo Tribugá como santuario natural. Atardeceres apocalípticos pintan el cielo de naranjas y púrpuras.',
        image: 'https://agendadelmar.com/wp-content/uploads/2021/10/37a07-tribuga-agenda.jpg',
        hours: 'Acceso libre 24/7, mejor visita 7:00 AM-6:00 PM',
        price: 'Transporte en lancha $60.000-$100.000 COP',
        duration: 'Día completo o estadía varios días',
        highlights: [
          'Playa virgen de kilómetros sin desarrollo, naturaleza 100% intacta',
          'Surf de olas grandes y potentes para riders experimentados',
          'Avistamiento de delfines y mantarrayas desde la orilla',
          'Bioluminiscencia nocturna ocasional (plancton que brilla al movimiento)'
        ],
        tips: [
          'Solo para surfistas avanzados, las olas son poderosas y el fondo rocoso',
          'Lleva todo lo necesario, no hay tiendas ni servicios',
          'Protección solar extrema, la arena negra refleja e intensifica el sol',
          'Respeta el entorno prístino, lleva tu basura de regreso'
        ]
      },
      {
        name: 'Manglares del Pacífico',
        description: 'Ecosistema único de bosques de mangles que crecen donde el agua dulce de los ríos se encuentra con el agua salada del Pacífico, creando un hábitat de biodiversidad explosiva. Las raíces aéreas de los mangles (mangle rojo, blanco, negro) forman laberintos naturales donde se refugian peces juveniles, camarones, cangrejos, y la preciada piangua (molusco recolectado por las piangueras). Tours en kayak permiten navegar silenciosamente entre las raíces observando garzas, ibis, martín pescador, y si hay suerte, caimanes. El manglar es también guardería del océano: aquí nacen y crecen las crías de peces que luego pueblan el mar. Los guías explican la importancia ecológica del manglar como barrera contra tsunamis y erosión.',
        image: 'https://occidente.co/wp-content/uploads/2023/02/A-cuidar-los-manglares-del-Pacifico.jpg',
        hours: 'Tours 7:00 AM - 5:00 PM según mareas',
        price: 'Tour en kayak $80.000-$130.000 COP',
        duration: '3-4 horas',
        highlights: [
          'Kayak entre las raíces aéreas de mangles en completo silencio',
          'Avistamiento de aves acuáticas: garzas, ibis, martín pescador, águila pescadora',
          'Aprendizaje sobre la piangua y el trabajo de las piangueras afrocolombianas',
          'Educación ambiental sobre importancia del manglar como guardería marina'
        ],
        tips: [
          'Revisa tabla de mareas, mejor experiencia durante marea alta',
          'Lleva ropa que pueda mojarse, salpicaduras son inevitables',
          'Binoculares para avistamiento de aves, la diversidad es increíble',
          'Silencio durante el tour aumenta las probabilidades de ver fauna'
        ]
      },
      {
        name: 'Termales de Nuquí',
        description: 'Fenómeno geológico único donde aguas termales volcánicas brotan directamente en la playa, mezclándose con el agua fría del Pacífico para crear piscinas naturales de temperatura perfecta. Las rocas forman pozos donde el agua caliente emerge a 40-45°C, mientras a solo metros las olas del océano rompen con fuerza. Bañarse en estas termas naturales mientras contemplas el horizonte infinito del Pacífico y escuchas el rugido de las olas es experiencia mística. El agua termal contiene minerales beneficiosos para la piel y músculos. Las pozas más grandes acomodan varias personas, creando spa natural gratuito. Mejor momento es durante marea baja cuando las piscinas están más definidas. El entorno es selva virgen que llega hasta la arena negra.',
        image: 'https://awake.travel/storage/courses/1705335001537264.jpg?v=M0Y0T1cB05YZsKbp',
        hours: 'Acceso libre 24/7, mejor durante marea baja',
        price: 'Gratuito, transporte $40.000-$80.000 COP',
        duration: '2-3 horas',
        highlights: [
          'Aguas termales naturales brotando directamente en la playa',
          'Temperatura perfecta 38-42°C, ideal para relajación muscular',
          'Vista al Pacífico infinito mientras te bañas en aguas curativas',
          'Entorno totalmente natural, sin construcciones ni comercialización'
        ],
        tips: [
          'Consulta horarios de marea baja para encontrar las mejores piscinas',
          'Lleva toalla y muda de ropa, querrás quedarte horas',
          'Hidratación constante, el calor del agua más el clima te deshidrata',
          'Visita temprano en la mañana para tener las termas casi solo para ti'
        ]
      }
    ]
  },

  'Nariño': {
    name: 'Nariño',
    region: 'Nariño',
    description: 'Santuario de Las Lajas y volcanes.',
    price: 'Desde $440.000 COP',
    image: 'https://i.pinimg.com/originals/f1/a9/9e/f1a99e5197276f96f8463e6699378393.jpg',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/76/42/5c/one-of-the-most-beautiful.jpg?w=500&h=400&s=1', 
      'https://colombia.travel/sites/default/files/naturaleza_narino.jpg', 
      'https://www.turismopasto.com/wp-content/uploads/2018/04/laguna-cocha-lanchas-turismo-pasto-700x466.jpg'],
    highlights: ['Pasto', 'Las Lajas', 'Laguna de La Cocha', 'Volcán Galeras'],
    detailedInfo: {
      history: 'Nariño es el departamento de los contrastes andinos, donde las montañas tocan el cielo y la fe se expresa en piedra. El Santuario de Las Lajas, construido sobre un puente que cruza el cañón del río Guáitara, es una de las iglesias más bellas del mundo, surgida del milagro de la aparición de la Virgen en la roca en 1754. Su arquitectura neogótica desafía la gravedad, emergiendo del abismo como una catedral de cuento. Pasto, la capital, vibra en enero con el Carnaval de Negros y Blancos, Patrimonio Cultural Inmaterial de la Humanidad, donde el arte efímero de las carrosas y el juego simbólico de negros y blancos celebran la diversidad y la igualdad. La Laguna de La Cocha, segunda laguna más grande de Colombia, ofrece la isla santuario de La Corota y paisajes de película entre neblina. El Volcán Galeras, activo y vigilado, domina el horizonte de Pasto. La gastronomía nariñense incluye el cuy asado, empanadas de harina de trigo, y el champús. Nariño es también biodiversidad única en el Santuario de Flora Isla de La Corota y páramos alto andinos donde el frailejón es rey.',
      climate: 'Frío de montaña en Pasto (8-16°C), variado según altitud (páramo a valle)',
      bestTime: 'Todo el año; enero (Carnaval de Negros y Blancos); junio-agosto (seco)',
      population: '1.8 millones de habitantes'
    },
    tourPlans: [
      { name: 'Las Lajas y Laguna', 
        duration: '3 días / 2 noches', 
        price: '$520.000 COP', 
        description: 'Santuario de Las Lajas, Laguna de La Cocha y cultura nariñense.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc5Fsz36-iCriwxBcFVqYDuWLV0S642b5reA&s', 
        includes: ['Hotel', 'Desayunos', 'Transporte', 'Entradas', 'Guía'], 
        itinerary: [
        { day: 1, title: 'Las Lajas', 
          activities: ['Llegada a Ipiales', 'Santuario de Las Lajas', 'Historia del milagro', 'Cañón del Guáitara', 'Hotel en Ipiales'] 
        },
        { day: 2, title: 'Laguna de La Cocha', 
          activities: ['Traslado a laguna', 'Isla La Corota', 'Reserva natural', 'Trucha fresca', 'Artesanías'] 

        },
        { day: 3, title: 'Pasto', 
          activities: ['City tour Pasto', 'Museo del Carnaval', 'Compras barniz de Pasto', 'Regreso']
        }
      ]},
      { name: 'Volcán Galeras', 
        duration: '2 días / 1 noche', 
        price: '$450.000 COP', 
        description: 'Ascenso al volcán activo Galeras con guías especializados.', 
        image: 'https://colombia.travel/sites/default/files/styles/imagen_650x450_escala_y_recorte/public/banner-volcan-galeras.jpg.webp?itok=BGkSsUfn', 
        includes: ['Hotel', 'Guía vulcanólogo', 'Transporte', 'Equipo', 'Seguro'], 
        itinerary: [
        { day: 1, title: 'Preparación', 
          activities: ['Briefing seguridad', 'Equipo especializado', 'Aclimatación', 'Hotel'] },
        { day: 2, title: 'Ascenso', 
          activities: ['Madrugada inicio', 'Ascenso 4,276 msnm', 'Cráter (condiciones permitiendo)', 'Fumarolas', 'Descenso'] 
        }
      ]},
      { name: 'Carnaval de Negros y Blancos', 
        duration: '5 días / 4 noches', 
        price: '$750.000 COP', 
        description: 'Vive el carnaval Patrimonio de la Humanidad en Pasto.',
        image: 'https://awake.travel/storage/courses/1693511741527228.jpg?v=M0Y0T1cB05YZsKbp', 
        includes: ['Hotel', 'Desayunos', 'Palcos desfiles', 'Eventos', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Carnavalito', 
          activities: ['Llegada a Pasto', 'Desfile Carnavalito', 'Comparsas infantiles', 'Fiesta'] 
        },
        { day: 2, title: 'Día de Negros', 
          activities: ['Tradición afro', 'Pintura negra', 'Comparsas', 'Rumba'] 
        },
        { day: 3, title: 'Día de Blancos', 
          activities: ['Talco blanco', 'Carrosas monumentales', 'Arte efímero', 'Concursos'] 
        },
        { day: 4, title: 'Arcoíris', 
          activities: ['Desfile clausura', 'Colores', 'Premios', 'Fiesta final'] 
        },
        { day: 5, title: 'Despedida', 
          activities: ['Museo del Carnaval', 'Compras', 'Regreso'] 
        }
      ]},
      { name: 'Ruta del Cuy Nariñense', 
        duration: '2 días / 1 noche', 
        price: '$350.000 COP', 
        description: 'Gastronomía nariñense con cuy, empanadas y tradición.', 
        image: 'https://www.pasto.gov.co/images/2024/ene/XX_Festival_del_Cuy.jpg', 
        includes: ['Hotel', 'Comidas típicas', 'Tours gastronómicos', 'Guía'], 
        itinerary: [
        { day: 1, title: 'Gastronomía Pasto', 
          activities: ['Empanadas de harina', 'Cuy asado típico', 'Champús', 'Helados de Pila', 'Clase cocina'] 
        },
        { day: 2, title: 'Pueblos', 
          activities: ['Túquerres', 'Quesillo', 'Almuerzo campesino', 'Mercado', 'Regreso'] 
        }
      ]},
      { name: 'Túquerres y Páramos', 
        duration: '2 días / 1 noche', 
        price: '$380.000 COP', 
        description: 'Explora Túquerres y los páramos nariñenses.', 
        image: 'https://turismo.narino.gov.co/wp-content/uploads/2025/10/1_Sabana_de_Tuquerres-1024x683.jpg', 
        includes: ['Hotel', 'Alimentación', 'Tours', 'Guía naturalista', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Túquerres', 
          activities: ['Pasto-Túquerres', 'Pueblo colonial', 'Quesillo artesanal', 'Páramo cercano', 'Hotel'] 
        },
        { day: 2, title: 'Páramo', 
          activities: ['Caminata páramo', 'Frailejones', 'Lagunas', 'Avistamiento aves', 'Regreso'] 
        }
      ]},
      { name: 'Frontera Ecuador - Ipiales', 
        duration: '1 día', price: '$180.000 COP', 
        description: 'Tour por Ipiales, Las Lajas y compras frontera.', 
        image: 'https://rubenyelmundo.com/wp-content/uploads/2023/12/InShot_20231226_192636908-1.webp', 
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'], 
        itinerary: [
        { day: 1, title: 'Ipiales', 
          activities: ['Pasto-Ipiales', 'Santuario Las Lajas', 'Cañón Guáitara', 'Almuerzo', 'Compras frontera', 'Tulcán Ecuador (opcional)', 'Regreso'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'Kokorico', 
        type: 'Pollo asado', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Cadena local famosa por pollo asado nariñense.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/89/6f/ee/vista-del-kokoriko-de.jpg?w=900&h=500&s=1', 
        specialties: ['Pollo asado', 'Papas criollas', 'Ají nariñense'], 
        rating: 4.6 
      },
      { name: 'El Mirador', 
        type: 'Comida nariñense', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Vista panorámica con trucha y cuy.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaRC1CRdKeWjDPDt7cCjsst5TBz6tSZpVbyw&s', 
        specialties: ['Trucha La Cocha', 'Cuy asado', 'Champús'], 
        rating: 4.5 
      }
    ],
    gastronomy: {
      description: 'La cocina nariñense es síntesis andina de altura, donde la influencia ecuatoriana se encuentra con tradiciones indígenas pastos y quillacingas en un clima frío que pide platos calientes y contundentes. El cuy, considerado manjar sagrado desde tiempos precolombinos, se cría en las cocinas campesinas y se asa entero para celebraciones. Las empanadas se hacen con masa de harina de trigo (no maíz como en el resto de Colombia), fritas en aceite hirviendo hasta quedar doradas y crujientes. La Laguna de La Cocha provee truchas frescas que llegan directo a los restaurantes de Pasto. El clima frío privilegia caldos humeantes, hervidos reconfortantes con carne, papa, yuca, col y hierbas, y el champús, bebida espesa dulce que calienta el cuerpo en las tardes pastusas mientras cae la neblina sobre los volcanes.',
      typicalDishes: [
        { name: 'Cuy Asado', 
          description: 'Plato emblemático de los Andes nariñenses donde el cuy (cobayo) se cría en las cocinas campesinas alimentado con alfalfa y desperdicios de cocina hasta alcanzar tamaño ideal. Se sacrifica, pela, limpia y se adoba con ajo, comino, sal y especias secretas, luego se asa lentamente sobre brasas de carbón o en horno hasta que la piel queda crujiente color dorado oscuro y la carne tierna y jugosa. Se sirve entero o partido a la mitad, acompañado de papas criollas cocidas con cáscara, mote de maíz, ají de maní picante y ensalada de lechuga y tomate. Es plato de celebración, herencia directa de la cultura incaica.', 
          image: 'https://comedera.com/wp-content/uploads/sites/9/2022/07/Cuy-asado-shutterstock_395387146.jpg  ', 
          price: '$35.000 - $50.000 COP' 
        },
        { name: 'Trucha de La Cocha', 
          description: 'Trucha arcoíris fresca pescada en la Laguna de La Cocha, segunda laguna más grande de Colombia ubicada a 2,800 metros de altitud. La trucha se cría en las aguas heladas y puras de la laguna, alimentada naturalmente, resultando en carne rosada, firme y de sabor delicado. Se prepara frita entera con ajo y sal hasta quedar crujiente por fuera, o al ajillo con mantequilla, ajo picado y perejil. Se sirve con papas criollas saladas, arroz blanco, ensalada fresca y tajadas de limón. Los restaurantes junto a la laguna la sirven con vista panorámica mientras la neblina cubre el agua.', 
          image: 'https://surdestino.com/wp-content/uploads/2025/04/trucha-arcoiris-asada.jpeg', 
          price: '$22.000 - $35.000 COP' 
        },
        { name: 'Empanadas Nariñenses', 
          description: 'Diferentes de cualquier otra empanada colombiana, se elaboran con masa de harina de trigo (no maíz), agua, sal y manteca, amasada hasta quedar suave y elástica. El relleno tradicional es papa criolla cocida y desmenuzada, mezclada con carne de res molida guisada, cebolla larga, comino y color. Se arman formando medias lunas, sellando bien los bordes, y se fríen en aceite de girasol bien caliente hasta quedar doradas, crujientes y huecas. Se sirven calientes con ají de maní (salsa de maní molido con cilantro, cebolla y ají picante) que se vierte dentro. Son desayuno, once, cena, compañeras del champús en las tardes frías de Pasto.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCJFOkKTegewZcNl-Of6grp3TpV0439zPKgg&s', 
          price: '$3.000 - $6.000 COP' 
        },
        { name: 'Hervido Pastuso', 
          description: 'Caldo contundente y reconfortante perfecto para el clima frío de Pasto, preparado con carne de res (costilla, hueso carnudo, falda), papa criolla, papa sabanera, yuca, col, zanahoria, arveja, habas, mazorca de choclo tierno, cebolla larga, ajo y cilantro cimarrón. Se cocina lentamente en olla grande hasta que la carne está tierna y las verduras suaves, el caldo adquiere sabor profundo color dorado. Se sirve en platos hondos humeantes con todo adentro, acompañado de arroz blanco, aguacate y ají. Es plato de domingo, de almuerzo familiar, de días de mercado. Cada familia tiene su versión con los ingredientes de temporada.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW0YY0w_ScGvwG5R5h9jAXwV3cyM432kgr_w&s', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Hornado Pastuso', 
          description: 'Cerdo entero adobado con ajo, comino, cebolla larga, cerveza y especias, luego horneado lentamente durante 6-8 horas hasta que la carne está tan tierna que se deshace y la piel crujiente como chicharrón. La grasa se derrite internamente manteniendo la carne jugosa. Se sirve desmenuzado con mote de maíz blanco cocido, llapingachos (tortillas de papa con queso), ensalada de cebolla roja encurtida con limón, ají de maní y ají de tomate de árbol. Es plato festivo, de mercados dominicales, de celebraciones grandes. Cada hornador tiene su receta secreta de adobo.', 
          image: 'https://colombia.co/sites/default/files/marca-pais/media/images/Hornado-pastuso.webp', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Llapingachos con Chorizo', 
          description: 'Tortillas gruesas de papa criolla cocida y machacada, mezclada con queso costeño rallado, cebolla larga picada fina y mantequilla, formando discos que se asan en budare o plancha hasta quedar dorados y con costra crujiente por fuera, suaves por dentro. Se sirven acompañados de chorizo antioqueño frito, huevo frito con yema líquida, aguacate en tajadas, hogao de tomate y cebolla, y ají. Son herencia de la influencia ecuatoriana en la cocina nariñense, adaptados con ingredientes locales. Perfectos para desayuno o almuerzo campesino.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzrSPI_rWPJuRA7OA_smrbBJSM_xydn8HnfA&s', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Fritada Nariñense', 
          description: 'Carne de cerdo cortada en trozos medianos con piel, cocinada en su propia grasa dentro de paila de bronce grande, con ajo, comino, cebolla, chicha o cerveza, hasta que el líquido se evapora y la carne queda frita en su grasa, tierna por dentro y dorada crujiente por fuera. El secreto está en el punto exacto de cocción: ni seca ni grasosa. Se sirve con mote de maíz blanco, tortillas de papa, plátano maduro frito, ensalada de tomate y cebolla, y ají de maní. Es plato de ferias, mercados, fiestas patronales y almuerzos dominicales en familia.', 
          image: 'https://media.viajando.travel/p/0558674e97815a60bed3f3886545397c/adjuntos/236/imagenes/000/653/0000653475/1200x0/smart/fritada-narinense-ipialesjpg.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Morcilla Nariñense', 
          description: 'Embutido artesanal hecho con sangre de cerdo, arroz cocido, arveja verde, zanahoria en cubitos, cebolla larga, especias y hierbas aromáticas, todo mezclado y embutido en tripa natural de cerdo, luego hervido hasta cocción. Se fríe en plancha o parrilla antes de servir, quedando crujiente por fuera. Se acompaña con arepa de maíz, papa criolla cocida, ají y a veces chicharrón. La morcilla nariñense se distingue por llevar verduras picadas visibles y tener textura menos compacta que otras regiones. Es elemento tradicional de fritangas y mercados campesinos.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMfZ3VMaV-RXuE3cvj4IRqgsoFBwjPeF6sww&s', 
          price: '$12.000 - $22.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Champús nariñense',
          description: 'Bebida espesa de maíz fermentado con lulo, piña, canela y clavo. Refrescante y dulce, herencia indígena de los Pastos.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZOOf41kyv_atu3_oEPBJp2gArm6NK0GvINg&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Hervido nariñense',
          description: 'Aguapanela caliente con aguardiente, naranja, canela, clavo y hierbas aromáticas. Reconfortante para el frío de Pasto.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZOOf41kyv_atu3_oEPBJp2gArm6NK0GvINg&s',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Canelazo nariñense',
          description: 'Aguardiente con aguapanela, canela, clavo, naranja y limón. Caliente y especiado, tradición de las noches frías pastunas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP3V_3MajN0olPCZW4vfDK0GiuHbxlFjCp0g&s',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Aguapanela con queso',
          description: 'Panela disuelta en agua caliente con queso campesino que se derrite. Tradicional del altiplano nariñense.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs7H97rMY-gz_RXM9XbF2W4mu8gluCIOzH5g&s',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Chicha de maíz pastusa',
          description: 'Bebida fermentada de maíz blanco con panela. Herencia de los indígenas Quillacingas, sabor agridulce.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_4TwIeaK8-LRi_nQS0ufogQ-BV-mpHj1evg&s',
          price: '$3.500 - $7.000 COP'
        },
        {
          name: 'Morocho',
          description: 'Bebida caliente espesa de maíz triturado con leche, panela y canela. Nutritiva y reconfortante.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm6MlFeHMTxsoeIBKm5JxOBla2OYIcNsaLjg&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Jugo de tomate de árbol',
          description: 'Fruta andina de sabor ácido-dulce. Jugo refrescante y nutritivo, rico en vitaminas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR86BeNqXJzoKfxfBxU1HZvN9TJfW60QfgaRw&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Café cerrero pastuso',
          description: 'Café fuerte y oscuro de Nariño, preparado en olleta de barro. Región cafetera de altura reconocida mundialmente.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCN7zkt7NyWlLUQxHvxO0ynCwnUYBEkU_nbA&s',
          price: '$2.500 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Helados de paila',
          description: 'Helado artesanal batido en paila de bronce sobre hielo y sal. Tradición de más de 100 años en Nariño, textura única.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc8JuQDxy_Z9tlf1LCyo05vq00g4iqcDZTzw&s',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Dulce de chilacuán',
          description: 'Zapallo (calabaza) cocido en almíbar de panela con canela y clavo. Dulce tradicional andino.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Dm_RyVwyOYK-uUrFIwS4NKA6_gUKNES2Fg&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Quesillo con miel',
          description: 'Postre cremoso de leche cuajada con miel de panela. Textura suave como flan, sabor tradicional nariñense.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Dm_RyVwyOYK-uUrFIwS4NKA6_gUKNES2Fg&s',
          price: '$7.000 - $13.000 COP'
        },
        {
          name: 'Alfajores pastusos',
          description: 'Galletas rellenas de arequipe espolvoreadas con azúcar en polvo. Tradición de las panaderías de Pasto.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9JvOZURxAfb8IiEvNHJm1E0bTpD4GauJLTQ&s',
          price: '$2.000 - $4.000 COP c/u'
        },
        {
          name: 'Manjar de leche nariñense',
          description: 'Dulce de leche cremoso de las lecherías del altiplano. Textura espesa y sabor intenso.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqSeLEl8HcieZw_KoY_LBPHd4P31j_rW9Iag&s',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Esponjado de mora',
          description: 'Postre cremoso de mora con clara de huevo batida. Textura de mousse, sabor frutal de los Andes.',
          image: 'https://i.pinimg.com/564x/48/6f/49/486f495e97a5c70d444d7eb37561d701.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Suspiros pastusos',
          description: 'Merengues crujientes de clara de huevo y azúcar. Tradicionales de las fiestas de Pasto.',
          image: 'https://esnobgourmet.com/wp-content/uploads/2020/08/suspiros-merenguitos-receta-paso-a-paso.jpg',
          price: '$2.500 - $5.000 COP c/u'
        },
        {
          name: 'Cocadas de panela',
          description: 'Dulce de coco rallado con panela en lugar de azúcar. Versión nariñense con sabor a caramelo.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/04/Cocadas-de-Coco-con-Panela-receta-colombiana-1024x600.jpg',
          price: '$2.500 - $5.000 COP c/u'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Las Lajas Plaza', 
        category: '3 estrellas', 
        location: 'Ipiales', 
        price: '$180.000 COP/noche', 
        promo: 'Vista a Las Lajas', 
        description: 'Hotel cerca del santuario.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max300/784468760.jpg?k=3cc180ee64122a70505f69e10a22d5a079b949cd3991148ca643f8bc308df239&o=', 
        amenities: ['WiFi', 'Restaurante', 'Calefacción', 'Parking', 'Tours'], 
        rating: 4.4 
      },
      { name: 'Sindamanoy Hotel', 
        category: '4 estrellas', 
        location: 'Pasto', 
        price: '$250.000 COP/noche', 
        promo: '10% descuento carnaval', 
        description: 'Hotel boutique en Pasto.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZzmFyz7G-J7ts6XcQXyt5x9maUFIeDovjvA&s', 
        amenities: ['Spa', 'Restaurante', 'Bar', 'WiFi', 'Room service'], 
        rating: 4.6 
      },
      { name: 'Hotel Cuellar Pasto', 
        category: '4 estrellas', 
        location: 'Pasto',
        price: '$220.000 COP/noche', 
        promo: 'Desayuno + tour Galeras', 
        description: 'Hotel histórico en el corazón de Pasto con excelente servicio.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrVhEx2ovip64Oa1WxcXQfvfmpncsjFcuFFw&s', 
        amenities: ['WiFi', 'Restaurante', 'Bar', 'Calefacción', 'Room service', 'Tours'], 
        rating: 4.5 
      },
      { name: 'Cabaña La Cocha Nariño', 
        category: 'Eco-lodge', 
        location: 'Laguna de La Cocha', 
        price: '$200.000 COP/noche', 
        promo: 'Tour Isla La Corota', 
        description: 'Cabaña lacustre en la orilla de La Cocha con vista a montañas neblinosas.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/156329399.jpg?k=53e287781f62bdd8d622e7919aec8152c7e7b42f4a364d835fe0a624bd306052&o=', 
        amenities: ['Vista laguna', 'Restaurante', 'Kayak', 'Tours', 'Chimenea'], 
        rating: 4.8 
      },
      { name: 'Hostal Barniz de Pasto',
        category: 'Hostal', 
        location: 'Pasto', 
        price: '$100.000 COP/noche', 
        promo: 'Taller artesanal incluido', 
        description: 'Hostal artesanal decorado con técnicas del barniz de Pasto, arte prehispánico nariñense.', 
        image: 'https://situr.narino.gov.co/storage/Clientes/situr_narino/principal/imagenes/contenidos/3105-17_Casa_Obando_Barniz_de_Pasto.jpg', 
        amenities: ['WiFi', 'Calefacción', 'Patio', 'Taller artesanal', 'Tours Carnaval'], 
        rating: 4.4 
      },
      { name: 'Hotel Ipiales Santuario', 
        category: '3 estrellas', 
        location: 'Ipiales', 
        price: '$160.000 COP/noche', 
        promo: 'Tour Las Lajas incluso', 
        description: 'Hotel cómodo en Ipiales con traslado diario al Santuario de Las Lajas y cañón del Guáitara.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYItHl2cx8BTUqEViBhwoSyQx2PukbUQodzg&s', 
        amenities: ['WiFi', 'Restaurante', 'Calefacción', 'Tours Las Lajas', 'Parqueadero'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Santuario de Las Lajas', 
        description: 'Basílica neogótica construida sobre un puente en el cañón, una de las iglesias más hermosas del mundo.', 
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.jpg/1280px-Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.jpg', 
        hours: 'Todos los días 6am-6pm', 
        price: 'Donación voluntaria', 
        duration: '2-3 horas' 
      },
      { name: 'Laguna de La Cocha', 
        description: 'Laguna de alta montaña con isla santuario de flora y fauna.', 
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Laguna_de_la_cocha.jpg/330px-Laguna_de_la_cocha.jpg', 
        hours: 'Todos los días', 
        price: '$25.000 COP lancha + $10.000 isla', 
        duration: 'Medio día' 
      },
      { name: 'Volcán Galeras', 
        description: 'Volcán activo de 4,276 msnm, ascenso con permiso especial.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRbDD_edVGpYGPGGwoyJ26l8MfWuMkpKc82Q&s', 
        hours: 'Tours especializados', 
        price: 'Tour desde $400.000 COP', 
        duration: '1 día' 
      }
    ]
  },

  'Atlántico': {
    name: 'Atlántico',
    region: 'Atlántico',
    description: 'Barranquilla, Carnaval y cultura caribeña en su máxima expresión.',
    price: 'Desde $380.000 COP',
    image: 'https://www.triviantes.com/wp-content/uploads/2023/03/departamento-atlantico-1.jpg',
    gallery: [
      'https://imagescdn.citix.com.co/citix/production/media/media/85c4e0ff257396e981254bce604846ea.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx6kZ6j4eiQgZULFIvjub9WvrFr8to8btjCw&s',
      'https://colombia.co/sites/default/files/2024-12/banner-atlantico.jpg'
    ],
    highlights: ['Barranquilla', 'Carnaval', 'Puerto Colombia', 'Bocas de Ceniza'],
    detailedInfo: {
      history: 'Atlántico es el departamento de Barranquilla, la ciudad que nunca duerme y donde el Carnaval es declarado Patrimonio Cultural Inmaterial de la Humanidad. Barranquilla, Puerta de Oro de Colombia, es el puerto fluvial más importante del país, donde el río Magdalena desemboca en el mar Caribe en Bocas de Ceniza. El Carnaval de Barranquilla, celebrado cuatro días antes del Miércoles de Ceniza, transforma la ciudad en un derroche de color, música, disfraces y alegría desbordante. La Batalla de Flores, el desfile del Rey Momo, las danzas tradicionales como el Congo, el Garabato y la Cumbia, son expresiones de una cultura mestiza única. Barranquilla es también la ciudad de Shakira, de Gabriel García Márquez, del fútbol con el equipo Junior. El Museo del Caribe cuenta la historia de la región. Puerto Colombia guarda vestigios del antiguo muelle, alguna vez el más largo del mundo. La gastronomía atlántica celebra el Caribe: arroz de lisa, bocachico frito, butifarra, arepa de huevo. El río Magdalena es protagonista, siendo ruta histórica de vapores que conectaban el interior con el mar.',
      climate: 'Tropical cálido y seco, 27-32°C todo el año, baja precipitación',
      bestTime: 'Febrero-marzo (Carnaval); diciembre-abril (temporada seca)',
      population: '2.5 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Carnaval de Barranquilla',
        duration: '4 días / 3 noches',
        price: '$850.000 COP',
        description: 'Vive la fiesta más grande del Caribe colombiano con palcos VIP y guías especializados.',
        image: 'https://viajala.com.co/news/wp-content/uploads/2026/02/Carnaval-de-Barranquilla-2026-fechas-y-consejos.jpg',
        includes: ['Hotel', 'Palcos desfiles', 'Guía cultural', 'Fiestas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Batalla de Flores',
            activities: ['Palco Vía 40', 'Batalla de Flores', 'Comparsas y disfraces', 'Fiesta callejera', 'Cena caribeña']
          },
          {
            day: 2,
            title: 'Gran Parada',
            activities: ['Gran Parada de Tradición', 'Danzas folclóricas', 'Rey Momo', 'Rumba nocturna']
          },
          {
            day: 3,
            title: 'Festival de Orquestas',
            activities: ['Festival de Orquestas', 'Cumbia en vivo', 'Fiesta hasta el amanecer']
          },
          {
            day: 4,
            title: 'Muerte de Joselito',
            activities: ['Entierro de Joselito', 'Última rumba', 'Regreso']
          }
        ]
      },
      {
        name: 'Barranquilla Cultural',
        duration: '2 días / 1 noche',
        price: '$350.000 COP',
        description: 'Explora museos, barrios históricos y cultura barranquillera.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Antigua_Aduana_de_Barranquilla.jpg',
        includes: ['Hotel', 'Desayunos', 'Entradas museos', 'Guía', 'Transporte'],
        itinerary: [
          { day: 1, title: 'Museos y Centro', 
            activities: ['Museo del Caribe', 'Casa del Carnaval', 'Centro histórico', 'La Cueva bar', 'Cena en El Boliche'] 
          },
          { day: 2, title: 'Bocas de Ceniza', 
            activities: ['Bocas de Ceniza', 'Río Magdalena', 'Puerto Colombia', 'Muelle antiguo', 'Almuerzo mariscos'] 
          }
        ]
      },
      {
        name: 'Rumba Barranquillera',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Noche de rumba en los mejores lugares de Barranquilla.',
        image: 'https://imagenes2.eltiempo.com/files/image_1200_675/files/fp/uploads/2026/01/30/697cfa9a3b0af.r_d.1197-748.jpeg',
        includes: ['Transporte', 'Cover clubes', 'Guía nocturno', '1 trago por sitio'],
        itinerary: [
          { day: 1, title: 'Rumba Caribeña', 
            activities: ['Cena zona rosa', 'Bar con música en vivo', 'Discoteca Frogg Leggs', 'Henry\'s Café', 'Rumba hasta el amanecer'] 
          }
        ]
      },
      {
        name: 'Fútbol y Junior de Barranquilla',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Vive la pasión del fútbol en el Metropolitano con Junior.',
        image: 'https://imagenes2.eltiempo.com/files/image_1200_535/files/fp/uploads/2024/08/06/66b2b9d1e069b.r_d.1471-935-4000.jpeg',
        includes: ['Boleta partido', 'Transporte', 'Camiseta Junior', 'Guía'],
        itinerary: [
          { day: 1, title: 'Día de Fútbol', 
            activities: ['Tour Estadio Metropolitano', 'Museo Junior', 'Almuerzo', 'Partido de fútbol', 'Celebración post-partido'] 
          }
        ]
      },
      {
        name: 'Usiacurí y Pueblos Atlántico',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Visita pueblos artesanales cerca de Barranquilla.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQplOgIR5QDfJ6sGptrEmfTVXdKBNSQ3ojTNg&s',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Compras'],
        itinerary: [
          { day: 1, title: 'Pueblos Artesanales', 
            activities: ['Usiacurí artesanías', 'Taller de palma', 'Galapa', 'Iglesia colonial', 'Almuerzo típico', 'Tubará playa', 'Regreso'] 
          }
        ]
      },
      {
        name: 'Gastronomía Costeña',
        duration: '1 día',
        price: '$150.000 COP',
        description: 'Tour gastronómico por los mejores sabores de Barranquilla.',
        image: 'https://www.paulinacocina.net/wp-content/uploads/2025/09/comida-costena-colombiana-1758536303.jpg',
        includes: ['Guía gourmet', 'Degustaciones', 'Almuerzo', 'Transporte'],
        itinerary: [
          { day: 1, title: 'Sabores Caribeños', 
            activities: ['Desayuno: arepas de huevo', 'Mercado público', 'Degustación butifarra', 'Almuerzo: arroz de lisa', 'Cocadas artesanales', 'Cena en restaurante típico'] 
          }
        ]
      }
    ],
    restaurants: [
      { name: 'La Cueva', 
        type: 'Bar cultural', 
        priceRange: 'Desde $40.000 hasta $100.000 COP', 
        description: 'Icónico bar donde se reunía el Grupo de Barranquilla con Gabo.', 
        image: 'https://www.elheraldo.co/resizer/v2/IGVECL73BFHIHBQ6IB6AWGBQPE.jpg?auth=2da151e496e711fd38bcce9987364fe32810bf98757652a38db4672f345f7d98&smart=true&quality=70&width=1200&height=675', 
        specialties: ['Bocachico frito', 'Butifarra', 'Cerveza fría'], 
        rating: 4.6 
      }
    ],
    gastronomy: {
      description: 'La gastronomía del Atlántico es pura alegría costeña, fusión de tradiciones indígenas, africanas y españolas. Barranquilla, Puerta de Oro de Colombia, ofrece pescados del río Magdalena, frituras caribeñas y sabores que reflejan el espíritu festivo de esta tierra del Carnaval.',
      typicalDishes: [
        { name: 'Arroz de Lisa', 
          description: 'Plato emblemático del Atlántico: arroz cremoso cocinado con pescado lisa (del río Magdalena), leche de coco, cebolla, ajo, pimentón y especias costeñas. Textura melosa y sabor intenso a mar-río. Se sirve con patacones, ensalada y suero costeño. Tradición de Semana Santa.', 
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTSJHmqDFbkbu1_KMf2oVmrZWWEQtkEnqpzR1aOs7jQysYTHhrEJNm6FYgOHTsYqxKm3oW-EY7A_Qzj7MJgkUzzdvfjJcWQCHg0wNhwtfc6EJNuG-bmnMYDefJvY4hSLjnhb5Ef57rkTOMCp_bsnzL_EZGz_kGlrqrix6TinNZtEDtkHsuHiL00oYQxeE/s1600/arroz-de-lisa.jpg', 
          price: '$18.000 - $28.000 COP' 
        },
        { name: 'Arepa de Huevo', 
          description: 'Icónico desayuno costeño nacido en Luruaco, Atlántico. Arepa de maíz amarillo frita, a la cual se le introduce un huevo completo en el momento de la fritura initial. Crujiente por fuera, jugosa por dentro. Se come caliente con limón y sal. Tradición callejera de más de 100 años.', 
          image: 'https://recetas.encolombia.com/wp-content/uploads/2025/09/Arepa-de-huevo-colombiana-tradicional.jpg', 
          price: '$3.500 - $6.000 COP' 
        },
        { name: 'Butifarra Soledeña', 
          description: 'Embutido de cerdo especiado con comino, pimienta, ajo y limón, típico de Soledad. Se asa a la parrilla y se sirve con bollo de yuca o limón. Bocado tradicional de las noches costeñas. Patrimonio gastronómico del Atlántico.', 
          image: 'https://recetas.encolombia.com/wp-content/uploads/2025/11/Butifarras-Soledenas.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Bocachico Frito', 
          description: 'Pescado bocachico del río Magdalena, frito entero hasta quedar dorado y crujiente. Se sirve con arroz de coco, patacón, ensalada y suero costeño. Plato tradicional de pescadores del río. Sabor auténtico del Atlántico.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWrYcYMyOgqLK_SnpXxF0LbTPwIrGJGnknHQ&s', 
          price: '$20.000 - $32.000 COP' 
        },
        { name: 'Sancocho de Guandú con Carne Salá', 
          description: 'Sopa espesa con guandú (frijol verde pequeño), carne salada, yuca, ñame, plátano verde y especias. Plato campesino del Atlántico, energético y sabroso. Se sirve con arroz blanco y aguacate.', 
          image: 'https://i.ytimg.com/vi/82dgfK8q6VI/maxresdefault.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Cayeye Atlanticense', 
          description: 'Plátano verde cocido y machacado con queso costeño, hogao, mantequilla y a veces suero. Desayuno tradicional de pescadores y campesinos. Se acompaña con huevo frito, carne o pescado frito.', 
          image: 'https://i.ytimg.com/vi/4L2tHFlLNT0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAn8vdbKbdqaslw3xNhGJhKjl1_jQ', 
          price: '$10.000 - $18.000 COP' 
        },
        { name: 'Bollo de Yuca o Mazorca', 
          description: 'Masa de yuca o maíz envuelta en hojas y cocida al vapor. Acompañamiento fundamental de la costa Caribe. Se come con queso, butifarra, suero o solo. Tradición indígena que perdura.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/prisaradioco/PTSZ2R4HOJINDMYYLOY4T655WQ.jpg', 
          price: '$2.000 - $5.000 COP' 
        },
        { name: 'Posta Cartagenera Negra', 
          description: 'Herencia de Cartagena adoptada en Barranquilla: carne de res en salsa oscura de panela quemada, vino, cebolla y especias. Dulce-salada. Se sirve con arroz blanco, plátano maduro y ensalada.', 
          image: 'https://i.blogs.es/7c4a9b/posta-cartagenera/450_1000.jpg', 
          price: '$22.000 - $35.000 COP' 
        }
      ],
      drinks: [
        { name: 'Costeñita', 
          description: 'Cerveza rubia artesanal emblema de Barranquilla. Ligera, refrescante y con el sabor caribeño perfecto para combatir el calor. Imprescindible en los estadios, playas y parrandas del Atlántico. Baja en amargor, alta en tradición costeña.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5nYNgyYRlZHMTd_Vdo1E9Giza5gv8DkyaDA&s', 
          price: '$4.000 - $7.000 COP' 
        },
        { name: 'Limonada de Coco Cremosa', 
          description: 'Bebida estrella de las costas del Atlántico: limón fresco, leche de coco, leche condensada y hielo triturado, todo licuado hasta obtener una crema helada irresistible. Dulce, ácida y tropical. Se sirve en vasos grandes con pitillo grueso. Alivio total al calor caribeño.', 
          image: 'https://www.cocinadelirante.com/sites/default/files/images/2023/06/como-hacer-limonada-de-coco-con-leche.jpeg', 
          price: '$8.000 - $14.000 COP' 
        },
        { name: 'Ron Tres Esquinas', 
          description: 'Ron artesanal producido en el Atlántico con caña de azúcar de la región. Añejado en barricas de roble, con notas de vainilla, caramelo y frutas tropicales. Se sirve solo, con hielo o en cócteles caribeños. Orgullo de la industria licorera del departamento.', 
          image: 'https://images.rappi.com/products/430806553849_anyflrdzuowh_631328082903_tmzswvtlwynw_1195508_1.png', 
          price: '$12.000 - $22.000 COP' 
        },
        { name: 'Peto', 
          description: 'Bebida ancestral de maíz blanco pelado, cocido lentamente con leche, canela, clavo y panela hasta lograr una consistencia espesa y cremosa. Reconfortante y nutritiva. Tradición campesina del interior del Atlántico. Se toma caliente en las mañanas frías o frío como refresco.', 
          image: 'https://es.rotasgastronomicas.com/imagens/gastronomia/co/large/gastro1-1098-6644-peto_costeno_.jpg', 
          price: '$5.000 - $9.000 COP' 
        },
        { name: 'Champola de Guanábana', 
          description: 'Refresco cremoso de pulpa de guanábana licuada con leche fría, azúcar y hielo. La guanábana costeña tiene un sabor único: entre ácido y dulce, con notas florales. Bebida favorita de los barranquilleros en el mediodía. Textura suave y sabor inconfundible del Caribe.', 
          image: 'https://www.recetasnestle.com.mx/sites/default/files/srh_recipes/12fb942794467850b33bb1c629edd3a4.jpg', 
          price: '$6.000 - $11.000 COP' 
        },
        { name: 'Jugo de Corozo', 
          description: 'Bebida típica hecha con el fruto del corozo (palma silvestre caribeña), de color rojizo intenso y sabor ácido-dulce único. Se mezcla con agua, azúcar y una pizca de sal. Refrescante y antioxidante. Solo se consigue en la Costa Caribe colombiana, donde el corozo crece silvestre.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/12/Jugo-de-corozo-receta-colombiana.jpg', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Agua de Panela con Limón', 
          description: 'Bebida sencilla y perfecta: panela de caña disuelta en agua caliente o fría, con abundante jugo de limón Tahití. Tradición de la costa Caribe para hidratarse, aliviar gripes y acompañar comidas. Dulce, ácida y refrescante. Se sirve en los mercados populares y hogares costeños a toda hora.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLm6jf5TikB8c5KKWDWpM1JsZkEhShY28nPQ&s', 
          price: '$2.000 - $4.000 COP' }
      ],
      desserts: [
        { name: 'Cocadas Blancas y Negras', 
          description: 'Dulce tradicional de coco rallado con azúcar o panela. Las blancas, suaves y cremosas, se hacen con leche y coco fresco. Las negras, más densas y acarameladas, llevan panela oscura. Vendidas por dulceras en playas y mercados. Patrimonio dulce del Caribe colombiano desde la época colonial.', 
          image: 'https://i0.wp.com/unacocinafeliz.com/wp-content/uploads/2022/07/11.png?fit=855%2C589&ssl=1', 
          price: '$2.000 - $5.000 COP' 
        },
        { name: 'Enyucado de Yuca con Coco', 
          description: 'Torta densa y húmeda elaborada con yuca rallada, coco rallado, queso, azúcar, anís y mantequilla, horneada hasta dorar. Textura firme por fuera y suave por dentro. Postre campesino del Atlántico, servido en fiestas y mercados tradicionales. Sabor único que combina lo salado del queso con lo dulce del coco.', 
          image: 'https://familiakitchen.com/wp-content/uploads/2021/09/Enyucados-e1631302187955.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Dulce de Tamarindo', 
          description: 'Caramelos o pasta dulce-ácida elaborada con pulpa de tamarindo, azúcar y sal. El tamarindo costeño es especialmente aromático. Se moldea en bolitas o cuadrados. Golosina favorita de niños y adultos en el Atlántico. Combina perfectamente el dulce intenso con la acidez característica del fruto tropical.', 
          image: 'https://i.blogs.es/fd7a99/dap-1---2023-04-13t122158.946/450_1000.jpg', 
          price: '$1.000 - $3.000 COP' 
        },
        { name: 'Caballitos de Coco y Papaya', 
          description: 'Dulce festivo en forma de caballito: pasta de coco rallado y papaya cocida con azúcar, coloreada de naranja y blanco, moldeada artesanalmente. Tradición de las fiestas del Carnaval y ferias del Atlántico. Cada pieza es una pequeña obra de arte comestible hecha a mano por dulceras de generación en generación.', 
          image: 'https://i.ytimg.com/vi/TGsXjIaZacA/maxresdefault.jpg', 
          price: '$2.000 - $4.000 COP' 
        },
        { name: 'Alegrías de Ajonjolí', 
          description: 'Barras crocantes de semillas de ajonjolí tostadas unidas con miel de panela o melao. Doradas, crujientes y dulces. Nombre que lo dice todo: comer una alegría es sinónimo de fiesta. Tradición árabe-española adaptada al Caribe. Se venden en mercados, playas y como merienda escolar en todo el Atlántico.', 
          image: 'https://i.ytimg.com/vi/QPGUIvHvTVM/maxresdefault.jpg', 
          price: '$2.000 - $4.000 COP' 
        },
        { name: 'Torta de Plátano Maduro', 
          description: 'Postre húmedo y denso hecho con plátano maduro aplastado, huevos, harina, azúcar, queso rallado y canela, horneado a fuego lento. Dulce natural del plátano intensificado con especias. Herencia de las cocinas campesinas del Atlántico. Se sirve tibio con un poco de crema o helado de vainilla.', 
          image: 'https://www.elespectador.com/resizer/3hb_7SrlVkjB45hjHzJZ_bn4GW4=/arc-anglerfish-arc2-prod-elespectador/public/PKEKNVTH2BAQFK662SSEM22DQM.jpg', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Dulce de Icaco', 
          description: 'Conserva preparada con el fruto del icaco (ciruela de playa), cocinado lentamente con azúcar, canela y clavo hasta obtener una mermelada de color rosado oscuro. El icaco crece silvestre en las playas del Atlántico. Sabor suave, ligeramente astringente y muy aromático. Tradición costera de aprovechamiento de frutos silvestres.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2020/11/Dulce-de-Icaco-o-Hicaco-Receta-Colombiana.jpg', 
          price: '$4.000 - $8.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel El Prado', 
        category: '4 estrellas', 
        location: 'Barranquilla', 
        price: '$280.000 COP/noche', 
        promo: 'Desayuno caribeño incluido', 
        description: 'Hotel histórico en el corazón de Barranquilla.', 
        image: 'https://images.trvl-media.com/lodging/1000000/20000/18600/18560/879eee8f.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 
        amenities: ['Piscina', 'Restaurante', 'WiFi', 'Bar', 'Parking'], 
        rating: 4.5 
      },
      { name: 'Hotel Dann Carlton Barranquilla', 
        category: '5 estrellas', 
        location: 'Barranquilla', 
        price: '$420.000 COP/noche', 
        promo: '20% descuento + spa', 
        description: 'El hotel más lujoso de Barranquilla con instalaciones de primer nivel.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/640510814.jpg?k=e061f9fd0689ca1bc5a601bf495e105b1b147aefaa651a6363f84075cfe3ae08&o=', 
        amenities: ['Piscina', 'Spa', 'Gimnasio', 'Restaurante', 'Bar', 'Room service'], 
        rating: 4.7 
      },
      { name: 'Hotel NH Barranquilla', 
        category: '4 estrellas', 
        location: 'Barranquilla', 
        price: '$260.000 COP/noche', 
        promo: 'Upgrade disponible', 
        description: 'Hotel de cadena internacional en zona empresarial de Barranquilla.', 
        image: 'https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_267,q_40,w_400/partner-images/df/94/f53464720bb0af13320c44a0bb722951666f8f8f58b26f3104a6f3c9c2a0.jpeg', 
        amenities: ['WiFi', 'Piscina', 'Restaurante', 'Gimnasio', 'Business center'], 
        rating: 4.5 
      },
      { name: 'Hotel Barranquilla Plaza', 
        category: '4 estrellas', 
        location: 'Barranquilla', 
        price: '$240.000 COP/noche', 
        promo: 'Carnaval package disponible', 
        description: 'Hotel con amplia tradición barranquillera, estratégico durante el Carnaval.', 
        image: 'https://x.cdrst.com/foto/hotel-sf/11fea2bd/granderesp/foto-hotel-11fe9813.jpg', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Bar', 'Palco Carnaval'], 
        rating: 4.4 
      },
      { name: 'Hostal Garabato Barranquilla', 
        category: 'Hostal', 
        location: 'Barranquilla', 
        price: '$110.000 COP/noche', 
        promo: 'Disfraz Carnaval gratis', 
        description: 'Hostal bohemio con espíritu carnavalero en el barrio El Prado.', 
        image: 'https://a0.muscache.com/im/pictures/miso/Hosting-1336400242962664098/original/f362822d-4673-42cb-a8c6-bfdb97bcea13.jpeg', 
        amenities: ['WiFi', 'Piscina', 'Bar', 'Disfraz incluido', 'Tours Bocas Ceniza'], 
        rating: 4.3 
      },
      { name: 'Apart-hotel Miramar Barranquilla', 
        category: 'Apart-hotel', 
        location: 'Barranquilla', 
        price: '$200.000 COP/noche', 
        promo: 'Cocina equipada + parking', 
        description: 'Apart-hotel ideal para estadías largas con cocina propia y ambiente residencial.', 
        image: 'https://images.trvl-media.com/lodging/7000000/6140000/6130100/6130087/10d73333.jpg?impolicy=fcrop&w=357&h=201&p=1&q=medium', 
        amenities: ['Cocina propia', 'WiFi', 'Sala', 'Parqueadero', 'Lavandería'], 
        rating: 4.2 

      },
    ],
    touristSites: [
      {
        name: 'Bocas de Ceniza',
        description: 'Lugar mágico donde el río Magdalena desemboca en el mar Caribe. Punto geográfico único donde el agua dulce del río se encuentra con el mar, creando un espectáculo natural con olas, corrientes y cambios de color. Tours en lanchas por el río y acceso a playas vírgenes.',
        image: 'https://wyndhamgardenbarranquilla.com/wp-content/uploads/2018/05/Que-hacer-en-Barranquilla-02.jpg',
        hours: 'Tours diarios 8am-5pm',
        price: 'Tour $50.000 - $80.000 COP',
        duration: 'Medio día (4-5 horas)',
        highlights: ['Encuentro río-mar', 'Paseo en lancha', 'Playas vírgenes', 'Avistamiento de aves'],
        tips: ['Lleva bloqueador solar', 'Mejor en la mañana', 'Contrata tour con guía local certificado']
      },
      {
        name: 'Museo del Caribe',
        description: 'Museo interactivo de primer nivel que cuenta la historia, cultura, biodiversidad y tradiciones del Caribe colombiano. Exposiciones multimedia sobre el Carnaval, Gabriel García Márquez, la música vallenata y cumbia. Experiencia inmersiva con tecnología de punta.',
        image: 'https://letraurbana.com/wp-content/uploads/2013/11/MUSEO-DEL-CARIBE-FACHADA-2010-175.jpg',
        hours: 'Mar-Dom 9am-5pm, Lun cerrado',
        price: '$15.000 COP',
        duration: '2-3 horas',
        highlights: ['Sala Gabriel García Márquez', 'Carnaval interactivo', 'Biodiversidad caribeña', 'Música en vivo'],
        tips: ['Martes cerrado', 'Ideal para conocer cultura antes del Carnaval', 'Tours guiados gratuitos']
      },
      {
        name: 'Casa del Carnaval',
        description: 'Museo dedicado exclusivamente al Carnaval de Barranquilla, Patrimonio Inmaterial de la Humanidad. Exhibe trajes originales, máscaras, documentos históricos y videos de las festividades. Espacio para entender la tradición del Carnaval todo el año.',
        image: 'https://pbs.twimg.com/media/EkeRW7wX0AEhYXE.jpg',
        hours: 'Mar-Sáb 9am-5pm, Dom 10am-3pm',
        price: '$12.000 COP',
        duration: '1.5-2 horas',
        highlights: ['Trajes históricos', 'Máscaras tradicionales', 'Videos del Carnaval', 'Taller de disfraces'],
        tips: ['Visita antes del Carnaval para prepararte', 'Fotos con disfraces permitidas', 'Taller de máscaras los sábados']
      },
      {
        name: 'Estadio Metropolitano Roberto Meléndez',
        description: 'Icónico estadio de fútbol, sede del Junior de Barranquilla. Capacidad de 46,000 espectadores. Conocido como "El Metro". Tour incluye vestuarios, túnel de jugadores, palcos y museo del Junior. Ambiente espectacular durante partidos.',
        image: 'https://www.futbolred.com/files/article_main/files/crop/uploads/2019/04/08/5cabb6796d7d6.r_1589230801490.0-164-4000-2162.jpeg',
        hours: 'Tours: Mar-Dom 10am-4pm',
        price: 'Tour $20.000 COP, Partido desde $35.000 COP',
        duration: 'Tour 1 hora, Partido 2-3 horas',
        highlights: ['Museo Junior', 'Túnel de jugadores', 'Vista cancha', 'Tienda oficial'],
        tips: ['Compra boletos con anticipación', 'Lleva camiseta tiburona', 'Ambiente familiar en partidos']
      },
      {
        name: 'Catedral Metropolitana María Reina',
        description: 'Moderna catedral de arquitectura contemporánea única en Colombia. Diseño innovador con formas geométricas, vitrales coloridos y capacidad para 5,000 personas. Símbolo arquitectónico de Barranquilla. Vista espectacular de noche con iluminación.',
        image: 'https://caribiatours.co/wp-content/uploads/2022/04/Colombia-Barranquilla-Catedral-Metropolitana-Mari%CC%81a-Reina-09-46.jpeg',
        hours: 'Lun-Dom 6am-7pm, Misas consultar',
        price: 'Gratis',
        duration: '30-45 minutos',
        highlights: ['Arquitectura moderna', 'Vitrales coloridos', 'Organo monumental', 'Torre mirador'],
        tips: ['Respeta horarios de misa', 'Mejor luz para fotos al atardecer', 'Silencio dentro del templo']
      },
      {
        name: 'Puerto Colombia y el Muelle Viejo',
        description: 'Pueblo costero con historia portuaria. El antiguo muelle fue el más largo del mundo (1,200 metros). Hoy en ruinas, es un sitio histórico y fotogénico. Playas tranquilas, gastronomía de mariscos y atardeceres espectaculares sobre el Caribe.',
        image: 'https://imagenes2.eltiempo.com/files/og_thumbnail/uploads/2021/12/01/61a7fa4749d5c.jpeg',
        hours: 'Acceso libre 24/7',
        price: 'Gratis',
        duration: '2-4 horas',
        highlights: ['Ruinas del muelle histórico', 'Playas Caribe', 'Restaurantes mariscos', 'Atardeceres'],
        tips: ['Mejor al atardecer', 'Cuidado con corrientes al nadar', 'Prueba la mojarra frita']
      },
      {
        name: 'La Cueva Bar Cultural',
        description: 'Icónico bar donde se reunía el Grupo de Barranquilla con Gabriel García Márquez, Álvaro Cepeda Samudio y otros intelectuales. Espacio bohemio con fotos históricas, libros, música en vivo y ambiente literario. Patrimonio cultural de la ciudad.',
        image: 'https://miredvista.co/wp-content/uploads/2024/08/La-CUEVA.jpg',
        hours: 'Mar-Sáb 6pm-2am',
        price: 'Gratis entrada, consumo promedio $30.000 COP',
        duration: '2-3 horas',
        highlights: ['Historia del Grupo de Barranquilla', 'Fotos de Gabo', 'Música en vivo', 'Ambiente bohemio'],
        tips: ['Visita jueves o viernes con música', 'Lee "Crónica de una muerte anunciada" antes', 'Pide la cerveza favorita de Gabo']
      },
      {
        name: 'Parque Cultural del Caribe',
        description: 'Complejo cultural con el Museo del Caribe, biblioteca Julio Hoenigsberg, teatro, salas de exposición y jardines. Centro neurálgico de la cultura barranquillera. Eventos gratuitos, conciertos y actividades educativas constantes.',
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/01/41/b9/18/parque-cultural-del-caribe.jpg',
        hours: 'Mar-Dom 8am-6pm',
        price: 'Gratis (museo aparte)',
        duration: '2-4 horas',
        highlights: ['Biblioteca moderna', 'Exposiciones rotativas', 'Conciertos gratuitos', 'Jardines'],
        tips: ['Consulta agenda cultural', 'WiFi gratuito', 'Aire acondicionado ideal para descansar']
      },
      {
        name: 'Playas de Salgar',
        description: 'Hermosas playas a 20 minutos de Barranquilla. Arena blanca, aguas tranquilas del Caribe y ambiente familiar. Ideal para día de sol y mar. Restaurantes de pescado fresco, deportes acuáticos y ambiente relajado sin el bullicio de la ciudad.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuQ9dNbOV04woyYvGlf-0AxLlionRnwqPw9A&s',
        hours: 'Acceso libre, servicios 8am-6pm',
        price: 'Gratis, alquiler sombrilla $20.000 COP',
        duration: 'Medio día o día completo',
        highlights: ['Playas tranquilas', 'Restaurantes frente al mar', 'Deportes acuáticos', 'Atardeceres'],
        tips: ['Lleva bloqueador y sombrilla', 'Mejor en semana (menos gente)', 'Prueba el ceviche local']
      },
      {
        name: 'Vía 40 y Gran Malecón',
        description: 'Modernos paseos peatonales junto al río Magdalena. Espacios públicos revitalizados con ciclovías, restaurantes, bares, monumentos y zonas verdes. Centro de la vida social y nocturna de Barranquilla. La Vía 40 es el epicentro del Carnaval.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/e3/fd/a5/sector-recreodeportivo.jpg?w=1200&h=1200&s=1',
        hours: 'Acceso libre 24/7, locales hasta 2am',
        price: 'Gratis (consumo en locales)',
        duration: '2-3 horas',
        highlights: ['Desfiles del Carnaval', 'Restaurantes y bares', 'Malecón del río', 'Vida nocturna'],
        tips: ['Visita de noche para ambiente completo', 'Reserva en restaurantes fines de semana', 'Durante Carnaval llega temprano']
      }
    ]
  },

  'Santander': {
    name: 'Santander',
    region: 'Santander',
    description: 'San Gil, capital de aventura, y Barichara, pueblo patrimonio más lindo de Colombia.',
    price: 'Desde $350.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.VXIWcVTvG6i7KTrxcUMhlgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://multihomes.co/wp-content/uploads/2021/10/Santander-Chicamocha.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFBrSMNzkTmXkuPkW5FbJQqYkXvj-a6mIEfQ&s',
      'https://www.santanderalextremo.com/wp-content/uploads/2021/06/Barichara.jpg'
    ],
    highlights: ['San Gil', 'Barichara', 'Cañón del Chicamocha', 'Parapente'],
    detailedInfo: {
      history: 'Santander es el departamento de la aventura extrema y la arquitectura colonial perfecta. San Gil, la capital de los deportes extremos de Colombia, ofrece rafting en el río Suárez y Fonce, rapel en cascadas de 70 metros, parapente sobre cañones, espeleología en cuevas milenarias, y kayaking en aguas rápidas clase III-IV. El Cañón del Chicamocha, el segundo más profundo de América después del Colorado, impresiona con sus 2,000 metros de profundidad y el teleférico Chicamocha que lo cruza. Barichara, declarado Monumento Nacional, es considerado el pueblo más lindo de Colombia: calles empedradas perfectamente conservadas, casas coloniales de tapia pisada, talleres de artesanos, y el Camino Real a Guane que permite caminar por senderos precolombinos. Bucaramanga, la capital, es ciudad moderna de parques. Socorro y Girón conservan arquitectura de la independencia. Las hormigas culonas son el snack más peculiar de Colombia. Santander combina adrenalina pura con paz colonial, naturaleza extrema con tradición artesanal.',
      climate: 'Variado: cálido en cañones (28-35°C), templado en Bucaramanga (22-28°C), fresco en páramos',
      bestTime: 'Diciembre-marzo y junio-agosto (temporada seca para deportes extremos)',
      population: '2.2 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Aventura Extrema en San Gil',
        duration: '3 días / 2 noches',
        price: '$580.000 COP',
        description: 'Rafting, parapente, rappel y espeleología en la capital de aventura.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOG7K6hxAx2RKBALEoqSlalwu_7XNV106ZzA&s',
        includes: ['Hotel', 'Todas las actividades', 'Equipo', 'Guías certificados', 'Seguro'],
        itinerary: [
          {
            day: 1,
            title: 'Rafting y Rappel',
            activities: ['Rafting río Suárez clase IV', 'Almuerzo', 'Rappel cascada Juan Curí 70m', 'Cena']
          },
          {
            day: 2,
            title: 'Parapente y Cueva',
            activities: ['Parapente sobre Chicamocha', 'Almuerzo', 'Espeleología Cueva del Indio', 'Descanso']
          },
          {
            day: 3,
            title: 'Barichara',
            activities: ['Camino Real a Guane', 'Barichara pueblo', 'Taller artesanías', 'Regreso']
          }
        ]
      },
      { name: 'Barichara Colonial', 
        duration: '2 días / 1 noche', 
        price: '$380.000 COP', 
        description: 'Descubre el pueblo más bonito de Colombia con arquitectura y artesanías.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtrF9b9FQFMw23lXUNLW90nkH42YKrssp5Wg&s', 
        includes: ['Hotel colonial', 'Desayunos', 'Tours', 'Taller artesanías', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Barichara', 
          activities: ['Llegada a Barichara', 'Catedral', 'Calles empedradas', 'Mirador', 'Taller de talla en piedra', 'Cena'] 
        },
        { day: 2, title: 'Camino Real', 
          activities: ['Camino Real a Guane (6km)', 'Guane pueblo', 'Fósiles', 'Almuerzo', 'Regreso'] 
        }
      ]},
      { name: 'Chicamocha Extremo', 
        duration: '1 día', 
        price: '$280.000 COP', 
        description: 'Parque Nacional del Chicamocha con cable y deportes extremos.', 
        image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/09/95/99/7f.jpg', 
        includes: ['Transporte', 'Entrada parque', 'Cable aéreo', 'Actividades', 'Almuerzo'], 
        itinerary: [
        { day: 1, title: 'Chicamocha', 
          activities: ['Salida San Gil', 'Cable aéreo 6km', 'Mirador cañón', 'Columpio extremo', 'Parapente (opcional)', 'Almuerzo', 'Regreso'] 
        }
      ]},
      { name: 'Cañón del Chicamocha Completo', 
        duration: '2 días / 1 noche', 
        price: '$480.000 COP', 
        description: 'Explora a fondo el segundo cañón más profundo de América.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFDEZFV9DRMuE3pvTT-F2vh3mGhnZa1h43QA&s', 
        includes: ['Hotel', 'Alimentación', 'Entradas', 'Actividades', 'Guía'], 
        itinerary: [
        { day: 1, title: 'Parque', 
          activities: ['Parque Chicamocha', 'Cable aéreo', 'Monumento Santandereanos', 'Shows culturales', 'Hotel'] 
        },
        { day: 2, title: 'Pueblos', 
          activities: ['Aratoca', 'Los Santos', 'Miradores', 'Fotografía', 'Regreso'] 
        }
      ]},
      { name: 'Bucaramanga y Girón', 
        duration: '2 días / 1 noche', 
        price: '$320.000 COP', 
        description: 'Conoce Bucaramanga y el pueblo colonial de Girón.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0p13hqbh5vR2RaK0-yuYRiZfshXNK5VV7Rw&s', 
        includes: ['Hotel', 'Desayunos', 'Tours', 'Transporte'], 
        itinerary: [
        { day: 1, title: 'Bucaramanga', 
          activities: ['Parque Santander', 'Catedral', 'Parque García Rovira', 'Cabecera del Llano', 'Cena'] 
        },
        { day: 2, title: 'Girón Colonial', 
          activities: ['Girón pueblo', 'Arquitectura colonial', 'Iglesia', 'Artesanías', 'Almuerzo', 'Regreso'] 
        }
      ]},
      { name: 'Cascadas de Santander', 
        duration: '1 día', 
        price: '$220.000 COP', 
        description: 'Tour por las cascadas más impresionantes de Santander.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSip-okAbAQYmPsKbBnHCAzYsXK3ToXr_I9og&s', 
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'], 
        itinerary: [
        { day: 1, title: 'Cascadas', 
          activities: ['Cascada Juan Curí (200m)', 'Rappel opcional', 'Cascada La Laja', 'Baño natural', 'Almuerzo', 'Regreso San Gil'] 
        }
      ]}
    ],
    restaurants: [
      { name: 'Gringo Mike\'s', 
        type: 'Internacional', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Restaurante de viajeros en San Gil con burgers y cerveza.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/09/c3/cd/4b/gringo-mike-s.jpg', 
        specialties: ['Hamburguesas', 'Tacos', 'Cerveza artesanal'], 
        rating: 4.7 
      },
      { name: 'El Mana', 
        type: 'Comida Santandereana', 
        priceRange: 'Desde $30.000 hasta $80.000 COP', 
        description: 'Restaurante tradicional especializado en cabrito, mute y pepitoria.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/14/01/78/35/es-un-gusto-recibirlos.jpg', 
        specialties: ['Cabrito asado', 'Pepitoria', 'Mute santandereano'], 
        rating: 4.6 
      },
      { name: 'Color de Hormiga', 
        type: 'Comida Regional', 
        priceRange: 'Desde $30.000 hasta $100.000 COP', 
        description: 'Gastronomía santandereana gourmet en Barichara con vista panorámica.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs1iupUfOIJWjDDfvMXveYiOdFVdU8jfqLwg&s', 
        specialties: ['Hormigas culonas', 'Carne oreada', 'Vinos de altura'], 
        rating: 4.8 
      },
      { name: 'Restaurante Donde Betty', 
        type: 'Comida Típica', 
        priceRange: 'Desde $10.000 hasta $50.000 COP', 
        description: 'Comida casera santandereana en San Gil, económico y auténtico.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzlUT6--yenguesjdzqV1q26-8iPAyul8Ufw&s', 
        specialties: ['Mute', 'Arepa santandereana', 'Fritanga'], 
        rating: 4.5 
      },
      { name: 'Tres Casas', 
        type: 'Fusión', 
        priceRange: 'Desde $35.000 hasta $100.000 COP', 
        description: 'Cocina contemporánea con ingredientes locales en Barichara.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/16/dc/65/caption.jpg?w=900&h=500&s=1', 
        specialties: ['Conejo al vino', 'Trucha local', 'Postres artesanales'], 
        rating: 4.7 
      }
    ],
    gastronomy: {
      description: 'La gastronomía santandereana es audaz y única en Colombia. Famosa por sus hormigas culonas (platillo exótico y afrodisíaco), el cabrito asado de Gir ón, la pepitoria y el bocadillo veleño. Sabores de montaña que reflejan el carácter fuerte y emprendedor del pueblo santandereano.',
      typicalDishes: [
        { name: 'Cabrito Santandereano', 
          description: 'Cabrito joven asado lentamente al horno de barro con especias secretas santandereanas (comino, ajo, cerveza). Especialidad de Girón y Piedecuesta. Se sirve con pepitoria (vísceras guisadas), yuca, papa criolla, arepa santandereana y ají. Tradición de celebraciones dominicales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSosAnH-Q4NAAkLiwwacLEHiIBkAPK6ofel6Q&s', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Hormigas Culonas', 
          description: 'Hormigas Atta laevigata (reinas voladoras) tostadas con sal. Solo salen en marzo-abril durante temporada de lluvias. Manjar ancestral de San Gil y Barichara, considerado afrodisíaco. Textura crujiente, sabor a maní tostado. Alto contenido proteico. Tradición de más de 500 años.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1jMjGxZD8D-ydDQ65_5beIaWC0GgVh0S6cw&s', 
          price: '$20.000 - $40.000 COP (porción)' 
        },
        { name: 'Pepitoria', 
          description: 'Vísceras del cabrito (corazón, hígado, riñones, intestinos) picadas y guisadas con sangre, arroz, cebolla, especias y hierbas. Acompañamiento tradicional del cabrito asado. Sabor intenso y complejo. Plato de aprovechamiento santandereano.', 
          image: 'https://recetas123.net/wp-content/uploads/Pepitoria-santandereana.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Mute Santandereano', 
          description: 'Sopa contundente con diversas carnes (res, cerdo, gallina), garbanzos, frijoles, maíz, papa, yuca, plátano, col y especias. Se cocina durante horas. Tradición de domingos y días festivos. Perfecta para el clima frío de Bucaramanga.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9US1RzChrHz4RKksycohqkSS_j_XGg85W3g&s', 
          price: '$15.000 - $28.000 COP' 
        },
        { name: 'Carne Oreada', 
          description: 'Carne de res salada y secada al sol durante varios días, luego asada o frita. Técnica ancestral de conservación. Se sirve con yuca, plátano verde, arepa y hogao. Sabor intenso y salado.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/MS5HOADV5RESHCV6FFT4RV3JVQ.jpg', 
          price: '$20.000 - $32.000 COP' 
        },
        { name: 'Arepa Santandereana (Arepa de Maíz Pelao)', 
          description: 'Arepa delgada de maíz blanco pelado, asada en tiesto de barro. Se come con queso campesino, carne oreada o solo con mantequilla. Diferentes a las arepas paisas o costeñas.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/elespectador/FEPC4FMUVNELNDXUNZ4GIX56NU.jpg', 
          price: '$3.000 - $6.000 COP' 
        },
        { name: 'Conejo Guisado Santandereano', 
          description: 'Conejo en guiso de cebolla, tomate, ajo, cerveza y especias. Tradición de clima frío. Se sirve con papa criolla, yuca y ensalada.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCrV-cNhz5nhdRaiZhLlf-_CghI7LMGN0_7g&s', 
          price: '$22.000 - $35.000 COP' 
        },
        { name: 'Fritanga Santandereana', 
          description: 'Surtido de carnes y vísceras fritas: chicharrón, rellena, morcilla, bofe, corazón, papa criolla, plátano y yuca. Se sirve con ají santandereano picante y limón.', 
          image: 'https://www.mycolombianrecipes.com/wp-content/uploads/2013/11/Picada-o-Fritanga.jpg', 
          price: '$25.000 - $40.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Aguardiente Santandereano',
          description: 'Licor anisado tradicional de alta graduación alcohólica, elaborado con anís estrellado y caña de azúcar. Se bebe en shot o como ingrediente del canelazo. Tradición en celebraciones y reuniones sociales.',
          image: 'https://aguardientesuperior.com.co/wp-content/uploads/2025/07/Aguardiente_pina-scaled.webp',
          price: '$3.000 - $5.000 COP'
        },
        {
          name: 'Chicha de Maíz Fermentada',
          description: 'Bebida ancestral de maíz amarillo fermentado con panela y especias. Ligeramente alcohólica, sabor dulce y ácido. Tradición indígena que se mantiene viva en los pueblos de Santander.',
          image: 'https://d3f5rf6vpkkrog.cloudfront.net/images/valoraciones/0017/7816/chicha-de-jora-4.jpg?1483439938',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida refrescante de arroz cocido, molido y fermentado con panela, canela y clavos. Textura cremosa, sabor dulce. Se sirve fría y es popular en climas cálidos.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB3IjzaNHJ6ITvfuCSjpqUP8TcGjNcs59CPA&s',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo fresco de caña de azúcar extraído en trapiche. Bebida energizante natural, muy dulce y refrescante. Se toma fría con limón. Popular en San Gil y pueblos cálidos.',
          image: 'https://tecolotito.elsiglodedurango.com.mx/i/2022/08/1092514.jpeg',
          price: '$2.000 - $3.500 COP'
        },
        {
          name: 'Agua de Panela con Limón',
          description: 'Bebida caliente o fría de panela disuelta en agua con limón. Energizante natural, reconfortante en clima frío. Tradición campesina presente en todo el departamento.',
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/semana/KTNOBOTMVJCSTPURYDMTE6FLBE.jpg',
          price: '$1.500 - $3.000 COP'
        },
        {
          name: 'Sabajón Santandereano',
          description: 'Bebida cremosa de yemas de huevo batidas con aguardiente, leche, canela y azúcar. Similar al ponche de huevo. Se sirve fría o caliente, especial para celebraciones navideñas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmewLG1vsJieekz2ye6IOh_WUt-fOvhNtsLg&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Chocolate Santandereano con Queso',
          description: 'Chocolate caliente espeso preparado con cacao en barra, leche y panela. Se sirve con trozos de queso campesino que se derriten en la bebida. Tradición del desayuno boyacense-santandereano.',
          image: 'https://desayunaderochicamocha.com/wp-content/uploads/2021/04/restaurante_chicamocha_chocolate_queso-e1618629778473.jpg',
          price: '$3.500 - $6.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Obleas con Arequipe y Mora',
          description: 'Dos hostias delgadas y crujientes rellenas con arequipe (dulce de leche), mermelada de mora y espolvoreadas con queso rallado. Postre icónico de las plazas colombianas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1zrPh3Tw2JPDCkJ5KhnMdbpwoL8zrXfYgaA&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Bocadillo Veleño',
          description: 'Dulce de guayaba en bloque de Vélez, famoso en toda Colombia. Textura firme, sabor intenso a guayaba. Se come solo o con queso campesino. Tradición de más de 100 años.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSneNf3TX7Jf9lhf1HOlfmeyzUMFagJyI23lg&s',
          price: '$5.000 - $12.000 COP'
        },
        {
          name: 'Arequipe de Floridablanca',
          description: 'Dulce de leche cremoso elaborado tradicionalmente en Floridablanca. Se prepara con leche de vaca, azúcar y bicarbonato durante horas. Untable, perfecto para obleas, brevas o solo.',
          image: 'https://pbs.twimg.com/media/Cv8WbdhWgAAE-Jl.jpg',
          price: '$6.000 - $15.000 COP'
        },
        {
          name: 'Brevas con Arequipe',
          description: 'Higos verdes cocidos en almíbar de panela hasta quedar translúcidos y dulces, servidos con arequipe. Postre tradicional de celebraciones y domingos familiares.',
          image: 'https://i.ytimg.com/vi/9pPHjt8JDkU/maxresdefault.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Cuajada con Melao',
          description: 'Cuajada fresca (queso blando sin sal) bañada en melao de panela (miel de panela espesa). Contraste perfecto entre lo salado del queso y lo dulce del melao. Postre campesino tradicional.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ2RJX5-4J78_hD-g8hdaMpHWW7Gg1wd8TAQ&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Torta de Mojicón',
          description: 'Postre de capas de bizcocho esponjoso (mojicón) embebido en sirope, intercalado con arequipe, crema de leche y frutas. Similar al tiramisu santandereano.',
          image: 'https://www.mycolombianrecipes.com/wp-content/uploads/2012/11/Piece-of-Torta.jpg',
          price: '$12.000 - $20.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Chicamocha', 
        category: '3 estrellas', 
        location: 'San Gil', 
        price: '$180.000 COP/noche', 
        promo: 'Actividades con descuento', 
        description: 'Hotel para aventureros en San Gil.', 
        image: 'https://lirp.cdn-website.com/ae29ce2d/dms3rep/multi/opt/Hotel+Chicamocha+-+Terraza+Piscina+001-1920w.jpg', 
        amenities: ['Piscina', 'Tours aventura', 'WiFi', 'Restaurante'], 
        rating: 4.5 
      },
      { name: 'Hotel Dann Carlton Bucaramanga', 
        category: '5 estrellas', 
        location: 'Bucaramanga', 
        price: '$380.000 COP/noche', 
        promo: 'Desayuno + spa incluidos', 
        description: 'El hotel de mayor categoría en Bucaramanga, la ciudad bonita de Colombia.', 
        image: 'https://hotelesdann.com/dann-carlton-bucaramanga/wp-content/uploads/sites/4/2020/08/fachada-hotel-dann-carlton-bucaramanga-colombia_23611731008_o.jpg', 
        amenities: ['Spa', 'Piscina', 'Restaurante', 'Bar', 'Gimnasio', 'WiFi'], 
        rating: 4.7 
      },
      { name: 'Hotel Boutique Meson de Barichara', 
        category: 'Boutique', 
        location: 'Barichara', 
        price: '$290.000 COP/noche', 
        promo: 'Caminata Camino Real gratis', 
        description: 'Hotel en casa colonial de piedra en el pueblo más bonito de Colombia.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU3tZHuB9wuSQznrVcELxvowuQ3ymfxzeIzA&s', 
        amenities: ['Patio colonial', 'Desayuno', 'WiFi', 'Tours', 'Chimenea'], 
        rating: 4.8 
      },
      { name: 'Posada Campestre San Gil', 
        category: 'Lodge', 
        location: 'San Gil', 
        price: '$200.000 COP/noche', 
        promo: 'Rafting incluido', 
        description: 'Posada rodeada de naturaleza a las orillas del río Fonce, base para deportes extremos.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp1rVdGZIYEpSeDWpiLCL_pg_xsUnnnkkoGg&s', 
        amenities: ['Río', 'Piscina', 'Restaurante', 'Tours aventura', 'WiFi'], 
        rating: 4.5 
      },
      { name: 'Hotel Bucaramanga Centro', 
        category: '3 estrellas', 
        location: 'Bucaramanga', 
        price: '$150.000 COP/noche', 
        promo: 'Desayuno típico', 
        description: 'Hotel cómodo en el centro de Bucaramanga, bien ubicado para explorar la ciudad.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/401691905.jpg?k=616b683733ff9b9933b462e514d65f854a678fcbc73b0bfc624c48c340aaae0f&o=&hp=1', 
        amenities: ['WiFi', 'Desayuno', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Hostal El Caminante Santander', 
        category: 'Hostal', 
        location: 'San Gil', 
        price: '$90.000 COP/noche', 
        promo: 'Descuento en deportes extremos', 
        description: 'Hostal para aventureros con paquetes de rafting, rappel y parapente en San Gil.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/774363169.jpg?k=f232cf7b822e2a4cd5fb297470d1b920debfe6f7b1ad18cfd5b8b591ea5b0af1&o=&hp=1', 
        amenities: ['WiFi', 'Cocina', 'Tours extremos', 'Equipos', 'Parqueadero'], 
        rating: 4.4 
      },
    ],
    touristSites: [
      { name: 'Parque Nacional del Chicamocha', 
        description: 'Cañón de 2,000m de profundidad con teleférico y actividades extremas.', 
        image: 'https://parquesdesantander.com/wp-content/uploads/2022/02/img-parque-nacional-del-chicamocha-home-1024x683.jpg', 
        hours: 'Mié-Dom 10am-6pm', 
        price: '$30.000 COP + actividades', 
        duration: 'Día completo' 
      },
      { name: 'Barichara', 
        description: 'Pueblo patrimonio con arquitectura colonial perfecta en piedra.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLzDUha5IZ7sMaOJhjjUgBkeP88UMy5wnxjg&s', 
        hours: 'Acceso libre', 
        price: 'Gratis', 
        duration: 'Medio día' 
       }
    ]
  },

  'Boyacá': {
    name: 'Boyacá',
    region: 'Boyacá',
    description: 'Villa de Leyva, termales y ruta de la independencia.',
    price: 'Desde $320.000 COP',
    image: 'https://th.bing.com/th/id/R.47905d6f2f66f3c91c7bced3aecd9d4e?rik=kCCdywx8uswNzw&pid=ImgRaw&r=0',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fI2QMSy7dAXibfxR0dEAOSKrxYHSeFP3iw&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDC2BBb_XI7JHu5lMd5jcsHEBi6FINN7umVw&s',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Monumento_pantano_de_vargas%2C_completo._2006.JPG/250px-Monumento_pantano_de_vargas%2C_completo._2006.JPG'
    ],
    highlights: ['Villa de Leyva', 'Termales', 'Puente de Boyacá', 'Mongüí'],
    detailedInfo: {
      history: 'Boyacá es la cuna de la libertad colombiana, donde se libró la Batalla del Puente de Boyacá el 7 de agosto de 1819, sellando la independencia. Villa de Leyva, Monumento Nacional, es un viaje al pasado: su plaza mayor empedrada, la más grande de Colombia, está rodeada de casonas coloniales blancas con techos de teja y balcones de madera. Los alrededores ofrecen fósiles marinos de 120 millones de años, el Desierto de La Candelaria, viñedos de altura, el Santuario de Iguaque (laguna sagrada muisca). Mongüí, otro pueblo patrimonio, es tierra de balones de fútbol artesanales y el Puente de Calicanto colonial. Paipa ofrece termales medicinales desde tiempos precolombinos. Tunja, la capital, conserva iglesias coloniales barrocas. El Lago de Tota, el más grande de Colombia, ofrece truchas frescas y paisajes de páramo. Ráquira es pueblo de artesanos ceramistas donde cada casa es de colores. Boyacá es páramo, es historia de la independencia, es tradición colonial viva.',
      climate: 'Frío de montaña, 8-18°C en promedio, noches muy frías',
      bestTime: 'Todo el año; diciembre-febrero (seco); agosto (Festival de Cometas Villa de Leyva)',
      population: '1.3 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Villa de Leyva Colonial',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Explora el pueblo colonial más hermoso de Colombia.',
        image: 'https://colombia.travel/sites/default/files/plaza-mayor-de-villa-de-leyva.jpg',
        includes: ['Hotel colonial', 'Desayunos', 'Tours', 'Entradas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Villa Colonial',
            activities: ['Plaza Mayor', 'Casa Terracota', 'Museo Paleontológico', 'Viñedo Marqués de Villa', 'Cena romántica']
          },
          {
            day: 2,
            title: 'Alrededores',
            activities: ['Santuario de Iguaque', 'Pozos Azules', 'Ráquira artesanías', 'Regreso']
          }
        ]
      },
      {
        name: 'Termales de Paipa Relax',
        duration: '3 días / 2 noches',
        price: '$520.000 COP',
        description: 'Sumérgete en aguas termales medicinales y descubre el paisaje del Lago Sochagota.',
        image: 'https://www.parquetermalpaipa.com/wp-content/uploads/2022/06/slider1.jpg',
        includes: ['Hotel termal', 'Desayunos y cenas', 'Acceso ilimitado a termales', 'Masajes', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Paipa',
            activities: ['Llegada y check-in hotel termal', 'Primer baño termal', 'Cena regional', 'Descanso']
          },
          {
            day: 2,
            title: 'Día Termal Completo',
            activities: ['Baño termal matutino', 'Masaje terapéutico', 'Almuerzo en Paipa', 'Paseo Lago Sochagota', 'Termales nocturnos']
          },
          {
            day: 3,
            title: 'Pantano de Vargas',
            activities: ['Monumento Lanceros', 'Historia de la batalla', 'Último baño termal', 'Regreso']
          }
        ]
      },
      {
        name: 'Lago de Tota y Pesca',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Conoce el lago más grande de Colombia, sus truchas frescas y paisajes de páramo.',
        image: 'https://www.utadeo.edu.co/sites/tadeo/files/node/wysiwyg/foto_6_1.jpg',
        includes: ['Hotel frente al lago', 'Desayunos', 'Paseo en bote', 'Almuerzo de trucha', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada al Tota',
            activities: ['Recorrido panorámico lago', 'Paseo en bote', 'Playa Blanca', 'Almuerzo trucha fresca', 'Pesca deportiva']
          },
          {
            day: 2,
            title: 'Pueblos del Lago',
            activities: ['Aquitania mercado campesino', 'Tota pueblo', 'Mirador natural', 'Compra truchas', 'Regreso']
          }
        ]
      },
      {
        name: 'Mongüí y Puente de Calicanto',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Recorre el pueblo más bonito de Boyacá, famoso por sus balones artesanales.',
        image: 'https://pbs.twimg.com/media/EDoPoRSX4AAtbtS.jpg',
        includes: ['Transporte', 'Guía turístico', 'Almuerzo típico', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Mongüí Colonial',
            activities: ['Plaza de Mongüí', 'Basílica Nuestra Señora de Monguí', 'Taller de balones artesanales', 'Puente de Calicanto colonial', 'Almuerzo cocido boyacense', 'Páramo de Ocetá (opcional)', 'Regreso']
          }
        ]
      },
      {
        name: 'Tunja Histórica',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Descubre la capital boyacense y su riqueza colonial barroca.',
        image: 'https://colombia.co/sites/default/files/2025-01/tunja_boyaca.jpg',
        includes: ['Transporte', 'Guía', 'Entradas a museos', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Tunja Colonial',
            activities: ['Plaza de Bolívar', 'Casa del Fundador Suárez Rendón', 'Iglesia Santo Domingo (techos pintados)', 'Museo Gustavo Rojas Pinilla', 'Almuerzo cuchuco boyacense', 'Pozo de Hunzahúa', 'Regreso']
          }
        ]
      },
      {
        name: 'Ráquira Artesanal',
        duration: '1 día',
        price: '$170.000 COP',
        description: 'Visita el pueblo de los artesanos ceramistas y sus casas de colores vibrantes.',
        image: 'https://imagescdn.citix.com.co/citix/production/media/media/d2070ef0c64e37b8d7a9760fbfcbd8d8.jpg',
        includes: ['Transporte', 'Guía', 'Taller de cerámica', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Pueblo de Colores',
            activities: ['Recorrido casas coloridas', 'Talleres artesanales de cerámica', 'Demostración de alfarería', 'Plaza principal', 'Almuerzo en Ráquira', 'Convento La Candelaria', 'Compras artesanías', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Savia', 
        type: 'Cocina de autor', 
        priceRange: 'Desde $35.000 hasta $120.000 COP', 
        description: 'Restaurante gourmet en Villa de Leyva.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/31/71/70/photo0jpg.jpg?w=1200&h=1200&s=1', 
        specialties: ['Trucha', 'Cordero', 'Postres de autor'], 
        rating: 4.8 
       },
      { name: 'Casa Blanca Villa de Leyva', 
        type: 'Comida Boyacense', 
        priceRange: 'Desde $15.000 hasta $80.000 COP', 
        description: 'Restaurante tradicional con cocina boyacense auténtica.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/ca/09/3d/fachada-del-restaurante.jpg?w=1200&h=1200&s=1', 
        specialties: ['Cocido boyacense', 'Longaniza', 'Mazamorra'], 
        rating: 4.6 
      },
      { name: 'Restaurante Lago Sochagota', 
        type: 'Trucha y Típica', 
        priceRange: 'Desde $30.000 hasta $80.000 COP', 
        description: 'Especialidad en truchas frescas del Lago de Tota en Paipa.', 
        image: 'https://www.hotelescolsubsidio.com/uploads/cms/card-terraza-restaurante-destino-paipa-club-nautico.webp', 
        specialties: ['Trucha al ajillo', 'Trucha ahumada', 'Cocido'], 
        rating: 4.7 
      },
      { name: 'La Galleta de la Plaza', 
        type: 'Panadería Tradicional', 
        priceRange: 'Desde $10.000 hasta $50.000 COP', 
        description: 'Panadería artesanal boyacense con recetas de más de 50 años.', 
        image: 'https://lagalleta.com.co/wp-content/uploads/2024/11/elg7.jpg', 
        specialties: ['Almojábanas', 'Pan boyacense', 'Cuajada con melao'], 
        rating: 4.5 
      },
      { name: 'Mercado Campesino Tunja', 
        type: 'Mercado Popular', 
        priceRange: 'Desde $10.000 hasta $30.000 COP', 
        description: 'Auténtica comida casera boyacense en el mercado de Tunja.', 
        image: 'https://www.boyacaradio.com/imagenes/fotos_noticias/2000x2000-0-70-df9a157d62d38bb837cf8f565f792b36.jpg', 
        specialties: ['Cuchuco de trigo', 'Chocolate con queso', 'Caldo de costilla'], 
        rating: 4.4 
      }
    ],
    gastronomy: {
      description: 'La gastronomía boyacense es robusta cocina de clima frío, perfecta para las noches heladas de Villa de Leyva, Paipa y Tunja. Sopas espesas, truchas del Lago de Tota, longanizas artesanales y la tradición culinaria de los pueblos de montaña que conservan recetas coloniales y muiscas.',
      typicalDishes: [
        { name: 'Cocido Boyacense', 
          description: 'Sopa contundente con múltiples carnes (res, costilla, gallina, longaniza boyacense), papa criolla, cubios, ibias, mazorca, repollo, habas y especias. Se cocina durante horas en olla de barro. Se sirve primero el caldo y luego las carnes. Tradición de domingos familiares.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/06/Receta-de-cocido-boyasense.jpg', 
          price: '$18.000 - $28.000 COP' 
        },
        { name: 'Trucha del Lago de Tota', 
          description: 'Trucha arcoíris fresca del lago más grande de Colombia, ubicado a 3,015 msnm. Se prepara frita, al ajillo, apanada o ahumada. Se sirve con papa criolla, ensalada, arroz y limón. El agua fría del Tota produce truchas de carne firme y sabor delicado.', 
          image: 'https://media-cdn.tripadvisor.com/media/photo-s/17/f0/69/f6/caption.jpg', 
          price: '$22.000 - $35.000 COP' 
        },
        { name: 'Cuchuco de Trigo', 
          description: 'Sopa espesa de trigo con costilla de cerdo, papa, habas, arvejas, cebolla larga y especias. Herencia campesina boyacense perfecta para el frío. Textura cremosa por el trigo cocido. Tradición de las noches gélidas de Tunja.', 
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgKcFFpymzKBode2X5TussSHv5Mb9LnoF6Y1D5mzq4ocBUjGHtz-_ILSOaU8L_WYs6LXVeZxTaqFNnIS5q3JkH7p_M9cl7yQQEZ6kr0qGuEPHtGG6aIqhyphenhyphenxinO-S0vh0T_JNB7mX9o7dFO4HUx3jR6dyEAH9Z2XoSWNXeGAyiJr8XwvhZ7se4axNMFBePk/s1600/cuchuco-de-trigo-con-espinazo.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Longaniza de Sutamarchán', 
          description: 'Embutido artesanal de cerdo con especias boyacenses (ajo, comino, pimienta), típico del pueblo de Sutamarchán. Se asa a la brasa y se sirve con papa, arepas y ají. Tradición de más de 100 años.', 
          image: 'https://premier.com.co/wp-content/uploads/2024/04/longaniza-de-sutamarchan.webp', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Caldo de Papa con Costilla', 
          description: 'Sopa de papa criolla con costilla de cerdo, cebolla larga, cilantro y guascas. Menos compleja que el cocido pero igualmente reconfortante. Se sirve con aguacate y hogao.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHwU0swpXAbgs34xydDRCM9ewFlh3kkaGiSQ&s', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Mazamorra Chiquita', 
          description: 'Sopa de maíz trillado (partido) con leche, panela, canela y clavo. Postre-bebida tradicional de Boyacá. Se sirve caliente en las noches frías. Textura espesa y sabor dulce.', 
          image: 'https://misaboracolombia.com/cdn/shop/articles/Mazamorra-Chiquita_0_retocada_1200x1200.jpg?v=1602903412', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Carne Oreada Boyacense', 
          description: 'Carne de res salada y secada al aire frío de Boyacá, luego asada. Se sirve con papa criolla, plátano y hogao. Técnica de conservación de clima frío.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFJshG_ApHzMf_KJuHnpXMH4WwwD2RSH_S2g&s', 
          price: '$20.000 - $32.000 COP' 
        },
        { name: 'Arepas Boyacenses de Maíz', 
          description: 'Arepas de maíz amarillo o blanco, asadas en tiesto de barro. Se comen con queso campesino, cuajada o mantequilla. Acompañamiento fundamental de la cocina boyacense.', 
          image: 'https://www.recetasnestle.com.co/sites/default/files/srh_recipes/9d1b553061d022696e64e33db87cd840.jpg', 
          price: '$2.000 - $5.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Chicha de Maíz Boyacense',
          description: 'Bebida ancestral de maíz fermentado con panela, especias y hierbas aromáticas. Tradición muisca que se conserva en los pueblos boyacenses. Sabor dulce con toque ácido de la fermentación.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf_apdx36CUIQ9yqou85HJO9RgkZ3XQ-cHWA&s',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Canelazo Boyacense',
          description: 'Bebida caliente de aguardiente con panela derretida, canela, clavo y agua. Perfecta para las noches heladas de Villa de Leyva y Tunja. Se sirve humeante en vasitos de barro.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ-bqLYpv36bIbSSRnGXcFyzUwbp9wtBxbsg&s',
          price: '$4.000 - $7.000 COP'
        },
        {
          name: 'Chocolate Caliente con Queso',
          description: 'Chocolate espeso preparado con tableta de cacao, leche y panela. Se sirve con trozos de queso campesino que se derriten en el chocolate caliente. Ritual del desayuno boyacense.',
          image: 'https://recetacomidaecuatoriana.com/wp-content/uploads/2025/08/Receta_chocolate_caliente_con_queso.jpg',
          price: '$3.500 - $6.000 COP'
        },
        {
          name: 'Agua de Panela con Limón',
          description: 'Bebida energizante de panela disuelta en agua caliente con limón. Reconfortante para el clima frío de montaña. Se toma en el desayuno o durante el día.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRla8VEg04H3WLCk5_hmjitv2lmFP0iQSAskQ&s',
          price: '$1.500 - $3.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida refrescante de arroz fermentado con panela, canela y clavos. Textura cremosa, servida fría. Popular en días de mercado en los pueblos boyacenses.',
          image: 'https://www.tasteatlas.com/images/ingredients/7730ae2bda30465c9801c0b147615d4a.jpg',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Sabajón Boyacense',
          description: 'Crema de yemas de huevo, aguardiente, leche, azúcar y especias. Bebida festiva para celebraciones. Se sirve fría o tibia, con textura aterciopelada.',
          image: 'https://www.amasijos.com.co/wp-content/uploads/2022/12/03-full.jpg',
          price: '$4.000 - $8.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cuajada con Melao de Panela',
          description: 'Cuajada fresca (queso blando sin sal) bañada en melao espeso de panela. Contraste perfecto entre lo cremoso del queso y lo dulce de la miel de panela. Postre tradicional boyacense.',
          image: 'https://www.elespectador.com/resizer/v2/6T435W5VOVFLFGR3BWXQ4CZ6X4.jpg?auth=22dfc0c7ffd64bab077386dd4f46a8b99adfa6c5d24cdd3be3b6aecf533892eb&width=1200&height=491&smart=true&quality=70',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Arequipe Boyacense',
          description: 'Dulce de leche artesanal de Boyacá, cremoso y espeso. Se prepara con leche fresca de vaca, azúcar y bicarbonato. Untable para obleas, arepas o simplemente con cuchara.',
          image: 'https://www.shutterstock.com/image-photo/colombian-arequipe-caramel-spread-glass-600nw-2712140867.jpg',
          price: '$6.000 - $15.000 COP'
        },
        {
          name: 'Obleas con Arequipe y Mora',
          description: 'Dos hostias crujientes rellenas de arequipe y mermelada de mora de páramo, espolvoreadas con queso rallado. Postre de las plazas de Villa de Leyva y Tunja.',
          image: 'https://mascolombia.com/wp-content/uploads/2023/12/oblea-desde-la-edad-media-hasta-la-tradicion-colombiana.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Brevas en Almíbar',
          description: 'Higos verdes cocidos lentamente en almíbar de panela con canela y clavo. Se sirven con arequipe o cuajada. Postre tradicional de domingos en Boyacá.',
          image: 'https://www.estilogourmet.co/wp-content/uploads/BrevasDetalle-1-1024x683.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Alfondoque de Panela',
          description: 'Dulce artesanal de panela batida con maní tostado. Textura crujiente y sabor intenso a panela. Se vende en bloques o palitos en los mercados boyacenses.',
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjIRLcf5qFARxTfrH-__c3IpHMQHbh_QKHr83XpulRNoiVoqWIZCqztMc4wJ_7FzqnsMellhE0yNmEGWsSFqytypqOK3zXtvQb29G8FQ1EXHcS7NPNmWJi1VAdegUho5C9J2ZwTor-Zxvi9/s1600/Alfandoque.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Esponjado de Curuba',
          description: 'Mousse tradicional de curuba (fruta ácida de páramo) con clara de huevo batida a punto de nieve y azúcar. Textura aireada, sabor agridulce. Postre clásico de Boyacá.',
          image: 'https://www.recetasnestle.com.co/sites/default/files/styles/cropped_recipe_card_new/public/srh_recipes/511d61463b7e3b57345a37a3a99f7cb0.png.webp?itok=80HVTX5r',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Postre de Natas',
          description: 'Nata de leche (crema que se forma al hervir la leche) con arequipe, panela rallada y canela. Postre casero tradicional de las familias boyacenses.',
          image: 'https://www.infobae.com/new-resizer/FY6D4hYGMIYHFnWDYcqiLFpEK0w=/arc-anglerfish-arc2-prod-infobae/public/XEV6V2HLX5CGZB24J7XUEVKGFE.jpg',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Casa Terra', 
        category: 'Boutique', 
        location: 'Villa de Leyva', 
        price: '$250.000 COP/noche', 
        promo: 'Romance con champagne', 
        description: 'Hotel boutique en casa colonial.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/08/e8/13/c0/hotel-casa-terra.jpg', 
        amenities: ['Chimenea', 'Patio colonial', 'WiFi', 'Desayuno'], 
        rating: 4.8 
      },
      { name: 'Hotel Movich Casa del Alférez', 
        category: '4 estrellas', 
        location: 'Villa de Leyva', 
        price: '$320.000 COP/noche', 
        promo: '2 noches + tour fósiles', 
        description: 'Hotel en casona colonial del siglo XVII con patio adoquinado y chimeneas.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/84/4b/67/movich-casa-del-alferez.jpg?w=700&h=-1&s=1', 
        amenities: ['Chimenea', 'Restaurante gourmet', 'WiFi', 'Spa', 'Bar'], 
        rating: 4.8 
      },
      { name: 'Hotel Hunza Tunja', 
        category: '3 estrellas', 
        location: 'Tunja', 
        price: '$170.000 COP/noche', 
        promo: 'Tour histórico incluido', 
        description: 'Hotel en el centro histórico de Tunja con acceso a las iglesias coloniales del siglo XVI.', 
        image: 'https://media.staticontent.com/media/pictures/d54f3b09-201e-46c3-a42f-e95c4004178c/412x210', 
        amenities: ['WiFi', 'Restaurante', 'Calefacción', 'Desayuno', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Hotel Sochagota Paipa', 
        category: '4 estrellas', 
        location: 'Paipa', 
        price: '$280.000 COP/noche', 
        promo: 'Termales ilimitadas', 
        description: 'Resort termal frente a la laguna de Sochagota con aguas medicinales de Paipa.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1gc_S2yGsERa9gKrd3YcOFBbYriJ1zoT_bA&s', 
        amenities: ['Termales', 'Laguna', 'Piscina', 'Spa', 'Restaurante', 'WiFi'], 
        rating: 4.6 
      },
      { name: 'Hostal Mongüí Boyacá', 
        category: 'Hostal', 
        location: 'Mongüí', 
        price: '$110.000 COP/noche', 
        promo: 'Ruta Páramo de Ocetá', 
        description: 'Hostal colonial en Mongüí, pueblo patrimonio a las puertas del Páramo de Ocetá.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/630920906.jpg?k=35d4e109077f1e5eaa5386e0f34fc6b52cb613b4134fa4120a855506cdd0ddf3&o=', 
        amenities: ['Chimenea', 'Patio', 'WiFi', 'Desayuno', 'Tours páramo'], 
        rating: 4.5 
      },
      { name: 'Finca Hotel Ráquira', 
        category: 'Lodge', 
        location: 'Ráquira', 
        price: '$200.000 COP/noche', 
        promo: 'Taller cerámica incluido', 
        description: 'Lodge en el colorido pueblo artesanal con talleres de cerámica y artesanías boyacenses.', 
        image:'https://q-xx.bstatic.com/xdata/images/hotel/square600/430169780.webp?k=7aa4b9711f259e023673b50c57e0c8b248364f65c4fa4e8f677f87203a8e31a9&o=&a=2195102 ', 
        amenities:['Chimenea','Patio','WiFi','Desayuno','Tours páramo'], 
        rating : 4.5 
      },
    ],
    touristSites: [
      { name: 'Plaza Mayor Villa de Leyva', 
        description: 'Plaza empedrada más grande de Colombia, rodeada de arquitectura colonial.', 
        image: 'https://camilomazo.com/post/villa-de-leyva-boyaca-mejores-lugares-para-comer-y-conocer/plaza-mayor-1.JPG', 
        hours: 'Acceso libre 24h', 
        price: 'Gratis', 
        duration: '2-3 horas' 
      },
      { name: 'Termales de Paipa', 
        description: 'Aguas termales medicinales con propiedades curativas.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/ce/65/d6/photo0jpg.jpg?w=900&h=500&s=1', 
        hours: 'Todos los días 8am-10pm', 
        price: '$35.000 - $60.000 COP', 
        duration: '3-4 horas' 
      }
    ]
  },
 
  'Cauca': {
    name: 'Cauca',
    region: 'Cauca',
    description: 'Popayán ciudad blanca, Parque Puracé y cultura indígena ancestral.',
    price: 'Desde $380.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.gTzAXhNkzPnzZ9xrqnBDUAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/27/59/a3/el-municipio-se-puede.jpg?w=1200&h=-1&s=1',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/d5/c0/35/img-20190416-wa0029-largejpg.jpg?w=500&h=500&s=1',
      'https://www.proclamadelpacifico.com/wp-content/uploads/2023/05/Algunos-lugares-turisticos-en-el-departamento-del-Cauca.jpg'
    ],
    highlights: ['Popayán', 'Semana Santa', 'Puracé', 'Tierradentro'],
    detailedInfo: {
      history: 'Cauca es el departamento de la Ciudad Blanca, donde Popayán conserva su arquitectura colonial inmaculada en cal y tradiciones religiosas centenarias. La Semana Santa de Popayán, declarada Patrimonio Cultural Inmaterial de la Humanidad, transforma la ciudad en un escenario de fe con procesiones que se repiten desde 1556, cargadores vestidos de negro que llevan pasos de hasta 2 toneladas, y alfombras de aserrín que cubren las calles. Popayán es también cuna de presidentes, ciudad universitaria, y capital gastronómica con sus empanadas de pipián y tamales. El Parque Nacional Natural Puracé protege el volcán activo del mismo nombre, termales azufradas, cascadas, páramos de frailejones y el nacimiento de los ríos Magdalena, Cauca, Caquetá y Patía. Tierradentro guarda hipogeos precolombinos, tumbas subterráneas decoradas con geometría sagrada. San Agustín (compartido con Huila) ofrece estatuas megalíticas. Las comunidades indígenas Nasa, Misak y Coconuco mantienen vivas sus tradiciones. Silvia es mercado indígena tradicional cada martes.',
      climate: 'Frío en Popayán (14-22°C), variado según altitud',
      bestTime: 'Marzo-abril (Semana Santa); junio-agosto (seco)',
      population: '1.4 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Popayán Colonial',
        duration: '2 días / 1 noche',
        price: '$360.000 COP',
        description: 'Descubre la Ciudad Blanca y su legado colonial.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaUlTXyS4CxEV9AH3NH135q38o9ExYChtCqA&s',
        includes: ['Hotel colonial', 'Desayunos', 'City tour', 'Museo', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Centro Histórico',
            activities: ['Parque Caldas', 'Catedral Basílica', 'Puente del Humilladero', 'Morro de Tulcán', 'Empanadas de pipián']
          },
          {
            day: 2,
            title: 'Mercado Indígena',
            activities: ['Silvia mercado (martes)', 'Comunidad Misak', 'Artesanías', 'Regreso']
          }
        ]
      },
      {
        name: 'Parque Puracé y Termales',
        duration: '3 días / 2 noches',
        price: '$650.000 COP',
        description: 'Aventura al volcán Puracé, termales naturales y nacimiento de ríos.',
        image: 'https://cdn.getyourguide.com/img/tour/d03dcdf1bb1a4bc3d651893b3bbfab20d0ad5015da482ce61305b69da6637b46.jpg/68.jpg',
        includes: ['Hotel en Puracé', 'Alimentación completa', 'Guía especializado', 'Entradas parque', 'Transporte 4x4'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Puracé',
            activities: ['Viaje desde Popayán', 'Check-in hotel', 'Termales de San Juan', 'Cena regional', 'Descanso']
          },
          {
            day: 2,
            title: 'Volcán Puracé',
            activities: ['Caminata al volcán (4780 msnm)', 'Avistamiento cóndores', 'Páramo de frailejones', 'Cascada del Bedón', 'Termales nocturnos']
          },
          {
            day: 3,
            title: 'Nacimiento del Magdalena',
            activities: ['Laguna del Buey', 'Nacimiento río Magdalena', 'Observación fauna', 'Regreso Popayán']
          }
        ]
      },
      {
        name: 'Tierradentro Arqueológico',
        duration: '2 días / 1 noche',
        price: '$480.000 COP',
        description: 'Descubre los hipogeos precolombinos, tumbas subterráneas únicas en el mundo.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXUS5cFuFtygXCajfgonL6Dy5wV9TbFbvdSg&s',
        includes: ['Hotel rural', 'Desayunos y almuerzos', 'Guía arqueológico', 'Entradas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Hipogeos',
            activities: ['Museo Arqueológico', 'Hipogeos del Alto de Segovia', 'Tumbas pintadas precolombinas', 'Alto del Duende', 'Almuerzo campesino']
          },
          {
            day: 2,
            title: 'Cultura Nasa',
            activities: ['Comunidad indígena Nasa', 'Alto de San Andrés', 'Artesanías locales', 'Regreso']
          }
        ]
      },
      {
        name: 'Silvia Mercado Indígena',
        duration: '1 día',
        price: '$190.000 COP',
        description: 'Vive el auténtico mercado de la comunidad Misak en Silvia, tradición ancestral.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPOzhOhByzSn1p1Pczk9psDZyesdLWSJXtCQ&s',
        includes: ['Transporte', 'Guía bilingüe', 'Almuerzo típico', 'Artesanías'],
        itinerary: [
          {
            day: 1,
            title: 'Martes en Silvia',
            activities: ['Mercado indígena Misak (martes)', 'Trajes tradicionales morados', 'Productos del campo', 'Artesanías Guambiana', 'Almuerzo comunitario', 'Cascada de Avirama (opcional)', 'Regreso Popayán']
          }
        ]
      },
      {
        name: 'Semana Santa en Popayán',
        duration: '4 días / 3 noches',
        price: '$980.000 COP',
        description: 'Vive la Semana Santa Patrimonio de la Humanidad, procesiones desde 1556.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Ff8DCn2itFdHS3IlzqWRYOUj8LDJT7TQFg&s',
        includes: ['Hotel centro histórico', 'Desayunos', 'Palcos procesiones', 'City tour religioso', 'Gastronomía'],
        itinerary: [
          {
            day: 1,
            title: 'Domingo de Ramos',
            activities: ['Llegada Popayán', 'Misa de Ramos', 'Tour iglesias coloniales', 'Alfombras de aserrín', 'Cena empanadas de pipián']
          },
          {
            day: 2,
            title: 'Lunes y Martes Santo',
            activities: ['Procesiones diurnas', 'Museo de Arte Religioso', 'Iglesia Santo Domingo', 'Preparativos procesión']
          },
          {
            day: 3,
            title: 'Miércoles Santo',
            activities: ['Procesión Chiquita', 'Pasos religiosos', 'Cargadores de negro', 'Vigilia nocturna']
          },
          {
            day: 4,
            title: 'Jueves Santo',
            activities: ['Procesión Grande', 'Pasos centenarios', 'Bandas musicales', 'Regreso']
          }
        ]
      },
      {
        name: 'Coconuco y Cascadas',
        duration: '2 días / 1 noche',
        price: '$390.000 COP',
        description: 'Relájate en las termales de Coconuco y descubre cascadas escondidas.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnv5rbSdcmq3j6kO7oo7CqjLot05zezRTSGA&s',
        includes: ['Hotel termal', 'Desayunos', 'Acceso termales', 'Caminatas guiadas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Termales Coconuco',
            activities: ['Llegada al resguardo Coconuco', 'Aguas Hirviendo termales', 'Aguas Tibias piscinas', 'Almuerzo indígena', 'Descanso termal']
          },
          {
            day: 2,
            title: 'Cascadas',
            activities: ['Cascada del Oso', 'Caminata ecológica', 'Avistamiento aves', 'Último baño termal', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Mora Castilla', 
        type: 'Comida tradicional', 
        priceRange: 'Desde $4.000 hasta $20.000 COP', 
        description: 'Restaurante histórico con empanadas de pipián.', 
        image: 'https://www.agrosavia.co/media/dggprhyb/banco-de-ima-genes-agrosavia.webp', 
        specialties: ['Empanadas de pipián', 'Tamales', 'Salpicón'], 
        rating: 4.6 
      },
      { name: 'La Cosecha Payanesa', 
        type: 'Gastronomía Caucana', 
        priceRange: 'Desde $15.000 hasta $30.000 COP', 
        description: 'Cocina tradicional payanesa en casa colonial del centro histórico.', 
        image: 'https://www.elpais.com.co/resizer/v2/5JCUNEVIRNGSXD5B35O7UTGBU4.jpg?auth=1276eb5b8fb0b3d666d00e7e5c2bc78a7b4d74372809592796d6623f44a1744e&smart=true&quality=75&width=1280&height=720', 
        specialties: ['Tamal de pipián', 'Sancocho de gallina', 'Carantantas'], 
        rating: 4.7 
      },
      { name: 'Restaurante Italiano', 
        type: 'Cocina de autor', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Fusión de cocina italiana con ingredientes del Cauca.', 
        image: 'https://s.yimg.com/ny/api/res/1.2/S9OFn7Hizco0F7Ot5pRnMQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTU2MA--/https://media.zenfs.com/es/valora_628/e6d407eaa4a69464d9552befb2d18d38', 
        specialties: ['Pastas artesanales', 'Risotto de quinua', 'Postres de autor'], 
        rating: 4.8 
      },
      { name: 'Tostao Café y Pan', 
        type: 'Cafetería Tradicional', 
        priceRange: 'Desde $5.000 hasta $15.000 COP', 
        description: 'Café caucano de altura con panadería artesanal.', 
        image: 'https://nosotros.tostao.com/wp-content/uploads/2020/04/contacto-tostao.png', 
        specialties: ['Café especial', 'Bizcochuelo de achira', 'Almojábanas'], 
        rating: 4.5 
      },
      { name: 'Mercado del Norte', 
        type: 'Comida Popular', 
        priceRange: 'Desde $10.000 hasta $50.000 COP', 
        description: 'Auténtica comida popular caucana en el mercado de Popayán.', 
        image: 'https://www.laopinion.co/sites/default/files/2021-10/Mercado-principal.jpg', 
        specialties: ['Aplanchado de cerdo', 'Morcilla caucana', 'Champús'], 
        rating: 4.4 
      }
    ],
    gastronomy: {
      description: 'La cocina caucana es síntesis elegante de tradiciones indígenas ancestrales, herencia colonial española y adaptación a los pisos térmicos del departamento. Popayán, la Ciudad Blanca, es reconocida por la UNESCO como Ciudad Creativa de la Gastronomía, honor que celebra recetas preservadas desde el siglo XVI en conventos y casas señoriales. El pipián, salsa espesa de maní tostado y molido con ají, papa y especias, es el alma de la cocina payanesa, presente en empanadas, tamales y guisos. La Semana Santa inspira platos sin carne: salpicón de paico, carantantas con pipián, arroz con leche perfumado. Las comunidades indígenas Nasa, Misak y Coconuco aportan la tradición de la papa, el ulluco, la quinua y el maíz. El clima frío de altura privilegia caldos calientes, hervidos reconfortantes y chocolate espeso con queso.',
      typicalDishes: [
        { name: 'Empanadas de Pipián', 
          description: 'Las más famosas de Colombia, patrimonio gastronómico de Popayán transmitido por generaciones. La masa se hace con maíz blanco molido y cocido hasta quedar suave y amarillenta, rellenada generosamente con papa criolla cocida y desmenuzada mezclada con cebolla larga refrita. Se fríen en aceite hirviendo hasta quedar doradas y crujientes, luego se abren por la mitad y se les vierte dentro el pipián caliente: salsa espesa hecha de maní tostado molido en piedra, papa, ají, cebolla, comino y color, cocinada hasta espesar. Se sirven con ají de maní aparte. Son ícono de Popayán, vendidas en esquinas tradicionales que abren desde las 4pm.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6iJ3sXetgtUgVdSBuhhmx3nZt6amCDOaJrA&s', 
          price: '$3.000 - $6.000 COP c/u' 
        },
        { name: 'Tamal de Pipián', 
          description: 'Tamal único del Cauca, diferente a cualquier otro en Colombia. La masa se prepara con maíz blanco pilado, papa criolla cocida y machacada, mezclados hasta formar masa amarilla homogénea. El relleno es el mismo pipián de las empanadas: maní tostado molido con papa, ají, cebolla y especias. Se envuelve en hojas de plátano formando paquetes rectangulares, se amarran con pita y se cocinan en agua hirviendo durante horas. El resultado es un tamal sin carne, de textura suave, sabor a maní y papa, perfumado por las hojas. Se sirve con chocolate caliente o café con leche, típico de desayuno o cena.', 
          image: 'https://storage.googleapis.com/ghdz-bucket-donamaria-site-prd/recetas/tamal-de-pipian-con-rajas.webp', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Salpicón de Paico', 
          description: 'Plato tradicional de Semana Santa en Popayán, cuando la religiosidad prohíbe comer carne. El paico (hierba aromática medicinal) se pica finamente y se mezcla con papa criolla cocida en cubitos, maní tostado y molido, cebolla larga, cilantro, limón y sal, creando una ensalada fría de sabor intenso y único. Algunas versiones llevan también habas tiernas, arveja verde o huevo duro picado. Se sirve frío como acompañamiento o plato principal durante los días santos. El paico tiene sabor fuerte, medicinal, que divide opiniones: se ama o se detesta, pero es tradición payanesa ineludible.', 
          image: 'https://www.recetasnestle.com.co/sites/default/files/srh_recipes/d5a3b1606d0184cfee34ba29e0a25e9b.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Carantantas con Pipián', 
          description: 'Las carantantas son arepas delgadas de maíz que se dejan en el budare hasta que se secan y tuestan completamente, quedando duras, quebradizas y con sabor intenso a maíz tostado. Se parten en pedazos y se bañan con pipián caliente, o se sirven aparte para mojar. Son tradicionales del desayuno caucano junto con chocolate espeso con queso, o se comen como pasabocas. El nombre viene del sonido crujiente que hacen al partirse. Requieren paciencia en su elaboración: la masa de maíz se extiende muy fina sobre el budare caliente y se deja hasta que pierde toda humedad y se convierte en oblea crujiente.', 
          image: 'https://tofuu.getjusto.com/orioneat-local/resized2/u9ScGzyCJ7prbEmQC-300-x.webp', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Sancocho de Gallina Criolla', 
          description: 'Caldo contundente hecho con gallina criolla de patio (no pollo de granja), que da sabor profundo al caldo. Se cocina lentamente con papa criolla, papa sabanera, yuca, plátano verde, mazorca tierna, cebolla larga, ajo y cilantro cimarrón hasta que la gallina está tierna y el caldo amarillo brillante. Se sirve humeante en platos hondos con arroz blanco, aguacate, ají y limón. Es plato de domingo, de celebración familiar, de días de mercado. La gallina criolla, alimentada con maíz y sobras, tiene carne más firme y sabrosa que el pollo industrial.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/sancocho-de-gallina-1594.gif', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Aplanchado de Cerdo', 
          description: 'Carne de cerdo (generalmente lomo o pierna) cortada en filetes delgados, adobada con ajo, comino, sal y limón, luego cocinada sobre plancha o budare muy caliente hasta quedar dorada y ligeramente crujiente en los bordes pero jugosa en el centro. Se sirve con papa criolla salada, yuca frita, arepa de maíz, hogao de tomate y cebolla, y ají. Es plato típico de fondas y restaurantes populares de Popayán y pueblos del Cauca. El nombre viene de cocinar la carne "aplanchada" sobre superficie plana muy caliente, técnica que sella los jugos.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgz6yusJKJ3a9R0CakHE90r6SPsAxXVdpTtg&s', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Morcilla Caucana', 
          description: 'Embutido artesanal elaborado con sangre de cerdo recién sacrificado, arroz cocido, cebolla larga, especias y hierbas aromáticas, todo mezclado y embutido en tripa natural de cerdo, luego hervido. Se diferencia de otras morcillas colombianas por su textura más suave y sabor más especiado. Se fríe antes de servir hasta quedar crujiente por fuera. Se acompaña con arepa de maíz, papa criolla, ají y a veces chicharrón. Es componente esencial de fritangas y desayunos campesinos, presente en mercados y plazas de pueblo desde temprano en la mañana.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/TABA56NQSJDMJLRCGH5DXJRGWU.jpg', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Arroz con Leche Payanés', 
          description: 'Versión especial del arroz con leche, típico de Semana Santa en Popayán. Se prepara con arroz de grano largo cocinado lentamente en leche entera hasta quedar cremoso, endulzado con panela rallada o azúcar, perfumado con canela en rama, clavos de olor y cáscara de naranja, a veces con un toque de anís. Se cocina revolviendo constantemente hasta alcanzar punto espeso pero no seco. Se sirve frío o tibio en tazones, espolvoreado con canela molida encima. Durante Semana Santa se consume como plato principal por la prohibición de carne, acompañado de envueltos de choclo o carantantas.', 
          image: 'https://i0.wp.com/www.pasionthermomix.co/wp-content/uploads/2022/02/arroz_con_leche_thermomix.jpg?fit=1070%2C666&ssl=1', 
          price: '$10.000 - $18.000 COP' }
      ],
      drinks: [
        {
          name: 'Champús Caucano',
          description: 'Bebida espesa y refrescante de maíz amarillo cocido con trozos de lulo, piña, hojas de naranjo agrio, panela, canela y clavos. Se sirve fría con los trozos de fruta. Tradición indígena del Cauca.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe-5gykKtZnUt6aLuqytSIzHEwVwAwhO7YCA&s',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Hervido Caucano',
          description: 'Bebida caliente de aguapanela con aguardiente, hierbas aromáticas (yerbabuena, toronjil) y limón. Perfecta para noches frías de Popayán. Tradición de fiestas y parrandas.',
          image: 'https://tubarco.news/wp-content/uploads/2024/05/Captura-de-pantalla-2024-05-26-142100.png',
          price: '$4.000 - $7.000 COP'
        },
        {
          name: 'Chicha de Maíz Blanco',
          description: 'Bebida fermentada de maíz blanco con panela. Ligeramente alcohólica, de sabor dulce y ácido. Herencia indígena Nasa y Misak que se vende en mercados tradicionales.',
          image: 'https://www.recetas-argentinas.com/base/stock/Recipe/chicha-de-maiz-argentina/chicha-de-maiz-argentina_web.jpg.webp',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Chocolate con Queso Payanés',
          description: 'Chocolate espeso preparado con tableta de cacao, leche y panela. Se sirve caliente con trozos de queso campesino que se derriten. Clásico del desayuno en Popayán.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzXbYVNgOvB4VpEvUfjfCrK6p-gWeYbdZJLA&s',
          price: '$3.500 - $6.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida cremosa de arroz fermentado con panela, canela y clavos. Se sirve fría y es refrescante. Popular en las comunidades indígenas del Cauca.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnJbh8cqT_6aH5kiURd9Erz4QH981QpAcFXg&s',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Café Cerrero del Cauca',
          description: 'Café tinto fuerte preparado al estilo campesino con panela, servido en totuma o pocillo de barro. El Cauca es zona cafetera de altura que produce cafés especiales.',
          image: 'https://blog.coomeva.com.co/uploads/66b4ea0e32559.webp',
          price: '$1.500 - $3.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Desamargado Payanés',
          description: 'Dulce tradicional de naranjas agrias amargas cocidas múltiples veces para quitar el amargo, luego confitadas en almíbar espeso de panela. Tradición conventual de Popayán, se prepara en Semana Santa.',
          image: 'https://scontent-bog2-1.xx.fbcdn.net/v/t1.6435-9/131935529_3697598803630118_9097835365240599077_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=LqHwYpJpJokQ7kNvwGwYlch&_nc_oc=AdpWM8DrpwQ11DFWRh81Vz5LFRCTLkHxfz31sA_bgqBODnnfjdUoX6_znqV2HDMZ4iM&_nc_zt=23&_nc_ht=scontent-bog2-1.xx&_nc_gid=bGqEqAuvucVYcJXrMBVaFQ&_nc_ss=7b289&oh=00_Af71yWo-ly5zFCBANCW4NoRczcc803Oc1eHacZN5dChc2w&oe=6A371AA4',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Manjar Blanco Payanés',
          description: 'Dulce cremoso de leche, azúcar y arroz molido, cocinado durante horas hasta quedar espeso y blanco. Herencia colonial de los conventos de Popayán. Se come con cuchara o untado.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/05/manjar-blanco-3043.webp',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Dulce de Higos con Queso',
          description: 'Higos verdes cocidos en almíbar de panela con canela y clavo, servidos con queso campesino fresco. El contraste entre el dulce del higo y lo salado del queso es tradicional caucano.',
          image: 'https://comedera.com/wp-content/uploads/sites/9/2022/09/Dulce-de-higos-shutterstock_2123898734.jpg?w=480&h=270&crop=1',
          price: '$10.000 - $18.000 COP'
        },
        {
          name: 'Natilla de Leche',
          description: 'Natilla tradicional de leche, maicena, panela rallada y canela. Textura gelatinosa, servida fría en porciones individuales. Típica de Navidad pero disponible todo el año.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrEB2wI3dOw0XH-AAfhqAhevCOR6iS4JpWMg&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Bizcochuelo de Achira',
          description: 'Bizcocho crujiente elaborado con almidón de achira, huevos y queso. Textura quebradiza, sabor ligeramente salado. Se acompaña con chocolate caliente o café.',
          image: 'https://comedera.com/wp-content/uploads/sites/9/2022/03/Bizcocho-de-achira-shutterstock_1925373818.jpg?fit=1316,877&crop=0px,69px,1316px,740px',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Cocadas de Panela',
          description: 'Dulce de coco rallado cocido con panela hasta caramelizar. Se moldean en bolas o discos. Textura masticable, sabor intenso a coco y panela.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEhHeXvSHuQNxz_yBHiZAyQAAm5jpn_XUHww&s',
          price: '$2.000 - $5.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Camino Real', 
        category: '4 estrellas', 
        location: 'Popayán', 
        price: '$220.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Hotel en casa colonial restaurada.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/38/6c/89/caption.jpg?w=900&h=-1&s=1', 
        amenities: ['WiFi', 'Restaurante', 'Patio colonial', 'Bar'], 
        rating: 4.5 
      },
      { name: 'Hotel Dann Monasterio Popayán', 
        category: '5 estrellas', 
        location: 'Popayán', 
        price: '$350.000 COP/noche', 
        promo: 'Semana Santa package', 
        description: 'Hotel en antiguo convento del siglo XVIII en plena Ciudad Blanca.', 
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Hotel_Dann_Monasterio%2C_Popay%C3%A1n_02.jpg/960px-Hotel_Dann_Monasterio%2C_Popay%C3%A1n_02.jpg', 
        amenities: ['Claustro colonial', 'Restaurante', 'Spa', 'WiFi', 'Bar histórico'], 
        rating: 4.8 
      },
      { name: 'Eco-lodge Puracé Cauca', 
        category: 'Eco-lodge', 
        location: 'Parque Puracé', 
        price: '$280.000 COP/noche', 
        promo: 'Tour volcán incluido', 
        description: 'Lodge ecológico en el Parque Nacional Puracé con termales y senderos.', 
        image: 'https://miviajeporcolombia.com/wp-content/uploads/2023/09/el-amejal-400x303.jpg.webp', 
        amenities: ['Termales', 'Senderos', 'Restaurante', 'Guías naturalistas', 'WiFi'], 
        rating: 4.7 
      },
      { name: 'Hotel La Plazuela Popayán', 
        category: '3 estrellas', 
        location: 'Popayán', 
        price: '$180.000 COP/noche', 
        promo: 'Cerca de la procesión', 
        description: 'Hotel en casa blanca colonial a pasos de las procesiones de Semana Santa.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGe4g2Qs-8_6ihE-n4DUiC_DYOoKlcg6TlXg&s', 
        amenities: ['WiFi', 'Desayuno', 'Calefacción', 'Restaurante', 'Patio'], 
        rating: 4.4 
      },
      { name: 'Posada Indígena Silvia', 
        category: 'Lodge', 
        location: 'Silvia', 
        price: '$150.000 COP/noche', 
        promo: 'Tour mercado indígena', 
        description: 'Posada en Silvia, famoso por el mercado indígena misak de los martes.', 
        image: 'https://silviahostal.wordpress.com/wp-content/uploads/2019/03/guambia.jpg', 
        amenities: ['Desayuno', 'WiFi', 'Tour mercado', 'Artesanías', 'Vista montañas'], 
        rating: 4.5 
      },
      { name: 'Hostal Ciudad Blanca Popayán', 
        category: 'Hostal', 
        location: 'Popayán', 
        price: '$95.000 COP/noche', 
        promo: 'Tour colonial gratis', 
        description: 'Hostal económico en el centro de Popayán ideal para mochileros.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZJl9Jva5wshpavBqaV31yno1wL-xXaPAlhw&s', 
        amenities: ['WiFi', 'Cocina', 'Sala común', 'Tours', 'Bicicletas'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      { name: 'Centro Histórico Popayán', 
        description: 'Ciudad Blanca con arquitectura colonial perfectamente preservada.', 
        image: 'https://viajandox.com.co/uploads/min_Centro%20Hist%C3%B3rico%20de%20Popay%C3%A1n_1.jpg', 
        hours: 'Acceso libre', 
        price: 'Gratis (tours $30.000)', 
        duration: '3-4 horas' 
      },
      { name: 'Parque Puracé', 
        description: 'Volcán activo, termales, cascadas y nacimiento de ríos importantes.', 
        image: 'https://www.parquesnacionales.gov.co/wp-content/uploads/2013/07/purace_2_andres_mayr.jpg', 
        hours: 'Tours organizados', 
        price: 'Tour $80.000 COP', 
        duration: 'Día completo' 
      }
    ]
  },

  'Cesar': {
    name: 'Cesar',
    region: 'Cesar',
    description: 'Vallenato, Valledupar y Provincia de Padilla, cuna del folclor caribeño.',
    price: 'Desde $350.000 COP',
    image: 'https://www.triviantes.com/wp-content/uploads/2023/04/Departamento-Cesar-de-Colombia-1.jpg',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdU7PZqGqaJVm4YIwLT_4sW4lruDKBYatcqA&s',
      'https://radionacional-v3.s3.amazonaws.com/s3fs-public/node/article/field_image/CIE%CC%81NAGA%20DE%20ZAPATOSA%202.%20Foto%20Gobernacio%CC%81n%20del%20Cesarjpg_0.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKnobJXnQs4BRwLcVs6hd3mlMC6DwKkN3CjA&s'
    ],
    highlights: ['Valledupar', 'Festival Vallenato', 'Sierra Nevada', 'Río Guatapurí'],
    detailedInfo: {
      history: 'Cesar es la cuna del vallenato, ese género musical que nació de la mezcla de acordeón europeo, caja africana y guacharaca indígena, y que hoy es Patrimonio Cultural Inmaterial de la Humanidad. Valledupar, su capital, vibra con el Festival de la Leyenda Vallenata cada abril, cuando acordeoneros de toda Colombia compiten por el Rey Vallenato en la Plaza Alfonso López. La Provincia de Padilla preserva pueblos coloniales de arquitectura española. La Sierra Nevada de Santa Marta toca el departamento con pueblos como Nabusímake (Pueblo Bello), territorio sagrado arhuaco. El Río Guatapurí baña Valledupar con aguas cristalinas donde los vallenatos se bañan y pasean. El Balneario Hurtado es el corazón recreativo. La gastronomía cesarense mezcla chicha de maíz, friche de chivo, y dulces de icaco. Los Carnavales de Barranquilla influencian las fiestas. El carbón de El Cerrejón es controversial riqueza minera. Rafael Escalona, compositor legendario, inmortalizó estas tierras en sus canciones que todo colombiano conoce.',
      climate: 'Cálido (24-35°C), clima seco en gran parte del año',
      bestTime: 'Abril (Festival Vallenato); diciembre-marzo (seco)',
      population: '1.3 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Valledupar Vallenato',
        duration: '2 días / 1 noche',
        price: '$340.000 COP',
        description: 'Sumérgete en la capital del vallenato y su cultura musical.',
        image: 'https://imagenes2.eltiempo.com/files/image_600_455/files/fp/uploads/2024/05/05/6637b807349f1.r_d.1659-1791-2286.jpeg',
        includes: ['Hotel', 'Desayunos', 'Tour musical', 'Balneario', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Ciudad Vallenata',
            activities: ['Plaza Alfonso López', 'Casa del Compositor', 'Acordeones Rosario', 'Balneario Hurtado', 'Parranda vallenata']
          },
          {
            day: 2,
            title: 'Provincia y Sierra',
            activities: ['Pueblo Bello', 'Artesanías arhuacas', 'Río Guatapurí', 'Regreso']
          }
        ]
      },
      {
        name: 'Festival Vallenato Completo',
        duration: '4 días / 3 noches',
        price: '$850.000 COP',
        description: 'Vive el Festival de la Leyenda Vallenata, competencia de acordeoneros más importante del país.',
        image: 'https://www.tropicanafm.com/wp-content/uploads/2025/03/21032025-Festival-Leyenda-Vallenata-2025-752x422.jpg',
        includes: ['Hotel cerca plaza', 'Desayunos', 'Palcos festival', 'Parrandas nocturnas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Inicio del Festival',
            activities: ['Llegada Valledupar', 'Apertura festival', 'Desfile de acordeoneros', 'Primera noche competencia', 'Parranda vallenata']
          },
          {
            day: 2,
            title: 'Competencias',
            activities: ['Categoría infantil', 'Categoría aficionados', 'Piqueria improvisada', 'Balneario Hurtado', 'Noche en tarima']
          },
          {
            day: 3,
            title: 'Semifinales',
            activities: ['Semifinales Rey Vallenato', 'Muestra artesanal', 'Comida típica', 'Gran parranda']
          },
          {
            day: 4,
            title: 'Gran Final',
            activities: ['Final Rey Vallenato', 'Coronación', 'Conciertos artistas', 'Regreso']
          }
        ]
      },
      {
        name: 'Río Guatapurí y Balnearios',
        duration: '1 día',
        price: '$150.000 COP',
        description: 'Refréscate en el río más emblemático de Valledupar y sus balnearios naturales.',
        image: 'https://cdn.semanariolacalle.com/2018/07/Proyecto-de-la-Alcald%C3%ADa-de-Valledupar-busca-potenciar-el-r%C3%ADo-Guatapur%C3%AD-como-atractivo-tur%C3%ADstico..jpg',
        includes: ['Transporte', 'Guía', 'Almuerzo pescado', 'Silla playera'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Río',
            activities: ['Balneario Hurtado', 'Baño en aguas cristalinas', 'Almuerzo pescado frito', 'Balneario La Mina', 'Música vallenata en vivo', 'Atardecer en el río', 'Regreso']
          }
        ]
      },
      {
        name: 'Provincia de Padilla Colonial',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Recorre pueblos coloniales de la provincia: Manaure, La Paz y San Diego.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQozl3TSjJRdtxWmBJrRiEU-hEQ4iJylPEcaw&s',
        includes: ['Hotel', 'Desayunos y almuerzos', 'Guía histórico', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Manaure y La Paz',
            activities: ['Manaure pueblo colonial', 'Iglesia San José', 'La Paz del Robles', 'Arquitectura española', 'Almuerzo típico', 'Noche en La Paz']
          },
          {
            day: 2,
            title: 'San Diego',
            activities: ['San Diego histórico', 'Casas coloniales', 'Artesanías locales', 'Chicha de maíz', 'Regreso Valledupar']
          }
        ]
      },
      {
        name: 'Pueblo Bello y Sierra Nevada',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Sube a Pueblo Bello, territorio arhuaco en la Sierra Nevada, cultura ancestral viva.',
        image: 'https://viajaporcolombia.com/images//pueblo-bello-1.jpg',
        includes: ['Hotel Pueblo Bello', 'Alimentación', 'Guía indígena', 'Artesanías', 'Transporte 4x4'],
        itinerary: [
          {
            day: 1,
            title: 'Subida a la Sierra',
            activities: ['Ascenso Sierra Nevada', 'Llegada Pueblo Bello', 'Comunidad arhuaca', 'Nabusímake (si hay permiso)', 'Mochilas arhuacas', 'Noche en la sierra']
          },
          {
            day: 2,
            title: 'Tradiciones Indígenas',
            activities: ['Cultivos de café orgánico', 'Medicina tradicional', 'Tejidos artesanales', 'Río cristalino', 'Descenso Valledupar']
          }
        ]
      },
      {
        name: 'Ruta del Acordeón',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Conoce talleres de construcción de acordeones y la historia del instrumento rey.',
        image: 'https://www.alamarbeach.com/wp-content/uploads/2025/07/Valledupar-ruta-del-acordeon-Alamar-beach2-600x600.jpg',
        includes: ['Transporte', 'Guía musical', 'Taller acordeón', 'Almuerzo', 'Parranda'],
        itinerary: [
          {
            day: 1,
            title: 'Acordeón y Vallenato',
            activities: ['Taller Acordeones Rosario', 'Fabricación artesanal', 'Casa del Compositor Rafael Escalona', 'Museo del Acordeón', 'Almuerzo vallenato', 'Clase de caja y guacharaca', 'Parranda tradicional', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Varadero', 
        type: 'Comida cesarense', 
        priceRange: 'Desde $30.000 hasta $100.000 COP', 
        description: 'Restaurante típico con friche y chicha.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/4e/f0/54/ien-cuba-la-fiesta-siempre.jpg?w=900&h=500&s=1', 
        specialties: ['Friche', 'Chivo', 'Arroz de camarón'], 
        rating: 4.4 
      },
      { name: 'El Turco de las Brasas', 
        type: 'Parrilla y Chivo', 
        priceRange: 'Desde $30.000 hasta $100.000 COP', 
        description: 'Especialista en cabrito al palo y carnes a la brasa.', 
        image: 'https://urbanococinaamericana.com.ar/wp-content/uploads/restaurante-de-barbacoa-el-turco-parrilla-san-rafael-mendoza.jpg', 
        specialties: ['Cabrito al palo', 'Chivo guisado', 'Friche'], 
        rating: 4.6 
      },
      { name: 'La Provincia', 
        type: 'Comida Típica', 
        priceRange: 'Desde $30.000 hasta $80.000 COP', 
        description: 'Auténtica comida vallenata en ambiente de parranda.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/55/bf/b0/la-provincia.jpg?w=700&h=400&s=1', 
        specialties: ['Sancocho de guandú', 'Mojarra frita', 'Bollo limpio'], 
        rating: 4.3 
      },
      { name: 'Compae Chipuco', 
        type: 'Parrilla', 
        priceRange: 'Desde $30.000 hasta $100.000 COP', 
        description: 'Restaurante icónico de Valledupar con música en vivo.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/3b/37/34/photo0jpg.jpg?w=900&h=500&s=1', 
        specialties: ['Chivo asado', 'Mojarra', 'Arroz de camarón'], 
        rating: 4.5 
      },
      { name: 'Balneario Hurtado', 
        type: 'Pescado de Río', 
        priceRange: 'Desde $30.000 hasta $100.000 COP', 
        description: 'Comida de balneario con pescado fresco del Guatapurí.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/5f/50/bd/restaurante-mamankana.jpg?w=400&h=400&s=1', 
        specialties: ['Mojarra frita', 'Viudo de pescado', 'Patacones'], 
        rating: 4.2 
      }
    ],
    gastronomy: {
      description: 'La cocina cesarense es celebración caribeña con raíces en la Sierra Nevada y la cultura vallenata. Valledupar, capital mundial del vallenato, también lo es de sabores intensos donde el chivo es rey: friche, guiso, asado al palo. El río Guatapurí provee pescados de agua dulce; la Sierra Nevada aporta tradiciones indígenas arhuacas. La influencia árabe (traída por inmigrantes libaneses) se nota en el uso de especias. Las parrandas vallenatas se acompañan con ron, chicha de maíz fermentada y fritangas generosas. Los dulces tropicales aprovechan frutas como icaco, níspero, tamarindo, guayaba. Es gastronomía de fiesta, de acordeón y caja, de amanecidas cantando con los juglares mientras se come chivo y se bebe bajo las estrellas del desierto.',
      typicalDishes: [
        { name: 'Friche de Chivo', 
          description: 'Plato emblemático del Cesar, preparado con las vísceras del chivo (hígado, riñones, corazón, pulmón, intestinos) picadas finamente y guisadas en su propia sangre con cebolla, ají dulce, tomate, ajo, comino y especias secretas que cada cocinero guarda celosamente. Se cocina lentamente en paila de hierro hasta que las vísceras están tiernas y la salsa espesa, oscura, casi negra. El sabor es intenso, fuerte, no apto para paladares delicados. Se sirve con yuca cocida, arroz blanco, plátano maduro frito y suero costeño. Es plato de identidad vallenata, reservado para celebraciones, fiestas patronales y parrandas vallenatas que duran hasta el amanecer.', 
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiTBSpuu-nt2iLh3DzWCQZknipEFOfZqB0OOUlPqTcRxAH6_Fh0IxBXcbxQmsmzZY71knFH4Whkk4hmn9xEoZkZVNCtaIO8DOB6-DTpH7qZVEsqdpAkD6QPIXDKKF16Aek3zrbOEu31-Hwd/s1600/Friche.jpg', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Chivo Guisado al Estilo Vallenato', 
          description: 'Carne de chivo cortada en trozos con hueso, adobada con naranja agria, ajo, comino, cebolla larga y especias, luego guisada lentamente en olla de barro con cerveza negra o vino tinto, tomate, pimentón, cebolla cabezona, papa criolla y zanahoria. El chivo, animal resistente al clima seco del Cesar, tiene carne de sabor fuerte que se suaviza con la cocción larga y el adobo cítrico. Se cocina hasta que la carne se desprende del hueso y la salsa está espesa. Se sirve con arroz de coco, yuca, plátano maduro y ensalada. Es plato de festival vallenato, de cumpleaños, de encuentros familiares.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcJiEhQX271FY3Ix8QunV3TQnXvNMG8egA0Q&s', 
          price: '$30.000 - $48.000 COP' 
        },
        { name: 'Arroz de Camarón Cesarense', 
          description: 'Arroz caribeño cocinado con camarones frescos del Caribe, leche de coco, cebolla, ajo, pimentón rojo y verde, tomate, cilantro cimarrón y especias. El arroz se sofríe primero con los vegetales y especias, luego se agrega la leche de coco y caldo de camarón, cocinando hasta que el arroz absorbe los líquidos y queda suelto, aromático, con cada grano impregnado de sabor. Los camarones se agregan al final para que no se pasen de cocción. Se sirve con patacones, aguacate, ensalada y limón. Es plato de costa, de domingo, de celebraciones cerca al mar.', 
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/02/Receta-de-Arroz-con-Camarones.jpg', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Sancocho de Guandú con Costilla', 
          description: 'Sopa contundente hecha con guandú (frijol caribeño verde, también llamado frijol de palo), costilla de cerdo o res, yuca, ñame, plátano verde, mazorca de maíz, cebolla larga, ajo y cilantro cimarrón. El guandú se cocina desde cero hasta estar tierno, soltando su almidón que espesa el caldo naturalmente. La costilla aporta sabor profundo y grasa que enriquece el sancocho. Se cocina en olla grande sobre fogón, dejando que los sabores se integren lentamente. Se sirve bien caliente con arroz blanco, aguacate y ají, perfecto para almuerzos dominicales o días lluviosos raros en el Cesar.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/10/Sancocho-de-guandu.jpg', 
          price: '$22.000 - $35.000 COP' 
        },
        { name: 'Cabrito Asado al Palo', 
          description: 'Cabrito (chivo joven) entero eviscerado, adobado con sal, ajo, comino, naranja agria y especias, ensartado en un palo de madera y asado lentamente sobre brasas de carbón durante 4-6 horas, girándolo constantemente para que se cocine parejo. La piel queda crujiente, dorada, y la carne tierna, jugosa, ahumada. Se baña periódicamente con el mismo adobo para que no se seque. Cuando está listo, se despresa y se sirve con yuca, plátano, arepa, ensalada y ají. Es plato de celebración grande, de festival vallenato, de bodas y fiestas patronales, donde el cabrito al palo es el centro de atención.', 
          image: 'https://imgmedia.buenazo.pe/970x533/buenazo/original/2021/07/02/60dfc54fa134483d64027ef9.webp', 
          price: '$35.000 - $55.000 COP por porción' 
        },
        { name: 'Mojarra Frita del Guatapurí', 
          description: 'Mojarra fresca pescada en el río Guatapurí o en ciénagas cercanas, limpiada y sazonada con sal, ajo y limón, luego frita entera en aceite bien caliente hasta quedar dorada y crujiente, con la carne que se desprende fácil de la espina. Se sirve acompañada de patacones (tajadas de plátano verde fritas), arroz de coco, ensalada de repollo y tomate, y yuca cocida. Es plato típico de balnearios del río, donde las familias vallenatas pasan el día refrescándose en las aguas mientras almuerzan mojarra recién frita bajo los árboles. Se acompaña con cerveza bien fría.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBeje_ukEtT2iXIVq9eZFWJ0paxKJJODIylg&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Hallaca Cesarense', 
          description: 'Preparación navideña heredada de Venezuela pero adaptada al Cesar, similar al tamal pero con diferencias. La masa se hace con harina de maíz coloreada con onoto, rellena con guiso de carne de res, cerdo y gallina, aceitunas, alcaparras, pasas, pimentón, cebolla, ajo, huevo duro en rodajas. Se envuelve en hojas de plátano previamente pasadas por fuego, formando paquetes rectangulares amarrados con pita, y se cocinan en agua hirviendo. El resultado es festivo, colorido, complejo en sabores. Se sirve en Navidad y Año Nuevo, acompañada de pan de jamón, ensalada y natilla.', 
          image: 'https://i.ytimg.com/vi/A6lvabNaBks/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDA27jeSd-S0X4JiRAZpXQ6qP7uSQ', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Bollo Limpio con Queso', 
          description: 'Bollo de masa de maíz tierno molido, mezclado con sal y a veces un toque de azúcar, envuelto en hojas de mazorca (totuma) o bijao, amarrado y hervido en agua hasta cocción completa. El nombre "limpio" indica que no lleva otros ingredientes, solo maíz. La textura es suave, húmeda, con sabor dulce natural del maíz tierno. Se sirve caliente abierto con queso costeño fresco encima que se derrite con el calor del bollo, o con suero y mantequilla. Es desayuno tradicional cesarense, acompañado de chocolate o café con leche, presente en plazas de mercado desde temprano.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/prisaradioco/2CSQZQY56NBPVFZ4I3JJ4U4RO4.png', 
          price: '$8.000 - $15.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Chicha de Maíz Fermentada Cesarense',
          description: 'Bebida ancestral de maíz fermentado con panela y especias. Ligeramente alcohólica, se consume en parrandas vallenatas y festivales. Tradición que acompaña el acordeón y la caja.',
          image: 'https://elcampesino.co/wp-content/uploads/2017/04/chicha-de-maiz-660x330.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida cremosa de arroz fermentado con panela, canela y clavos. Refrescante en el calor cesarense, se vende en plazas y mercados.',
          image: 'https://d2yoo3qu6vrk5d.cloudfront.net/images/20221219183628/cropped-415662b5-6d4a-4da5-aa32-ca9dc4d8d0cb-23.webp',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Ron con Pola',
          description: 'Mezcla popular de ron con Coca-Cola, bebida típica de parrandas vallenatas. Se sirve con hielo y limón, acompaña las noches de música y acordeón.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP_oGceyak4UIugj3PdW7nUTicF2PuJse4hA&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Jugo de Tamarindo',
          description: 'Bebida refrescante de tamarindo con agua y azúcar. Sabor agridulce característico, perfecta para el calor del Cesar. Se sirve bien fría.',
          image: 'https://www.elsabor.com.ec/wp-content/uploads/2022/02/jugo-tamarindo-2.jpg',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo fresco de caña de azúcar extraído en trapiche. Bebida energizante natural, muy dulce. Se toma fría con limón en los balnearios del río Guatapurí.',
          image: 'https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2025/5/7/0a5a598f023646bda94c6d28afdc451a',
          price: '$2.000 - $3.500 COP'
        },
        {
          name: 'Corozo en Leche',
          description: 'Bebida de pulpa de corozo (fruta silvestre) mezclada con leche y azúcar. Sabor tropical único, textura cremosa. Tradición del Caribe colombiano.',
          image: 'https://www.elheraldo.co/resizer/v2/O3IEEKLOTFHWDB2SDXFA7C5LQ4.jpg?auth=acfbde486bad9f7883883bbb033e15e67f6a6584b405455732c36af267afbeaf&focal=1560%2C3499&width=1200&height=675&quality=70',
          price: '$3.000 - $5.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Dulce de Icaco',
          description: 'Postre de icaco (fruta tropical pequeña) cocido en almíbar de panela. Textura gelatinosa, sabor dulce intenso. Tradición costeña del Cesar.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2020/11/Dulce-de-Icaco-o-Hicaco-Receta-Colombiana.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Enyucado',
          description: 'Dulce horneado de yuca rallada mezclada con coco rallado, queso costeño, anís y panela. Textura densa y húmeda. Se sirve en cuadros, postre típico caribeño.',
          image: 'https://misaboracolombia.com/cdn/shop/articles/enyucado1_1200x1200.jpg?v=1634402399',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Cocadas Blancas',
          description: 'Dulce de coco rallado cocido con azúcar o panela. Color blanco cremoso, textura suave. Se moldean en bolas o discos. Postre tradicional de las plazas.',
          image: 'https://i0.wp.com/unacocinafeliz.com/wp-content/uploads/2022/07/Captura-de-Pantalla-2022-07-07-a-las-12.44.59.png?resize=896%2C479&ssl=1',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Dulce de Níspero',
          description: 'Nísperos verdes cocidos en almíbar hasta caramelizar. Fruta de temporada del Cesar, sabor dulce y textura carnosa. Se come como postre o con queso.',
          image: 'https://imag.bonviveur.com/mermelada-de-nisperos.jpg',
          price: '$7.000 - $14.000 COP'
        },
        {
          name: 'Caballitos de Panela',
          description: 'Dulce artesanal de panela derretida con coco rallado, moldeado en forma de palitos. Textura dura y quebradiza, muy dulce. Se vende en mercados.',
          image: 'https://oem.com.mx/elsoldetlaxcala/img/13530318/1707302836/BASE_LANDSCAPE/1200/image.webp',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Dulce de Guayaba con Queso',
          description: 'Dulce de guayaba en pasta servido con queso costeño fresco. Contraste perfecto entre lo dulce y lo salado. Postre clásico de la región Caribe.',
          image: 'https://cdn0.uncomo.com/es/posts/8/3/3/como_hacer_dulce_de_guayaba_30338_orig.jpg',
          price: '$6.000 - $12.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Sicarare', 
        category: '4 estrellas', 
        location: 'Valledupar', 
        price: '$200.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Hotel moderno en el corazón de Valledupar.', 
        image: 'https://images.trvl-media.com/lodging/11000000/10410000/10408900/10408832/972134a4.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Bar'], 
        rating: 4.3 
      },
      { name: 'Hotel Tamacá Valledupar', 
        category: '5 estrellas', 
        location: 'Valledupar', 
        price: '$320.000 COP/noche', 
        promo: 'Festival Vallenato package', 
        description: 'Hotel de lujo en Valledupar con piscina y vistas al río Guatapurí.', 
        image: 'https://tamaca.com.co/wp-content/uploads/2025/09/hotel-tamaca.jpg', 
        amenities: ['Piscina', 'Spa', 'Restaurante', 'Bar', 'Gimnasio', 'WiFi'], 
        rating: 4.6 
      },
      { name: 'Hotel Vajamar Valledupar', 
        category: '3 estrellas', 
        location: 'Valledupar', 
        price: '$160.000 COP/noche', 
        promo: 'Tour cultural vallenato', 
        description: 'Hotel cómodo en zona comercial de Valledupar con acceso al Balneario Hurtado.', 
        image: 'https://y.cdrst.com/foto/hotel-sf/109c3847/granderesp/foto-hotel-109c2d9d.jpg', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Posada Los Besotes Sierra Nevada', 
        category: 'Eco-lodge', 
        location: 'Sierra Nevada', 
        price: '$250.000 COP/noche', 
        promo: 'Avistamiento aves + café', 
        description: 'Eco-lodge en las estribaciones de la Sierra Nevada con biodiversidad única.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/7f/2f/1c/fachada-de-hotel-sierra.jpg?w=900&h=500&s=1', 
        amenities: ['Senderos', 'Avistamiento aves', 'Desayuno', 'Tours indígenas', 'WiFi'], 
        rating: 4.7 
      },
      { name: 'Hotel Manaure Cesar', 
        category: '3 estrellas', 
        location: 'Manaure', 
        price: '$140.000 COP/noche', 
        promo: 'Tour balneario gratis', 
        description: 'Hotel sencillo en Manaure Balcón del Cesar con acceso a ríos y paisajes serranos.', 
        image: 'https://images.trvl-media.com/lodging/3000000/2860000/2853100/2853032/42073458.jpg?impolicy=resizecrop&rw=598&ra=fit', 
        amenities: ['WiFi', 'Restaurante', 'AC', 'Parqueadero', 'Tours río'], 
        rating: 4.0 
      },
      { name: 'Hostal La Leyenda Vallenata', 
        category: 'Hostal', 
        location: 'Valledupar', 
        price: '$100.000 COP/noche',
        promo: 'Clase acordeón gratis',
        description: 'Hostal con ambiente vallenato auténtico, clases de acordeón y noches musicales.',
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/749386061.jpg?k=530a2492c77b0cce957a3062bbaa249cc9b771c4290a8b0f5a1801d0b5bd8055&o=',
        amenities: ['WiFi', 'Piscina', 'Música en vivo', 'Clases acordeón', 'Bar'],
        rating: 4.4
      }
    ],
    touristSites: [
      { name: 'Plaza Alfonso López', 
        description: 'Plaza central de Valledupar, escenario del Festival Vallenato.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/3d/43/fd/img-20170122-203842-751.jpg?w=1200&h=-1&s=1', 
        hours: 'Acceso libre', 
        price: 'Gratis', 
        duration: '1-2 horas' 
      },
      { name: 'Balneario Hurtado', 
        description: 'Balneario popular en el Río Guatapurí con aguas cristalinas.', 
        image: 'https://www.rtanoticias.com/wp-content/uploads/2021/11/20231489973_6fb7fdaecf_b.jpg', 
        hours: '8am-6pm', 
        price: '$5.000 - $10.000 COP', 
        duration: '3-4 horas' 
      }
    ]
  },

  'Córdoba': {
    name: 'Córdoba',
    region: 'Córdoba',
    description: 'San Bernardo del Viento, playas caribeñas, Ciénaga de Ayapel y cultura ganadera.',
    price: 'Desde $320.000 COP',
    image: 'https://www.triviantes.com/wp-content/uploads/2023/05/departamento-cordoba-2.jpg',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/7b/65/9b/iglesia-san-jose-y-semana.jpg?w=500&h=500&s=1',
      'https://www.triviantes.com/wp-content/uploads/2023/05/departamento-cordoba-8.jpg',
      'https://larazon.co/wp-content/uploads/2023/07/WhatsApp-Image-2023-07-08-at-12.41.31-PM.jpeg.webp'
    ],
    highlights: ['San Bernardo', 'Ciénaga Ayapel', 'Montería', 'CVS'],
    detailedInfo: {
      history: 'Córdoba es tierra de ganadería, sombrero vueltiao y el caudaloso Río Sinú que fertiliza sus valles. Montería, su capital, es ciudad pujante con el puente más largo de Colombia que cruza el Sinú, malecón renovado y fuerte economía ganadera. El sombrero vueltiao, símbolo cultural nacional, se teje artesanalmente en comunidades zenúes de Tuchín con 21 o 23 vueltas de caña flecha. San Bernardo del Viento ofrece playas caribeñas tranquilas menos conocidas que Cartagena. La Ciénaga de Ayapel es humedal vital, refugio de aves migratorias, manatíes y caimanes, donde pescadores artesanales mantienen tradiciones ancestrales. Los Volcanes de Lodo en San Antero son fenómeno geológico curioso. Lorica conserva arquitectura republicana árabe traída por inmigrantes sirio-libaneses. La gastronomía cordobesa celebra el bocachico frito, sancocho trifásico y queso costeño. Las Fiestas del San Pedro en Sahagún mezclan religión y parranda.',
      climate: 'Cálido tropical (24-34°C)',
      bestTime: 'Diciembre-abril (seco); junio-julio (Fiestas de San Pedro)',
      population: '1.8 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Córdoba Natural',
        duration: '3 días / 2 noches',
        price: '$450.000 COP',
        description: 'Descubre playas, ciénagas y cultura zenú.',
        image: 'https://www.turismodecordoba.org/archivos/2020/202004161420070000001587039607.9151.jpg',
        includes: ['Hotel', 'Alimentación', 'Tours ecológicos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'San Bernardo del Viento',
            activities: ['Playa Paso Nuevo', 'Deportes acuáticos', 'Mariscos', 'Atardecer']
          },
          {
            day: 2,
            title: 'Ciénaga de Ayapel',
            activities: ['Tour en bote', 'Avistamiento de aves', 'Pesca artesanal', 'Comunidad']
          },
          {
            day: 3,
            title: 'Tuchín Artesanal',
            activities: ['Taller sombrero vueltiao', 'Artesanías zenúes', 'Montería', 'Regreso']
          }
        ]
      },
      {
        name: 'Ciénaga de Ayapel Ecológica',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Explora el humedal más importante de Córdoba, refugio de vida silvestre.',
        image: 'https://natura.org.co/wp-content/uploads/2022/08/Juntos-por-la-conservacion-de-la-cienaga-de-Ayapel-magdalena-cauca-vive-fundacion-natura-5.png',
        includes: ['Hotel frente a ciénaga', 'Alimentación', 'Tour en bote', 'Guía naturalista', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada a Ayapel',
            activities: ['Pueblo de Ayapel', 'Tour en bote por la ciénaga', 'Avistamiento aves migratorias', 'Caño Grande', 'Puesta de sol en el agua', 'Noche pescadora']
          },
          {
            day: 2,
            title: 'Fauna y Pesca',
            activities: ['Pesca artesanal bocachico', 'Búsqueda de manatíes', 'Caimanes', 'Comunidad pescadora', 'Almuerzo pescado fresco', 'Regreso']
          }
        ]
      },
      {
        name: 'San Bernardo Playa',
        duration: '2 días / 1 noche',
        price: '$340.000 COP',
        description: 'Relájate en las playas tranquilas del Golfo de Morrosquillo, alternativa a Tolú.',
        image: 'https://www.plataforma10.com.ar/viajes/wp-content/uploads/2025/01/san-bernardo-2.webp',
        includes: ['Hotel frente al mar', 'Desayunos', 'Deportes acuáticos', 'Almuerzo pescado'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Playa',
            activities: ['Llegada San Bernardo del Viento', 'Playa Paso Nuevo', 'Jet ski y banana', 'Almuerzo mariscos', 'Paseo en lancha', 'Atardecer caribeño']
          },
          {
            day: 2,
            title: 'Playas Vírgenes',
            activities: ['Playas El Carito', 'Snorkel', 'Voleibol playero', 'Coco loco', 'Regreso']
          }
        ]
      },
      {
        name: 'Tuchín y Sombrero Vueltiao',
        duration: '1 día',
        price: '$170.000 COP',
        description: 'Conoce el pueblo zenú donde se teje el sombrero vueltiao, símbolo de Colombia.',
        image: 'https://colombiaartesanal.com.co/wp-content/uploads/MOSAICO-24-9.png',
        includes: ['Transporte', 'Guía zenú', 'Taller tejido', 'Almuerzo', 'Sombrero vueltiao'],
        itinerary: [
          {
            day: 1,
            title: 'Cultura Zenú',
            activities: ['Tuchín pueblo indígena', 'Taller artesanal caña flecha', 'Proceso 21 vueltas', 'Tejido tradicional', 'Almuerzo zenú', 'Compra sombreros auténticos', 'Museo artesanal', 'Regreso Montería']
          }
        ]
      },
      {
        name: 'Montería y Río Sinú',
        duration: '2 días / 1 noche',
        price: '$320.000 COP',
        description: 'Descubre la capital cordobesa, su malecón y el imponente puente sobre el Sinú.',
        image: 'https://colombia.travel/sites/default/files/rio-sinu.jpg',
        includes: ['Hotel centro', 'Desayunos', 'City tour', 'Paseo en bote', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Montería Urbana',
            activities: ['Puente sobre el Río Sinú', 'Malecón renovado', 'Ronda del Sinú', 'Plaza Cultural del Sinú', 'Almuerzo bocachico', 'Catedral San Jerónimo']
          },
          {
            day: 2,
            title: 'Río Sinú',
            activities: ['Paseo en bote río Sinú', 'Observación garzas', 'Balnearios naturales', 'Hacienda ganadera', 'Regreso']
          }
        ]
      },
      {
        name: 'Volcanes de Lodo San Antero',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Sumérgete en los volcanes de lodo, fenómeno geológico único con propiedades terapéuticas.',
        image: 'https://cloudfront-us-east-1.images.arcpublishing.com/semana/BI2AFXPHDBE45LSSJKJLTOIWMI.jpg',
        includes: ['Transporte', 'Entrada volcanes', 'Baño de lodo', 'Almuerzo', 'Playa'],
        itinerary: [
          {
            day: 1,
            title: 'Lodo Termal',
            activities: ['Volcanes de Lodo San Antero', 'Baño en lodo caliente', 'Propiedades dermatológicas', 'Enjuague en el mar', 'Almuerzo pescado', 'Playa de San Antero', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Bocachico', 
        type: 'Comida cordobesa', 
        priceRange: 'Desde $30.000 hasta $50.000 COP', 
        description: 'Restaurante especializado en pescado de río.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRQTfMa_OMh8TsNpBCAXhH0N14r_Vb5o0dTQ&s', 
        specialties: ['Bocachico', 'Sancocho', 'Viudo de pescado'], 
        rating: 4.5 
      },
      { name: 'La Subienda', 
        type: 'Pescados y Mariscos', 
        priceRange: 'Desde $30.000 hasta $60.000 COP', 
        description: 'Pescados del Sinú y mariscos del Caribe en Montería.', 
        image: 'https://0811fb9531.clvaw-cdnwnd.com/e86cf621edd1f52758867bdf9cdf1da2/200000031-19b9a19b9c/fachada-web.webp?ph=0811fb9531', 
        specialties: ['Bocachico frito', 'Viuda de pescado', 'Arroz de lisa'], 
        rating: 4.6 
      },
      { name: 'Donde Poncho', 
        type: 'Comida Tradicional', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Auténtica comida sinuana, económico y sabroso.', 
        image: 'https://img.restaurantguru.com/w550/h367/r3c4-DONDE-POCHO-facade.jpg', 
        specialties: ['Sancocho trifásico', 'Mote de queso', 'Mondongo'], 
        rating: 4.3 
      },
      { name: 'Parrilla El Ganadero', 
        type: 'Parrilla y Carnes', 
        priceRange: 'Desde $30.000 hasta $50.000 COP', 
        description: 'Carnes de ganadería cordobesa con suero atollabuey.', 
        image: 'https://losganaderos.pe/wp-content/uploads/elementor/thumbs/IMG_0124-2-scaled-rb8t9y4m9xfx7kpxpdlzhie974b7bxux7fo74rfhl6.jpg', 
        specialties: ['Carne asada con suero', 'Costillas', 'Chuleta'], 
        rating: 4.4 
      },
      { name: 'Ciénaga de Ayapel', 
        type: 'Pescados de Ciénaga', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Restaurante popular con pescado fresco de la ciénaga.', 
        image: 'https://natura.org.co/wp-content/uploads/2022/08/Juntos-por-la-conservacion-de-la-cienaga-de-Ayapel-magdalena-cauca-vive-fundacion-natura-1.jpg', 
        specialties: ['Cabeza de gato', 'Moncholo frito', 'Bollo limpio'], 
        rating: 4.2 
      }
    ],
    gastronomy: {
      description: 'La cocina cordobesa es canto al río Sinú, a sus ciénagas generosas y a la vida ganadera de las sabanas. El bocachico, pez escamoso plateado que remonta el Sinú en grandes cardúmenes durante la subienda, es ícono gastronómico de Córdoba: frito entero hasta crujir, en viuda (sudado), en sancocho. Las ciénagas de Ayapel, Betancí y el sistema cenagoso del Bajo Sinú proveen mojarra, moncholo, blanquillo, barbul. La ganadería extensiva en las sabanas de Montería, Sahagún, Cereté y Lorica hace del queso costeño, el suero atollabuey y la carne asada protagonistas de la mesa. El sancocho trifásico (tres carnes juntas) es orgullo local, perfectamente sazonado. La cultura sinuana celebra el río en corralejas, fiestas y comidas abundantes.',
      typicalDishes: [
        { name: 'Bocachico Frito', 
          description: 'El bocachico es pez plateado de escamas grandes que vive en el río Sinú y ciénagas, especialmente abundante durante la subienda cuando migra río arriba para desovar. Se limpia cuidadosamente quitando las vísceras pero manteniendo las escamas que al freírse quedan crujientes como chips. Se sazona con sal, ajo y limón, luego se fríe entero en aceite de girasol bien caliente hasta dorar completamente. Se sirve con arroz de coco, patacones, ensalada de repollo y tomate, y yuca cocida. La carne del bocachico es blanca, suave, con muchas espinas pequeñas que los cordobeses expertos saben sortear. Es plato de identidad, de orgullo regional, presente en todas las celebraciones.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWrYcYMyOgqLK_SnpXxF0LbTPwIrGJGnknHQ&s', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Sancocho Trifásico', 
          description: 'El sancocho más completo de la costa caribeña, que lleva tres tipos de carne en la misma olla: costilla de res, costilla de cerdo y gallina criolla, todas cocinadas juntas con yuca, ñame, plátano verde, mazorca de maíz tierno, cebolla larga, ajo, cilantro cimarrón y color. Cada carne aporta su sabor único al caldo que se vuelve profundo, complejo, aromático, de color dorado intenso. Se cocina en olla grande sobre fogón durante horas hasta que las carnes están tiernas y las viandas suaves. Se sirve humeante con arroz blanco, aguacate, limón y ají. Es sancocho de celebración, de domingo, de reuniones familiares grandes en Montería y pueblos del Sinú.', 
          image: 'https://cdn.colombia.com/gastronomia/2017/01/05/sancocho-trifasico-3123-1.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Viuda de Bocachico', 
          description: 'Bocachico sudado en caldo aromático de cebolla, tomate, ají dulce, cilantro cimarrón y yuca. A diferencia del bocachico frito, aquí el pescado se cocina suavemente en líquido, resultando en carne más jugosa y un caldo sabroso. La yuca se cocina junto al pescado hasta estar blanda, absorbiendo los sabores. El nombre "viuda" hace referencia a que el pescado va solo, sin otras carnes acompañantes. Se sirve en plato hondo con el caldo, arroz blanco aparte, patacón y limón. Es preparación más ligera que el frito, preferida para almuerzos de semana cuando se quiere algo reconfortante pero no tan contundente.', 
          image: 'https://930f50cdd3.cbaul-cdnwnd.com/59285aa464199812c59f9d27c76c0cff/200000028-88aa589a37/ibague-capaz.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Mote de Queso', 
          description: 'Sopa espesa y cremosa hecha con ñame blanco cocido y majado hasta deshacerse parcialmente en el caldo, creando textura aterciopelada. Se sofríe cebolla, ajo, tomate y pimentón, se agrega el ñame rallado o en trozos con caldo o leche, se cocina revolviendo hasta espesar. Al final se agrega queso costeño en cubitos que se funde parcialmente. Algunas versiones llevan también suero costeño que le da acidez característica. Se sirve caliente como sopa de entrada o plato principal con arroz blanco. Es plato de herencia africana, cremoso, reconfortante, perfecto para el calor costeño donde paradójicamente se prefieren sopas calientes.', 
          image: 'https://i0.wp.com/foodandwineespanol.com/wp-content/uploads/2025/03/image.png?fit=1200%2C800&ssl=1', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Mondongo Sinuano', 
          description: 'Sopa contundente hecha con panza de res (mondongo) limpiada meticulosamente, cortada en tiras, cocinada lentamente con pata de res, garbanzos, yuca, plátano verde, mazorca, zanahoria, papa, cebolla, ajo y especias secretas que varían en cada familia. El mondongo se cocina durante horas hasta quedar tierno, y el caldo adquiere textura gelatinosa por el colágeno de la pata. Se sirve bien caliente con arroz blanco, aguacate, limón y ají picante. Es plato de domingo, de resaca, de días de mercado en Montería. Hay quienes le agregan un toque de leche de coco al final, fusión sinuana única.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/22/mondongo-o-sopa-de-callo-1459.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Carne Asada Cordobesa con Suero', 
          description: 'Carne de res (generalmente sobrebarriga o punta de anca) cortada en filetes, adobada con naranja agria, ajo, comino, sal y pimienta, asada sobre parrilla o plancha bien caliente hasta quedar con marcas de la parrilla y centro jugoso. Se sirve con yuca cocida, plátano maduro frito, arepa de maíz, ensalada y, lo más importante, suero costeño atollabuey (suero espeso, casi sólido) para untar sobre la carne. El contraste entre la carne caliente ahumada y el suero frío ácido es característico de la gastronomía cordobesa. Se acompaña con arepa de huevo y bollo de mazorca.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEgichhMZAwqKTohI8UY-MNOi5UBZtR3jB7Q&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Arroz de Lisa', 
          description: 'Arroz cocinado con lisa, pez de río del Sinú de carne grasa y sabrosa. La lisa se limpia, se corta en trozos, se sofríe con cebolla, ajo, tomate, pimentón y cilantro, luego se agrega el arroz y caldo de pescado, cocinando hasta que el arroz absorbe los líquidos y queda suelto, impregnado del sabor intenso de la lisa. Algunas versiones llevan leche de coco que suaviza el sabor fuerte del pescado. Se sirve con patacones, aguacate, ensalada y limón. La lisa es pescado grasoso que polariza opiniones, pero en Córdoba es apreciado por su sabor distintivo, especialmente durante la subienda cuando está en su punto ideal.', 
          image: 'https://imagenes2.eltiempo.com/files/og_thumbnail/uploads/2024/02/07/65c3b279cbb14.png', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Cabeza de Gato Frita', 
          description: 'Cabeza de gato es bagre grande de río que puede pesar varios kilos, de cabeza desproporcionadamente grande (de ahí el nombre). Se corta en rodajas gruesas, se adoba con sal, ajo y limón, se enharina ligeramente y se fríe en aceite caliente hasta quedar dorado y crujiente. La carne es blanca, firme, con menos espinas que el bocachico. Se sirve con arroz de coco, patacones, yuca frita y ensalada. Es pescado apreciado en Lorica, San Bernardo del Viento y pueblos ribereños del Sinú, donde los pescadores salen en la madrugada a capturarlo con atarraya o anzuelo.', 
          image: 'https://media-cdn.tripadvisor.com/media/photo-s/1f/ee/bd/5b/cabeza-de-gato-platano.jpg', 
          price: '$28.000 - $45.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Suero Costeño Atollabuey',
          description: 'Suero espeso de leche fermentada, casi sólido, típico de Córdoba. Se puede beber o usar como condimento. Sabor ácido refrescante, tradición ganadera de las sabanas.',
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWatVVl6qluz15bRYYJReKKv3ToT_NMnO2vZcXDByPh4o7b8iXgv5JoKaH-AKgickn_oEVxMPzAyuRvaZmbZVCPRx3810PKcs2pQHAYytIEnKkNyQ4oXgwkyo-jaWzRTFY3wJdcs03S4F6_l3uL3Jom8aXi8omkLxvTqdGQ7AsyMHlVT-FgjZJzem2bKg/s16000/SUERO%20COSTE%C3%91O.jpg',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Chicha de Maíz Sinuana',
          description: 'Bebida fermentada de maíz con panela, tradición zenú. Ligeramente alcohólica, se consume en fiestas y celebraciones del Sinú.',
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/02/Receta-de-Chicha-de-Maiz.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Biche de Coco',
          description: 'Aguardiente artesanal de caña mezclado con agua de coco y pulpa. Bebida refrescante y fuerte, típica de la costa cordobesa.',
          image: 'https://www.cosasdesalud.es/wp-content/uploads/sites/8/2017/06/agua-de-coco.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Jugo de Corozo',
          description: 'Jugo de corozo (fruta silvestre de palma) con agua y azúcar. Color naranja intenso, sabor tropical único. Refrescante en el calor de Montería.',
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/11/Receta-de-Jugo-de-Corozo.jpg',
          price: '$2.500 - $4.500 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida de arroz fermentado con panela, canela y clavos. Cremosa y refrescante, se vende en mercados y plazas de Córdoba.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/03/masato-1614.gif',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo fresco de caña de azúcar. Energizante natural, muy dulce. Se sirve frío con limón en los balnearios del Sinú.',
          image: 'https://notiapure.com.ve/wp-content/uploads/2023/09/nta-bebida-tipica-apure-guarapo-de-cana-2.png',
          price: '$2.000 - $3.500 COP'
        }
      ],
      desserts: [
        {
          name: 'Enyucado Cordobés',
          description: 'Dulce horneado de yuca rallada con coco, queso costeño, anís y panela. Textura densa, sabor tropical. Postre tradicional de las sabanas de Córdoba.',
          image: 'https://cdn.colombia.com/gastronomia/2011/07/25/enyucado-1464.jpg ',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Dulce de Papaya Verde',
          description: 'Papaya verde cortada en tiras y cocida en almíbar de panela con canela y clavo. Textura carnosa, muy dulce. Tradición familiar cordobesa.',
          image: 'https://recetas.encolombia.com/wp-content/uploads/2021/09/dulce-de-papaya-verde-postre.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Cocadas Blancas',
          description: 'Dulce de coco rallado cocido con azúcar hasta quedar cremoso. Se moldean en bolas, textura suave. Postre clásico del Caribe colombiano.',
          image: 'https://tse1.explicit.bing.net/th/id/OIP.3Bk9r-DOeZA1pZh2uvUL6QHaFi?rs=1&pid=ImgDetMain&o=7&rm=3',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Dulce de Icaco',
          description: 'Icaco (fruta tropical) cocido en almíbar de panela. Sabor dulce intenso, textura gelatinosa. Típico de Córdoba y la costa Caribe.',
          image: 'https://images.hive.blog/DQmauJ5n3dX6bcDofXnUPfttnSHUyjvpfDJLusAWu2msU2F/photo_2020-06-22_18-23-00.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Torta de Ñame',
          description: 'Torta dulce de ñame rallado con coco, pasas, canela y panela. Horneada hasta dorar. Postre casero de las familias cordobesas.',
          image: 'https://comopreparar.co/wp-content/uploads/2024/04/Genera-una-imagen-la-receta-colombiana-de-la-delic.jpg',
          price: '$10.000 - $18.000 COP'
        },
        {
          name: 'Dulce de Batata',
          description: 'Batata cocida y majada con panela, canela y clavos. Se moldea en bloques o bolas. Dulce tradicional de Montería y Sahagún.',
          image: 'https://assets.elgourmet.com/wp-content/uploads/2023/09/UO_EPISODICAS_DULCE_DE_BATATA-4.jpg',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel San Jerónimo', 
        category: '4 estrellas', 
        location: 'Montería', 
        price: '$180.000 COP/noche', 
        promo: 'Vista al Sinú', 
        description: 'Hotel moderno frente al Río Sinú.', 
        image: 'https://images.trvl-media.com/lodging/6000000/5490000/5484400/5484347/1ed52577.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Gimnasio'], 
        rating: 4.4 
      },
      { name: 'Hotel Movich Montería', 
        category: '5 estrellas', 
        location: 'Montería', 
        price: '$320.000 COP/noche', 
        promo: 'Desayuno costeño + spa', 
        description: 'El hotel más completo de Montería frente al Malecón del Sinú.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/af/3f/bf/movich-hotel-pereira.jpg?w=700&h=-1&s=1', 
        amenities: ['Piscina', 'Spa', 'Restaurante', 'Bar', 'Vista Sinú', 'WiFi'], 
        rating: 4.7 
      },
      { name: 'Hotel Nutibara Montería', 
        category: '3 estrellas', 
        location: 'Montería', 
        price: '$150.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Hotel clásico de Montería con buena ubicación y servicio familiar.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/01/01/b2/ab/the-hotel.jpg', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Posada Lorica Río Sinú', 
        category: 'Boutique', 
        location: 'Lorica', 
        price: '$180.000 COP/noche', 
        promo: 'Tour arquitectura árabe', 
        description: 'Posada en Lorica, pueblo de inmigrantes sirio-libaneses con arquitectura republicana única.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/20/d2/5c/c7/caption.jpg?w=1100&h=1100&s=1', 
        amenities: ['Patio colonial', 'WiFi', 'Desayuno', 'Tour arquitectura', 'Embarcadero'], 
        rating: 4.5 
      },
      { name: 'Hotel Tierralta Naturaleza', 
        category: 'Lodge', 
        location: 'Tierralta', 
        price: '$170.000 COP/noche', 
        promo: 'Tour Ciénaga de Ayapel', 
        description: 'Lodge en Tierralta, puerta de entrada al Nudo de Paramillo y la ciénaga.', 
        image: 'https://hotelesbeijing.com.co/wp-content/uploads/hotel-al-natural.avif', 
        amenities: ['Restaurante', 'WiFi', 'Tours naturaleza', 'Piscina', 'Guías'], 
        rating: 4.1 
      },
      { name: 'Hostal Vueltiao Córdoba', 
        category: 'Hostal', 
        location: 'Montería', 
        price: '$100.000 COP/noche', 
        promo: 'Sombrero vueltiao de regalo', 
        description: 'Hostal artesanal con museo del sombrero vueltiao y artesanías zenúes.', 
        image:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/24/53/e6/caption.jpg?w=900&h=500&s=1', 
        amenities: ['WiFi', 'Piscina', 'Artesanías', 'Bar', 'Tours Tuchín'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      { name: 'Ciénaga de Ayapel', 
        description: 'Humedal de importancia internacional con biodiversidad única.', 
        image: 'https://natura.org.co/wp-content/uploads/2022/08/Juntos-por-la-conservacion-de-la-cienaga-de-Ayapel-magdalena-cauca-vive-fundacion-natura-5.png', 
        hours: 'Tours diurnos', 
        price: 'Tour $40.000 - $60.000 COP', 
        duration: '4-5 horas' 
      },
      { name: 'San Bernardo del Viento', 
        description: 'Playas caribeñas tranquilas y auténticas del Golfo de Morrosquillo.', 
        image: 'https://imagenes2.eltiempo.com/files/og_thumbnail/uploads/2026/02/03/698224a0c3b57.jpeg', 
        hours: 'Acceso libre', 
        price: 'Gratis', 
        duration: 'Día completo' 
      }
    ]
  },

  'Sucre': {
    name: 'Sucre',
    region: 'Sucre',
    description: 'Golfo de Morrosquillo, Tolú, islas paradisíacas y gastronomía costeña.',
    price: 'Desde $380.000 COP',
    image: 'https://tse2.mm.bing.net/th/id/OIP.cjak40la353BAsVfOT0zsgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/5f/f8/b9/isla-mucura.jpg?w=500&h=400&s=1',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS1W8FjNeYjYOXqkFt0xcnPo41ZWi33RLvoQ&s',
      'https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0b/48/3a/d4/topo.jpg'
    ],
    highlights: ['Tolú', 'Islas de San Bernardo', 'Morroa', 'Playas'],
    detailedInfo: {
      history: 'Sucre es la puerta del Golfo de Morrosquillo, un paraíso de playas cálidas, islas de ensueño y mar turquesa que enamora a miles de colombianos cada año. Santiago de Tolú es el puerto principal, punto de partida hacia las Islas de San Bernardo, archipiélago de 10 islas con Múcura, Santa Cruz del Islote (la isla más densamente poblada del mundo), Tintipán y Palma. Coveñas ofrece playas extensas y atardeceres memorables. Sincelejo, la capital, es ciudad ganadera famosa por las corralejas en enero, fiestas taurinas populares con música de banda. Morroa produce las mejores hamacas de Colombia, tejidas artesanalmente. La gastronomía sucreña celebra el mote de queso, los butifarras, el bollo limpio y los mariscos frescos. Toluviejo conserva arquitectura colonial. La Ciénaga de la Caimanera es refugio de fauna. El folclor incluye cumbia, porro y fandango. Sucre es Colombia caribeña auténtica, menos turística que Cartagena pero igualmente hermosa.',
      climate: 'Cálido (26-34°C), brisa marina constante',
      bestTime: 'Diciembre-abril (seco, alta temporada); mayo-noviembre (más económico)',
      population: '900.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Islas de San Bernardo',
        duration: '3 días / 2 noches',
        price: '$520.000 COP',
        description: 'Explora el paraíso insular del Golfo de Morrosquillo.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbe88_Gk6pRRSwehKUOa5-CnUdhXT33ohB_w&s',
        includes: ['Hotel en isla', 'Alimentación completa', 'Tours', 'Snorkel', 'Transporte marítimo'],
        itinerary: [
          {
            day: 1,
            title: 'Tolú - Múcura',
            activities: ['Salida desde Tolú', 'Isla Múcura', 'Playa y snorkel', 'Acuario natural', 'Alojamiento']
          },
          {
            day: 2,
            title: 'Isla Palma - Tintipán',
            activities: ['Isla Palma', 'Playa virgen', 'Isla Tintipán', 'Kayak', 'Atardecer']
          },
          {
            day: 3,
            title: 'Santa Cruz del Islote',
            activities: ['Isla más poblada del mundo', 'Comunidad', 'Artesanías', 'Regreso Tolú']
          }
        ]
      },
      {
        name: 'Tolú y Coveñas Playa',
        duration: '3 días / 2 noches',
        price: '$420.000 COP',
        description: 'Disfruta las playas más populares del Golfo de Morrosquillo, sol y mar caribeño.',
        image: 'https://cdn.colombia.com/images/v2/turismo/sitios-turisticos/tolu/Mar-Caribe-en-tolu-Covenas-en-Colombia-800.webp',
        includes: ['Hotel frente al mar', 'Desayunos', 'Paseos en lancha', 'Deportes acuáticos'],
        itinerary: [
          {
            day: 1,
            title: 'Tolú',
            activities: ['Llegada Santiago de Tolú', 'Playa principal', 'Muelle turístico', 'Jet ski', 'Almuerzo mariscos', 'Atardecer en el mar']
          },
          {
            day: 2,
            title: 'Coveñas',
            activities: ['Traslado Coveñas', 'Playas extensas', 'Paseo en banana', 'Voleibol playero', 'Discotecas nocturnas']
          },
          {
            day: 3,
            title: 'Isla del Encanto',
            activities: ['Paseo Isla del Encanto', 'Snorkel', 'Playa privada', 'Regreso']
          }
        ]
      },
      {
        name: 'Isla Múcura Premium',
        duration: '2 días / 1 noche',
        price: '$680.000 COP',
        description: 'Escápate a la isla más hermosa de San Bernardo, aguas cristalinas y arrecifes.',
        image: 'https://images.trvl-media.com/lodging/24000000/23690000/23686900/23686836/39ee19a0.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
        includes: ['Hotel boutique isla', 'All inclusive', 'Snorkel guiado', 'Kayak', 'Transporte marítimo'],
        itinerary: [
          {
            day: 1,
            title: 'Paraíso Múcura',
            activities: ['Lancha rápida desde Tolú', 'Check-in hotel isla', 'Snorkel en arrecife', 'Kayak transparente', 'Almuerzo langosta', 'Playa privada', 'Atardecer caribeño']
          },
          {
            day: 2,
            title: 'Acuario Natural',
            activities: ['Acuario natural (piscina natural)', 'Estrellas de mar', 'Peces tropicales', 'Último baño', 'Regreso Tolú']
          }
        ]
      },
      {
        name: 'Morroa Hamacas Artesanales',
        duration: '1 día',
        price: '$150.000 COP',
        description: 'Visita el pueblo de las hamacas, las mejores de Colombia tejidas a mano.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr671IO4J0QzvPX0Jqfc1N7v6qd9v5L5yyOA&s',
        includes: ['Transporte', 'Guía artesanal', 'Taller tejido', 'Almuerzo', 'Hamaca pequeña'],
        itinerary: [
          {
            day: 1,
            title: 'Pueblo Hamaquero',
            activities: ['Morroa pueblo tradicional', 'Talleres familiares', 'Proceso tejido hamaca', 'Técnicas ancestrales', 'Almuerzo mote de queso', 'Compra hamacas auténticas', 'Regreso Sincelejo']
          }
        ]
      },
      {
        name: 'Santa Cruz del Islote Cultural',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Conoce la isla más densamente poblada del mundo, comunidad única sobre el mar.',
        image: 'https://aventureros360.com.co/wp-content/uploads/2025/03/Santa-Cruz-del-Islote-viajar-a-colombia-aventureros-360-4-.jpg',
        includes: ['Transporte marítimo', 'Guía comunitario', 'Tour isla', 'Almuerzo pescado', 'Snorkel'],
        itinerary: [
          {
            day: 1,
            title: 'Isla Superpoblada',
            activities: ['Salida Tolú', 'Llegada Santa Cruz del Islote', 'Recorrido comunidad (1 hectárea, 1200 habitantes)', 'Casa de huéspedes', 'Historias locales', 'Almuerzo comunitario', 'Snorkel alrededores', 'Regreso']
          }
        ]
      },
      {
        name: 'Sincelejo y Corralejas',
        duration: '2 días / 1 noche',
        price: '$380.000 COP',
        description: 'Vive la capital sucreña y su tradición taurina en las famosas corralejas de enero.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaWvA6iyQ-HMtBwZ4jFBcc-Oh-Tz0CSYcV_g&s',
        includes: ['Hotel centro', 'Desayunos', 'Entrada corralejas', 'City tour', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Sincelejo',
            activities: ['Plaza de Majagual', 'Catedral San Francisco de Asís', 'Mercado público', 'Almuerzo butifarra', 'Corralejas (si es enero)', 'Noche festiva']
          },
          {
            day: 2,
            title: 'Ganadería',
            activities: ['Finca ganadera', 'Cultura costeña', 'Queso costeño artesanal', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Donde Chucho', 
        type: 'Mariscos', 
        priceRange: 'Desde $30.000 hasta $60.000 COP', 
        description: 'Restaurante de mariscos tradicionales en Tolú.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcZmDjYBNSRZHSsF1ojmijSvgvAjAiRIZJbQ&s', 
        specialties: ['Cazuela de mariscos', 'Arroz con chipi-chipi', 'Pargo frito'], 
        rating: 4.6 
      },
      { name: 'El Muelle de Tolú', 
        type: 'Pescados y Mariscos', 
        priceRange: 'Desde $30.000 hasta $60.000 COP', 
        description: 'Restaurante frente al mar con pescado fresco del día.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/98/43/bc/orla-de-tolu.jpg?w=900&h=500&s=1', 
        specialties: ['Pargo frito', 'Viudo de pescado', 'Arroz de coco'], 
        rating: 4.5 
      },
      { name: 'Butifarras Don Pedro', 
        type: 'Comida Típica', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Especialista en butifarras asadas y mote de queso.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaKEXLIt5_qPABw1nnuD2jGy9Dp1Mn8XVEFQ&s', 
        specialties: ['Butifarras', 'Mote de queso', 'Bollo limpio'], 
        rating: 4.4 
      },
      { name: 'La Terraza del Golfo', 
        type: 'Cocina Caribeña', 
        priceRange: 'Desde $30.000 hasta $60.000 COP', 
        description: 'Cocina costeña con vista al mar en Coveñas.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/442691710.jpg?k=b9fc660fb5fb2c4696388b44629fbfc0d08f19f8c8c6f3a7fa050020ffed4bbb&o=&hp=1', 
        specialties: ['Cazuela de mariscos', 'Tití cangrejo', 'Pargo'], 
        rating: 4.7 
      },
      { name: 'El Rincón Sucreño', 
        type: 'Comida Popular', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Comida casera sucreña en el centro de Sincelejo.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI8Xz8ALjxn-15h8esz2bYH7tAzCoVp8My-Q&s', 
        specialties: ['Mote de queso', 'Sancocho de guandú', 'Arroz de chipi-chipi'], 
        rating: 4.3 
      }
    ],
    gastronomy: {
      description: 'La cocina sucreña es fiesta de mar y tierra en el Golfo de Morrosquillo. Sincelejo, capital ganadera, y los pueblos costeros de Tolú, Coveñas, San Onofre celebran la abundancia del Caribe en cazuelas de mariscos, arroces de chipi-chipi, pescados fritos. El mote de queso, sopa cremosa de ñame y queso costeño, es emblema regional que comparten con Cartagena pero que aquí preparan con orgullo particular. Las butifarras, embutidos de cerdo y especias, se asan en las esquinas perfumando las calles. Los quesos costeños, sueros y cuajadas son producto de la ganadería próspera de las sabanas. Las Islas de San Bernardo proveen langosta, caracol, pargo, sierra. Es cocina de playa, de corralejas, de fiestas patronales donde la música y la comida nunca faltan.',
      typicalDishes: [
        { name: 'Mote de Queso Sucreño', 
          description: 'Sopa espesa y cremosa que es orgullo gastronómico del Golfo de Morrosquillo. Se prepara con ñame blanco pelado, rallado o cortado en trozos pequeños, cocinado en agua o leche hasta deshacerse parcialmente y espesar el líquido naturalmente. Se hace un sofrito de cebolla, ajo, tomate y pimentón, se agrega el ñame y se cocina revolviendo constantemente hasta alcanzar textura aterciopelada. Al final se agregan cubitos generosos de queso costeño fresco que se funden parcialmente, y a veces un chorrito de suero costeño para acidez. Se sirve caliente con arroz blanco o solo, acompañado de patacón. Es plato de herencia africana, reconfortante, perfecto para cualquier hora del día.', 
          image: 'https://salsasaderezos.com/cdn/shop/articles/Receta-Mote-de-queso-Aderezos-S_1f90647f-87e6-4388-b164-aef93c19ddb9_1200x1200.jpg?v=1740493242', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Cazuela de Mariscos del Golfo', 
          description: 'Cazuela generosa donde se cocinan camarones, langostinos, calamares, pulpo, almejas, chipi-chipi (molusco pequeño) y pescado en salsa de leche de coco, cebolla, ajo, pimentón, tomate, cilantro cimarrón y especias. Los mariscos se agregan en orden según su tiempo de cocción: primero pulpo y calamar, luego pescado, al final camarones y moluscos. El coco le da cremosidad y dulzor que equilibra la sal del mar. Se sirve en la misma cazuela de barro humeante, con arroz de coco, patacones y tajadas de limón. Es plato festivo de domingos en Tolú, Coveñas y San Bernardo, donde los restaurantes frente al mar lo preparan con lo más fresco de la pesca del día.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaK78GjiF9rjXAEr_nKwPbKXTQjy0RCAxb8w&s', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Butifarra Soledeña (Sucreña)', 
          description: 'Embutido artesanal hecho con carne de cerdo molida mezclada con cebolla larga picada muy fina, ajo, comino, pimienta, sal y a veces un toque de limón, todo embutido en tripa natural delgada formando chorizos cortos. Se atan en pares y se cuecen en agua hirviendo. Para servir, se asan sobre parrilla o plancha hasta quedar doradas y crujientes por fuera, jugosas por dentro. Se acompañan con bollo de yuca o limpio, suero costeño y limón. Son vendidas en esquinas de Sincelejo y pueblos sucreños desde la tarde, asadas al carbón, perfumando el aire. Son herencia de la matanza tradicional de cerdos, donde se aprovecha toda la carne.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMam1AxQEW8xbzRsKo1_1DnrJiIEyIRmBoYw&s', 
          price: '$8.000 - $15.000 COP por par' 
        },
        { name: 'Arroz de Chipi-Chipi', 
          description: 'Arroz cocinado con chipi-chipi, molusco diminuto que vive en la arena de las playas del Golfo de Morrosquillo. Se recolectan en la madrugada durante marea baja, se lavan múltiples veces para quitarles la arena, se cocinan hasta que abren y sueltan su jugo salado. Este caldo de chipi-chipi se usa para cocinar el arroz junto con sofrito de cebolla, ajo, pimentón, tomate y cilantro. Los chipi-chipis se agregan al final con sus conchas. El resultado es arroz suelto, impregnado de sabor a mar, cada grano brillante. Se sirve con patacones, aguacate y limón. Es plato típico de Tolú y San Onofre, donde el chipi-chipi abunda.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiOxaFfH2oxSHrlQlQSNNVmj5RMjz722s5cg&s', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Pargo Frito Entero', 
          description: 'Pargo rojo fresco pescado en el Golfo, limpiado pero dejado entero con cabeza y cola, sazonado generosamente con sal, ajo, comino y limón, luego frito en aceite de girasol bien caliente en sartén grande o freidora hasta quedar dorado, crujiente por fuera y jugoso por dentro. La piel queda como papel crocante. Se sirve sobre plato grande con arroz de coco, patacones, ensalada de repollo, tomate y aguacate, yuca frita y ají. Es plato emblemático de los restaurantes frente al mar en Coveñas, donde se elige el pargo directo de la vitrina refrigerada y se fríe al momento. Se come con las manos, disfrutando cada pedazo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp07PxpMjDH0S2eTKNJqtWWH548mlpFJKWNQ&s', 
          price: '$40.000 - $65.000 COP' 
        },
        { name: 'Sancocho de Guandú con Bocachico', 
          description: 'Sopa contundente que combina guandú (frijol verde caribeño) con bocachico de río, yuca, ñame, plátano verde, mazorca y cilantro cimarrón. El guandú se cocina hasta estar tierno, soltando almidón que espesa el caldo naturalmente. El bocachico aporta sabor de río. Es fusión entre la tradición ribereña del Bajo Cauca Sucreño y la costa caribeña. Se sirve bien caliente con arroz blanco, aguacate, limón y ají picante. Es plato de domingo en pueblos como Majagual y Guaranda, donde los ríos se encuentran con la cultura costera, creando gastronomía híbrida única.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2022/12/Sancocho-de-Bocachico-receta-colombiana.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Arroz con Coco y Tití Cangrejo', 
          description: 'Arroz cocinado en leche de coco hasta quedar brillante y suelto, servido con tití (cangrejo azul pequeño) guisado en salsa de cebolla, tomate, ajo y cilantro. Los cangrejos tití se capturan en manglares y ciénagas, se limpian y se guisan enteros con su caparazón. La costumbre es chupar la salsa del caparazón y extraer la poca carne con paciencia. El arroz de coco es base perfecta para este plato laborioso pero delicioso. Se sirve con patacones y limón. Es plato que requiere tiempo para comer, perfecto para sobremesas largas en Tolú, donde el tiempo transcurre lento junto al mar.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQQJB3YsQr92AVaeYNzwoMywiZFx-cZw5PzA&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Viudo de Pescado Sucreño', 
          description: 'Pescado (pargo, sierra o róbalo) cocinado en caldo con yuca, plátano verde, cebolla, tomate, ají dulce y cilantro, sin leche de coco (de ahí "viudo", sin acompañamiento de coco). El pescado se cocina entero o en trozos grandes, soltando su sabor al caldo que se espesa con la yuca que se deshace. Se sirve en plato hondo con el caldo, acompañado de arroz blanco y limón. Es versión más sencilla y casera que la cazuela de mariscos, plato de diario en las casas sucreñas donde el pescado fresco nunca falta. Cada familia tiene su receta con los vegetales de temporada disponibles.', 
          image: 'https://i.ytimg.com/vi/KMyWQ52-Jk8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCjTA_LGNLjSJHkT50dxLWYBFx9HQ', 
          price: '$18.000 - $32.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Agua de Coco Natural',
          description: 'Agua fresca directamente del coco verde, refrescante y hidratante. Se vende en las playas de Tolú y Coveñas, servida fría con pajilla.',
          image: 'https://adecoco.co/cdn/shop/files/aguadecoco.jpg?v=1773092521&width=3840',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Jugo de Corozo con Leche',
          description: 'Bebida cremosa de corozo (fruta de palma) con leche y azúcar. Color naranja, sabor tropical único. Típica del Caribe colombiano.',
          image: 'https://img-global.cpcdn.com/steps/92090f38968b5f56/400x400cq80/photo.jpg',
          price: '$3.000 - $5.000 COP'
        },
        {
          name: 'Chicha de Maíz Sucreña',
          description: 'Bebida fermentada de maíz con panela, ligeramente alcohólica. Tradición de las fiestas y corralejas de Sincelejo.',
          image: 'https://i.ytimg.com/vi/zHLK97AiHDA/maxresdefault.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Limonada de Coco',
          description: 'Mezcla refrescante de limonada con leche de coco. Perfecta para el calor del Golfo de Morrosquillo, se sirve bien fría.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTNj8meCql0AutKYPVDV2lRx95VGxDeLO3oA&s',
          price: '$3.000 - $5.000 COP'
        },
        {
          name: 'Biche Artesanal',
          description: 'Aguardiente artesanal de caña de azúcar. Fuerte y puro, se consume en fiestas y celebraciones populares de Sucre.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQjC8M-PGgfclmEY4ujqn-c_wRoOXJk5S-rw&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida de arroz fermentado con panela, canela y clavos. Cremosa y refrescante, se vende en mercados y plazas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh7wqgiiGezHmRX81M693GqlLuuZj-Ed-BBw&s',
          price: '$2.000 - $4.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cocadas Blancas de Tolú',
          description: 'Dulce de coco rallado cocido con azúcar hasta cremoso. Moldeadas en bolas, textura suave. Especialidad de Tolú y el Golfo de Morrosquillo.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrMk9R-51HQdfM4pi3KgN1ElgL2wvN0oH8Ew&s',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Dulce de Icaco',
          description: 'Icaco (fruta tropical) cocido en almíbar de panela. Sabor dulce intenso, textura gelatinosa. Postre tradicional sucreño.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy84SketmqZJk5YUDBrP26vKiI8WKpEnDS9A&s',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Enyucado con Anís',
          description: 'Dulce horneado de yuca rallada, coco, queso costeño y anís. Textura densa, aroma especiado. Postre casero de Sucre.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKCAYLWidS7ZgY-KrvAVa5dFpWF4c7p-I-ng&s',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Dulce de Papaya Verde',
          description: 'Papaya verde en almíbar de panela con canela. Textura carnosa, muy dulce. Tradición de las familias sucreñas.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvLgf2TvM1mz8nBDAK74R_bZ5o8xlsrHqVrQ&s',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Caballitos de Coco',
          description: 'Dulce de panela con coco rallado moldeado en palitos. Textura dura, sabor intenso a coco y panela.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYLyqQBejlFcD0Pq5HfRFzvaFPE8mKI8LBLg&s',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Dulce de Batata con Coco',
          description: 'Batata cocida con coco rallado, panela y especias. Se moldea en bloques. Postre tradicional del Caribe.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zNPs23RHrMWr5DW5eC1alW3AnwxKozEdxA&s',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Punta Diamante', 
        category: 'Resort', 
        location: 'Tolú', 
        price: '$280.000 COP/noche', 
        promo: 'Todo incluido disponible', 
        description: 'Resort frente al mar en Tolú.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/7e/20/7e/caption.jpg?w=900&h=500&s=1', 
        amenities: ['Playa privada', 'Piscina', 'Restaurante', 'WiFi'], 
        rating: 4.3 
      },
      { name: 'Hotel Múcura Island', 
        category: 'Resort', 
        location: 'Isla Múcura', 
        price: '$450.000 COP/noche', 
        promo: 'Todo incluido isleño', 
        description: 'Resort de playa en la isla Múcura con aguas turquesas del Golfo de Morrosquillo.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIOVOcatS4gTK3KixAWsPWUR2N0FIIx2N3-g&s', 
        amenities: ['Playa privada', 'Snorkel', 'Restaurante', 'Kayak', 'Bar', 'WiFi'], 
        rating: 4.7 
      },
      { name: 'Hotel Las Velas Coveñas', 
        category: '3 estrellas', 
        location: 'Coveñas', 
        price: '$200.000 COP/noche', 
        promo: 'Desayuno + sombrilla playa', 
        description: 'Hotel frente al mar en Coveñas con acceso directo a las playas del Golfo.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFizxmOHWvDz_NmpzwOUIfwlINfb3NgQZDpQ&s', 
        amenities: ['Playa', 'Piscina', 'Restaurante', 'WiFi', 'AC'], 
        rating: 4.2 
      },
      { name: 'Hotel Ejecutivo Sincelejo', 
        category: '4 estrellas', 
        location: 'Sincelejo', 
        price: '$180.000 COP/noche', 
        promo: 'Desayuno costeño', 
        description: 'Hotel moderno en la capital de Sucre, punto de partida para Tolú y las islas.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/332000951.jpg?k=6e9dfe5f909f6d77f50ba7dfbb3864f9f83d41f4bb5302a419aacb331dd5b536&o=', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Gimnasio', 'AC', 'Parqueadero'], 
        rating: 4.4 
      },
      { name: 'Posada Mompox Sucre', 
        category: 'Boutique', 
        location: 'Mompox', 
        price: '$210.000 COP/noche', 
        promo: 'Tour colonial Mompox', 
        description: 'Posada en la ciudad fantasma orillera, joya colonial del Magdalena.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/f2/61/d8/town-of-mompox-as-seen.jpg?w=900&h=500&s=1', 
        amenities: ['Patio colonial', 'WiFi', 'Desayuno', 'Tour orfebrería', 'Bar'], 
        rating: 4.6 
      },
      { name: 'Hostal Golfo Morrosquillo', 
        category: 'Hostal', 
        location: 'Tolú', 
        price: '$110.000 COP/noche', 
        promo: 'Tour Islas San Bernardo', 
        description: 'Hostal económico con embarcadero propio en Tolú, punto de salida a las islas.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBcxlDyRO8xpJZqWk_bm-xgnt45IMV5bKT0A&s', 
        amenities: ['WiFi', 'Piscina', 'Embarcadero', 'Tours islas', 'Hamacas'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Islas de San Bernardo', 
        description: 'Archipiélago paradisíaco con aguas cristalinas y playas de ensueño.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsWSK2J2hF-2tRF9JctLCimOQZbZvAL77xgw&s', 
        hours: 'Tours desde 7am', 
        price: 'Tour $80.000 - $150.000 COP', 
        duration: 'Día completo' 
      },
      { name: 'Coveñas', 
        description: 'Playas extensas con arena blanca y mar cálido del Caribe.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8uccCKzwhY_a4dWor35CLMdaop-xXEAaPQg&s', 
        hours: 'Acceso libre', 
        price: 'Gratis', 
        duration: '4-6 horas' 
      }
    ]
  },

  'Cundinamarca': {
    name: 'Cundinamarca',
    region: 'Cundinamarca',
    description: 'Laguna de Guatavita, Catedral de Sal de Zipaquirá, pueblos coloniales y páramos.',
    price: 'Desde $280.000 COP',
    image: 'https://th.bing.com/th/id/R.961760d465800bad0f626d02331e1f72?rik=hKrPLcfPijYsHA&pid=ImgRaw&r=0',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/16/f5/03/cascada-de-nemosten-en.jpg?w=1200&h=700&s=1',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxdIcdyJRR1OoXUN_rGvr71JHOkFsvo-WYXw&s',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/cc/b2/8f/catedral-de-sal-de-zipaquira.jpg?w=500&h=500&s=1'
    ],
    highlights: ['Catedral de Sal', 'Guatavita', 'Chía', 'Páramo Sumapaz'],
    detailedInfo: {
      history: 'Cundinamarca rodea a Bogotá y ofrece escapadas perfectas desde la capital hacia pueblos coloniales, maravillas naturales y joyas arquitectónicas. La Catedral de Sal de Zipaquirá es una de las joyas de Colombia: iglesia subterránea tallada en minas de sal a 180 metros de profundidad, con 14 estaciones del vía crucis iluminadas mágicamente. La Laguna de Guatavita inspiró la leyenda de El Dorado cuando caciques muiscas arrojaban ofrendas de oro. Hoy es sitio sagrado indígena, protegido, con acceso limitado y vistas espectaculares. Zipaquirá, Chía, Sopó, Cajicá y La Calera son pueblos cercanos a Bogotá con arquitectura colonial y gastronomía tradicional. Suesca es paraíso de escaladores con paredes rocosas. El Páramo de Sumapaz es el más grande del mundo, territorio de frailejones, lagunas y fauna endémica. Villeta, Girardot y Fusagasugá son tierra caliente para descanso. Las cascadas del Salto de Tequendama caen dramáticamente.',
      climate: 'Variado según altitud: frío en Bogotá y páramos (8-18°C), templado en valles (18-26°C), cálido en tierras bajas (22-32°C)',
      bestTime: 'Todo el año; diciembre-marzo y junio-agosto (seco)',
      population: '3.2 millones de habitantes (sin Bogotá)'
    },
    tourPlans: [
      {
        name: 'Catedral de Sal y Guatavita',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Descubre la maravilla subterránea y la laguna de El Dorado.',
        image: 'https://bogotacitybus.co/wp-content/uploads/2025/07/tou_catedral_de_Sal_de_zipaquira.webp',
        includes: ['Transporte desde Bogotá', 'Entradas', 'Guía', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Catedral y Laguna',
            activities: ['Catedral de Sal Zipaquirá', 'Plaza principal', 'Laguna de Guatavita', 'Caminata guiada', 'Regreso Bogotá']
          }
        ]
      },
      {
        name: 'Páramo de Sumapaz Expedición',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Explora el páramo más grande del mundo, ecosistema único de frailejones y lagunas.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/P%C3%A1ramo_de_Sumapaz.jpg',
        includes: ['Transporte 4x4', 'Guía experto páramo', 'Alojamiento refugio', 'Alimentación', 'Equipo montaña'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada al Páramo',
            activities: ['Salida desde Bogotá', 'Ascenso al Páramo de Sumapaz', 'Frailejones gigantes', 'Lagunas de alta montaña', 'Avistamiento fauna endémica', 'Refugio montañero']
          },
          {
            day: 2,
            title: 'Caminata Ecológica',
            activities: ['Amanecer en el páramo', 'Caminata ecológica', 'Aprendizaje ecosistema', 'Fotografía natural', 'Descenso Bogotá']
          }
        ]
      },
      {
        name: 'Suesca Escalada en Roca',
        duration: '1 día',
        price: '$190.000 COP',
        description: 'Vive la adrenalina de la escalada en las paredes rocosas de Suesca, paraíso de escaladores.',
        image: 'https://lh4.googleusercontent.com/proxy/If5xKr8BK4ztShWCODoOAmKiEZOOpgi8B-6pcNG2wt6c8Z6r-kvCn12WQZRTwYcuUN7MxCvaClofa57nvFSvVQ',
        includes: ['Transporte Bogotá', 'Instructor profesional', 'Equipo completo', 'Seguro', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Escalada',
            activities: ['Llegada a Suesca', 'Clases básicas escalada', 'Equipo de seguridad', 'Escalada en roca natural', 'Vías para principiantes y expertos', 'Almuerzo campestre', 'Rappel', 'Regreso']
          }
        ]
      },
      {
        name: 'Pueblos Sabana: Chía, Sopó, Cajicá',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Recorre los pueblos más bonitos de la Sabana de Bogotá, gastronomía y tradición.',
        image: 'https://static.wixstatic.com/media/a307d9_2f6b16902144494cbb8af4e45476124d~mv2.jpg/v1/fill/w_1000,h_563,al_c,q_85,usm_0.66_1.00_0.01/a307d9_2f6b16902144494cbb8af4e45476124d~mv2.jpg',
        includes: ['Transporte', 'Guía', 'Almuerzos', 'Degustaciones'],
        itinerary: [
          {
            day: 1,
            title: 'Ruta de Pueblos',
            activities: ['Chía centro histórico', 'Almojábanas y pandeyucas', 'Sopó iglesia y plaza', 'Queso doble crema', 'Cajicá pueblo colonial', 'Alpina Centro de Experiencias', 'Andrés Carne de Res Chía (opcional)', 'Regreso']
          }
        ]
      },
      {
        name: 'Salto de Tequendama',
        duration: '1 día',
        price: '$140.000 COP',
        description: 'Visita la cascada más famosa de Cundinamarca y su impresionante caída de 157 metros.',
        image: 'https://imagenes2.eltiempo.com/files/image_1200_535/uploads/2017/10/30/59f7695f90ef8.jpeg',
        includes: ['Transporte', 'Entrada', 'Guía', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Cascada Mítica',
            activities: ['Salida Bogotá', 'Casa Museo del Tequendama', 'Mirador cascada', 'Historia y leyendas', 'Caminata ecológica', 'Almuerzo típico', 'Regreso']
          }
        ]
      },
      {
        name: 'Tierra Caliente: Villeta y Girardot',
        duration: '2 días / 1 noche',
        price: '$350.000 COP',
        description: 'Escápate al clima cálido de Cundinamarca, piscinas y descanso.',
        image: 'https://www.las2orillas.co/wp-content/uploads/2024/01/villeta.jpg',
        includes: ['Hotel con piscina', 'Desayunos', 'Paseos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Villeta',
            activities: ['Descenso a Villeta', 'Panelitas de leche', 'Piscina hotel', 'Puente colgante', 'Río Negro', 'Noche cálida']
          },
          {
            day: 2,
            title: 'Girardot',
            activities: ['Girardot ciudad', 'Río Magdalena', 'Deportes acuáticos', 'Parques temáticos', 'Regreso Bogotá']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Andrés Carne de Res Chía', 
        type: 'Experiencial', 
        priceRange: 'Desde $20.000 hasta $80.000 COP', 
        description: 'Icónico restaurante con ambiente festivo.', 
        image: 'https://www.las2orillas.co/wp-content/uploads/2024/01/villeta.jpg', 
        specialties: ['Carnes', 'Cocteles', 'Postres gigantes'], 
        rating: 4.7 
      },
      { name: 'La Puerta de la Catedral', 
        type: 'Comida Tradicional', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Restaurante tradicional en Zipaquirá cerca de la Catedral de Sal.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/83/b1/33/caption.jpg?w=400&h=-1&s=1', 
        specialties: ['Ajiaco santafereño', 'Fritanga', 'Trucha'], 
        rating: 4.5 
      },
      { name: 'El Portal del Ajiaco', 
        type: 'Comida Cundinamarquesa', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Especialista en ajiaco y comida de la sabana.', 
        image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/06/6b/85/89.jpg', 
        specialties: ['Ajiaco', 'Changua', 'Cuchuco'], 
        rating: 4.4 
      },
      { name: 'La Fritanguería de La Calera', 
        type: 'Fritanga', 
        priceRange: 'Desde $20.000 hasta $60.000 COP', 
        description: 'Fritanga tradicional cundinamarquesa con vista panorámica.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/21/63/fb/1e/deliciosa-la-comida-gran.jpg?w=900&h=500&s=1', 
        specialties: ['Fritanga completa', 'Chicharrón', 'Chorizo santarrosano'], 
        rating: 4.6 
      },
      { name: 'Panadería Ubaté', 
        type: 'Panadería Lácteos', 
        priceRange: 'Desde $15.000 hasta $30.000 COP', 
        description: 'Productos lácteos artesanales de Ubaté y panadería.', 
        image: 'https://pbs.twimg.com/media/FCF7WraWEAMPrcD?format=jpg&name=large', 
        specialties: ['Almojábanas', 'Pandeyucas', 'Queso doble crema'], 
        rating: 4.3 
      }
    ],
    gastronomy: {
      description: 'La cocina cundinamarquesa es heredera directa de la tradición muisca y la colonial santafereña de haciendas y conventos. La papa, tubérculo sagrado de los muiscas cultivado en Subachoque, Sibaté, Chocontá y Zipaquirá, es protagonista absoluta en tres variedades: criolla, pastusa y sabanera, base del ajiaco bogotano que se cocina en todo el departamento. Los pueblos de la sabana aportan lácteos excepcionales: cuajada de Ubaté, queso de Paipa, arequipe. La chicha de maíz, bebida ceremonial muisca prohibida en la Colonia y hoy revivida, fermenta en tinajas de barro. Las almojábanas y pandeyucas se hornean desde la madrugada en Facatativá, Funza, Madrid. El chocolate santafereño espeso se bate en olleta de barro. Es cocina de páramo y sabana, de clima frío que pide caldos, tamales y chocolate caliente con queso.',
      typicalDishes: [
        { name: 'Ajiaco Santafereño', 
          description: 'Sopa emblemática de la sabana de Bogotá, heredera de la tradición muisca y colonial. Se prepara con pollo criollo de patio cortado en presas, cocinado en agua con tres tipos de papa que le dan textura característica: criolla (pequeña, amarilla, se deshace espesando el caldo), pastusa (blanca, grande, queda entera) y sabanera (rosada, se deshace parcialmente). Se agregan mazorcas tiernas de choclo, cebolla larga, ajo y guascas (hierba aromática andina esencial, sin ella no es ajiaco verdadero). Se cocina lentamente hasta que el caldo es espeso, cremoso, amarillo por las papas criollas. Se sirve con alcaparras, crema de leche, aguacate y arroz blanco aparte. En La Candelaria y pueblos cundinamarqueses se come los domingos en familia.', 
          image: 'https://i.ytimg.com/vi/VHwq2XKsnMs/sddefault.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Almojábana Cundinamarquesa', 
          description: 'Panecillo tradicional de la sabana elaborado con cuajada fresca (queso campesino ácido), harina de maíz, harina de trigo, mantequilla, huevo, azúcar y sal, amasado hasta formar masa suave que se moldea en bolitas y se hornea hasta quedar dorado por fuera y esponjoso por dentro. La cuajada le da sabor ligeramente ácido y textura húmeda característica. Se sirven calientes recién salidas del horno, perfectas para desayuno con chocolate o café con leche. Facatativá y Funza son famosos por sus almojábanas que se venden en puestos de carretera desde las 5am. Se diferencian de las vallecaucanas por llevar maíz además de queso.', 
          image: 'https://misaboracolombia.com/cdn/shop/articles/almojabana_principal_1200x1200.jpg?v=1638489840', 
          price: '$3.000 - $5.000 COP c/u' 
        },
        { name: 'Tamal Santafereño', 
          description: 'Tamal tradicional de Cundinamarca envuelto en hojas de plátano, considerado uno de los más completos de Colombia. La masa se prepara con arroz cocido y molido, garbanzo cocido y molido, mezclado con caldo de gallina, cebolla, ajo y color, resultando en masa amarilla compacta. El relleno incluye presa de gallina criolla, costilla de cerdo, tocino, zanahoria en rodajas, arveja verde, huevo duro en cuartos, alcaparras. Se envuelve generosamente formando paquetes grandes rectangulares, se amarran con pita y se cocinan en agua hirviendo durante 3-4 horas. Se sirve con chocolate o café, típico de domingo o días especiales. Cada familia guarda celosamente su receta heredada.', 
          image: 'https://hotelesb3.com/wp-content/uploads/2024/12/Depositphotos_765381816_S.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Puchero Santafereño', 
          description: 'Caldo contundente de origen español adaptado en la sabana, cocinado en olla grande con carne de res (pecho, costilla), gallina criolla, tocino, longaniza, papa criolla, papa sabanera, yuca, zanahoria, mazorca, col, arveja, garbanzo, habas, cebolla larga, ajo, cilantro y especias. Se cocina lentamente hasta que las carnes están tiernas y el caldo rico, aromático. Se sirve tradicionalmente en dos tiempos: primero el caldo con algunas verduras, luego un plato con todas las carnes y viandas acompañadas de ají criollo y hogao. Es plato de celebración familiar, de domingos, de reuniones grandes en haciendas cundinamarquesas.', 
          image: 'https://www.infobae.com/resizer/v2/CIO5QQVBIBB7PHX3LZA7U6AJOM.jpg?auth=fc6d500d91b9e8abdccbd0159b73789e244d388d41fd019f519a0f279cab2e89&smart=true&width=1200&height=900&quality=85', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Cuchuco de Trigo con Espinazo', 
          description: 'Sopa espesa de clima frío hecha con granos de trigo pelados (cuchuco), espinazo de cerdo con carne, papa criolla, arveja seca, habas, cebolla larga, ajo, cilantro y hojas de col o repollo que se agregan al final. El trigo se cocina desde cero hasta estar tierno, soltando almidón que espesa la sopa naturalmente. El espinazo de cerdo aporta sabor profundo y grasa que enriquece el caldo. Se sirve bien caliente en platos hondos, perfecto para los días fríos de Zipaquirá, Ubaté, Chocontá y pueblos de montaña. Es plato campesino, humilde, nutritivo, que llena cuerpo y alma. Se acompaña con ají y arepa.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/cuchuco-de-trigo-con-espinazo-de-cerdo-1592.gif', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Fritanga Cundinamarquesa', 
          description: 'Plato mixto que reúne diversas carnes y preparaciones fritas típicas de la sabana: chicharrón de cerdo crujiente, chorizo santarrosano, morcilla, papa criolla salada, plátano maduro frito, arepa de maíz, mazorca tierna asada, rellena (papa rellena de carne), longaniza. Se sirve en bandeja grande para compartir, acompañado de ají criollo picante, hogao de tomate y cebolla, y a veces yuca frita. Es plato de celebración, de amigos, de domingos en finca o restaurantes campestres de La Calera, Tabio, Tenjo. Se acompaña con cerveza o aguardiente. Cada fritanguería tiene su sazón particular.', 
          image: 'https://www.semana.com/resizer/v2/5FELIFQM4VFKLG7OJFHAOAQFB4.jpg?auth=58b59c4e5177b87f0921888722794e01de4ca15133ecdf4e6798244955778ea2&smart=true&quality=75&width=1920&height=1080', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Changua', 
          description: 'Caldo tradicional del desayuno santafereño, preparado con leche, agua, cebolla larga, cilantro y sal, llevado a hervor. Se cascar huevos directamente en el caldo hirviendo donde se cocinan hasta que la clara cuaja pero la yema queda líquida. Se sirve bien caliente en tazón con calados (tostadas de pan) o pan fresco para remojar. La changua divide opiniones: se ama o se detesta, pero es tradición ineludible de la sabana. En Bogotá se toma para la resaca, en pueblos de Cundinamarca es desayuno diario. Algunas versiones llevan queso campesino desmenuzado. Simple, reconfortante, nutritiva.', 
          image: 'https://www.lechedeflorida.com/file/267/changua.jpg', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Envueltos de Mazorca', 
          description: 'Preparación dulce hecha con maíz tierno molido hasta formar masa fina, mezclado con panela rallada o azúcar, canela, clavos de olor, pasas, a veces queso campesino en cubitos. La masa se envuelve en hojas tiernas de la misma mazorca (capacho), formando paquetes alargados que se amarran y se cocinan en agua hirviendo o se asan en budare. El resultado es dulce de textura suave, húmeda, con sabor a maíz tierno y especias. Se sirven tibios con chocolate caliente o café con leche. Son tradicionales de pueblos cundinamarqueses, especialmente Chocontá, vendidos en plazas de mercado y junto a carreteras.', 
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/02/Receta-de-Envueltos-de-Mazorca.jpg', 
          price: '$5.000 - $10.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Chicha de Maíz Muisca',
          description: 'Bebida ancestral fermentada de maíz, tradición muisca de la Sabana de Bogotá. Ligeramente alcohólica, sabor agridulce. Se consume en celebraciones y fiestas tradicionales.',
          image: 'https://bogota.gov.co/sites/default/files/styles/1050px/public/field/image/La%20Chicha.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Chocolate Santafereño',
          description: 'Chocolate espeso batido en olleta de barro con molinillo de madera. Se sirve con queso campesino y almojábanas. Tradición del desayuno bogotano.',
          image: 'https://scontent.fbog2-4.fna.fbcdn.net/v/t39.30808-6/491405686_10038465942844901_1650003218433438569_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=dkh5unL-xwwQ7kNvwEw2kJ1&_nc_oc=AdrPA4hHXMNKp8TB072dDa3A3NkNBXahBwGjST5j6eYtBXODC_djE1DP5KFqYngPz1g&_nc_zt=23&_nc_ht=scontent.fbog2-4.fna&_nc_gid=1KeMvUxAay5HRLRcHTtn7A&_nc_ss=7b2a8&oh=00_Af60mp6ORXjBYKpRv7qKPJqckmWzU5RJt-vuNj9-kOVbhg&oe=6A15AA9F',
          price: '$3.500 - $6.000 COP'
        },
        {
          name: 'Aguapanela con Queso',
          description: 'Agua de panela caliente servida con trozos de queso campesino. Reconfortante en el clima frío de la sabana. Bebida tradicional cundinamarquesa.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs7H97rMY-gz_RXM9XbF2W4mu8gluCIOzH5g&s',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo fresco de caña de azúcar de los valles cálidos de Cundinamarca. Natural y energizante, se sirve frío.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6SKJHVbPq0FPNfmTnmAbIzsRmM5pvO8cyNQ&s',
          price: '$2.000 - $3.500 COP'
        },
        {
          name: 'Sorbete de Curuba',
          description: 'Bebida refrescante de curuba (fruta ácida de páramo) con agua, azúcar y hielo. Sabor agridulce único, típica de pueblos de clima frío.',
          image: 'https://scontent.fbog2-4.fna.fbcdn.net/v/t1.6435-9/38726084_1941607905877299_543541515901730816_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=V1urzKmO99oQ7kNvwErnDjV&_nc_oc=Ado6FEKAVfYPqYHeoNLVNuM6-syYvFKeUmccyZ6vzh4WkRhmCJ-K8e9facrg8GScRcs&_nc_zt=23&_nc_ht=scontent.fbog2-4.fna&_nc_gid=gRACly1ztkMH4njuDqxhfA&_nc_ss=7a2a8&oh=00_Af68XCJbB6kycooOZ43Lo1spyBVnxQJg0WiYR7fMeM9KvQ&oe=6A373F6F',
          price: '$3.000 - $5.000 COP'
        },
        {
          name: 'Café Cerrero de Fusagasugá',
          description: 'Café tinto fuerte preparado al estilo campesino. Fusagasugá es zona cafetera de Cundinamarca, el café se sirve con panela.',
          image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/49/2e/50/caption.jpg?w=900&h=500&s=1',
          price: '$1.500 - $3.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Cuajada con Melao de Panela',
          description: 'Cuajada fresca con miel de panela. Contraste entre lo cremoso del queso y lo dulce del melao. Postre tradicional de la sabana.',
          image: 'https://www.elespectador.com/resizer/v2/5NFWVR7SS5AO3NEDYB6KKOIWWY.jpg?auth=82c78548ba3e31ac463d88f7c008faa14b472671ca6e256a6661dcd40266953a&width=920&height=613&smart=true&quality=60',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Brevas con Arequipe',
          description: 'Higos en almíbar servidos con arequipe. Postre tradicional de domingos en Cundinamarca, especialmente en pueblos de clima frío.',
          image: 'https://www.mycolombianrecipes.com/wp-content/uploads/2012/01/Brevas-con-arequipe.jpg',
          price: '$8.000 - $15.000 COP'
        },
        {
          name: 'Obleas con Arequipe',
          description: 'Hostias crujientes rellenas de arequipe y mermelada, espolvoreadas con queso. Postre de las plazas de Zipaquirá y pueblos cundinamarqueses.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcXY63Tvjr034zFgorXLq7GjJ8ud913BTNjA&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Queso de Ubaté con Bocadillo',
          description: 'Queso fresco de Ubaté (capital lechera de Colombia) con bocadillo de guayaba. Contraste perfecto salado-dulce.',
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/11/Receta-de-Bocadillo-con-Queso.webp',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Merengues de Zipaquirá',
          description: 'Merengues crujientes por fuera y suaves por dentro, especialidad de Zipaquirá. Se venden en la plaza principal.',
          image: 'https://especiasmontero.com/wp-content/uploads/2024/09/Merengue.jpg',
          price: '$3.000 - $6.000 COP'
        },
        {
          name: 'Esponjado de Curuba',
          description: 'Mousse de curuba con clara de huevo batida. Textura aireada, sabor agridulce. Postre tradicional de clima frío.',
          image: 'https://www.recetasnestle.com.co/sites/default/files/styles/cropped_recipe_card_new/public/srh_recipes/8220e814cf1bd2cd1854da3dc8ca99b0.jpg.webp?itok=w8rYFTSw',
          price: '$6.000 - $12.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Cacique Real Zipaquirá', 
        category: '3 estrellas', 
        location: 'Zipaquirá', 
        price: '$150.000 COP/noche', 
        promo: 'Cerca Catedral de Sal', 
        description: 'Hotel cómodo cerca de la Catedral.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPZa_SqS4GR8v5WSbc08U44lBmA2IY3E7wrg&s', 
        amenities: ['WiFi', 'Restaurante', 'Parqueadero', 'Desayuno'], 
        rating: 4.2 
      },
      { name: 'Hotel La Hacienda Girardot', 
        category: '4 estrellas', 
        location: 'Girardot', 
        price: '$250.000 COP/noche', 
        promo: 'Todo incluido fin de semana', 
        description: 'Resort campestre con amplio parque acuático, popular destino de descanso de los bogotanos.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcXyphXMa-JSbOAE88W7pAJuabp-38FQVCQ&s', 
        amenities: ['Parque acuático', 'Piscina', 'Restaurante', 'Bar', 'WiFi', 'Canchas'], 
        rating: 4.4 
      },
      { name: 'Hotel Termales Choachí', 
        category: 'Resort termal', 
        location: 'Choachí', 
        price: '$280.000 COP/noche', 
        promo: 'Termales + masaje', 
        description: 'Resort termal a una hora de Bogotá con piscinas de aguas termales medicinales.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/ed/35/13/piscina-zona-3.jpg?w=900&h=500&s=1', 
        amenities: ['Termales', 'Spa', 'Restaurante', 'Senderos', 'WiFi'], 
        rating: 4.6 
      },
      { name: 'Posada Colonial Fusagasugá', 
        category: 'Boutique', 
        location: 'Fusagasugá', 
        price: '$190.000 COP/noche', 
        promo: 'Tour flores y clima templado', 
        description: 'Posada en la ciudad jardín de Cundinamarca, famosa por sus flores y clima templado.', 
        image: 'https://espectacular-hacienda-colonial-el-novillero.todos-los-hoteles-cundinamarca.com/data/Images/OriginalPhoto/16377/1637775/1637775693/image-fusagasuga-hotel-hacienda-el-novillero-2.JPEG', 
        amenities: ['Jardines', 'WiFi', 'Desayuno', 'Piscina', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Hostal Suesca Escaladores', 
        category: 'Hostal', 
        location: 'Suesca', 
        price: '$95.000 COP/noche', 
        promo: 'Equipo escalada incluido', 
        description: 'Hostal para amantes de la escalada, al pie de las Rocas de Suesca, capital de la escalada colombiana.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/fd/ef/fb/img-20190104-112417-largejpg.jpg?w=800&h=500&s=1', 
        amenities: ['Equipo escalada', 'WiFi', 'Cocina', 'Camping', 'Tours'], 
        rating: 4.5 
      },
      { name: 'Hotel Guatavita Dorado', 
        category: '3 estrellas', 
        location: 'Guatavita', 
        price: '$170.000 COP/noche', 
        promo: 'Tour Laguna El Dorado', 
        description: 'Hotel en el nuevo pueblo de Guatavita con tour a la laguna sagrada muisca.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/e6/3b/91/hotel-el-dorado-fachada.jpg?w=900&h=500&s=1', 
        amenities: ['WiFi', 'Restaurante', 'Desayuno', 'Tour laguna', 'Parqueadero'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      { name: 'Catedral de Sal de Zipaquirá', 
        description: 'Maravilla subterránea tallada en minas de sal, Primera Maravilla de Colombia.', 
        image: 'https://www.catedraldesal.gov.co/wp-content/uploads/2024/10/Catedral-de-sal-Atracciones-Espejo-de-agua-4-1.webp', 
        hours: '9am-5:40pm', 
        price: '$60.000 - $90.000 COP', 
        duration: '2-3 horas' 
      },
      { name: 'Laguna de Guatavita', 
        description: 'Laguna sagrada muisca, inspiración de la leyenda de El Dorado.', 
        image: 'https://viajala.com.co/news/wp-content/uploads/2026/02/Laguna-de-Guatavita-cerca-de-Bogota.jpg', 
        hours: 'Tours 9am, 11am, 1pm', 
        price: '$20.000 COP', 
        duration: '3 horas' 
      }
    ]
  },

  'Norte de Santander': {
    name: 'Norte de Santander',
    region: 'Norte de Santander',
    description: 'Cúcuta fronteriza, Los Estoraques, Pamplona colonial y naturaleza andina.',
    price: 'Desde $320.000 COP',
    image: 'https://tse1.mm.bing.net/th/id/OIP.3idQAnHd4le_xX7cem3x4QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxiUMPo4JiFvyVTFyNlMZnGpf54RYqqkkiSA&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJZJnsxc3OMHirMrhu_VUya0ggzckCbK_jow&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb7enpNstEUYmTfgEiBlSLwshOlYTSt9cMfg&s'
    ],
    highlights: ['Cúcuta', 'Pamplona', 'Los Estoraques', 'Frontera'],
    detailedInfo: {
      history: 'Norte de Santander es departamento fronterizo con Venezuela, cuna de la independencia y tierra de contrastes entre lo urbano y lo natural. Cúcuta, su capital, fue escenario crucial en la historia colombiana: allí se firmó la Constitución de 1821 en el Congreso de Cúcuta que creó la Gran Colombia. La ciudad es también zona de comercio intenso fronterizo. Pamplona es joya colonial en las montañas, fundada en 1549, con arquitectura preservada, clima frío, tradición religiosa y la Universidad más antigua de la región. El Área Natural Única Los Estoraques muestra formaciones rocosas espectaculares de erosión con columnas, cañones y laberintos de piedra rojiza en paisaje desértico. Villa del Rosario guarda la Casa de Santander donde nació el General Francisco de Paula Santander. La gastronomía incluye cabrito, hallacas (influencia venezolana) y ají de huevo. Ocaña es pueblo de arquitectura colonial.',
      climate: 'Cálido en Cúcuta (24-35°C), frío en Pamplona (12-20°C)',
      bestTime: 'Diciembre-marzo (seco); Semana Santa en Pamplona',
      population: '1.4 millones de habitantes'
    },
    tourPlans: [
      {
        name: 'Pamplona Colonial',
        duration: '2 días / 1 noche',
        price: '$350.000 COP',
        description: 'Explora la ciudad colonial de las montañas nortesantandereanas.',
        image: 'https://www.semana.com/resizer/v2/4PW374L2JZFZPKWYHHHYGURDEA.jpg?auth=23b63e33bfe3d6d5ad3c4f44747c2ddc6a0c4bf6bfd34b558dad822363a614db&smart=true&quality=75&width=1280',
        includes: ['Hotel colonial', 'Desayunos', 'City tour', 'Entradas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Pamplona Histórica',
            activities: ['Catedral', 'Museo Casa Colonial', 'Plaza Principal', 'Arquitectura colonial', 'Onces pamplonesas']
          },
          {
            day: 2,
            title: 'Los Estoraques',
            activities: ['Área Natural Los Estoraques', 'Caminata rocas', 'Fotografía', 'Regreso']
          }
        ]
      },
      {
        name: 'Los Estoraques Extremo',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Aventura en formaciones rocosas únicas, cañones y columnas de erosión espectaculares.',
        image: 'https://ecoglobalexpeditions.com/wp-content/uploads/2017/07/Estoraques2w-1.jpg',
        includes: ['Hotel rural', 'Alimentación', 'Guía geólogo', 'Entradas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Cañones de Piedra',
            activities: ['Entrada Los Estoraques', 'Caminata entre columnas', 'Formaciones geológicas', 'La Ciudad Perdida (formación)', 'El Laberinto', 'Fotografía paisajes']
          },
          {
            day: 2,
            title: 'Exploración Total',
            activities: ['Amanecer en el desierto', 'Cañón principal', 'Historia geológica', 'Escalada rocas', 'Regreso']
          }
        ]
      },
      {
        name: 'Cúcuta Histórica y Frontera',
        duration: '2 días / 1 noche',
        price: '$320.000 COP',
        description: 'Conoce la ciudad fronteriza, su historia independentista y comercio vibrante.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1BuDe94Q_w0IIKQf77xc-yLDxJKQwoTtGRw&s',
        includes: ['Hotel centro', 'Desayunos', 'City tour', 'Entradas museos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Ciudad Cúcuta',
            activities: ['Torre del Reloj', 'Parque Santander', 'Catedral', 'Malecón', 'Zona comercial', 'Gastronomía fronteriza']
          },
          {
            day: 2,
            title: 'Historia Independencia',
            activities: ['Villa del Rosario', 'Casa de Santander', 'Templo Histórico (Constitución 1821)', 'Parque Gran Colombiano', 'Regreso']
          }
        ]
      },
      {
        name: 'Ocaña Colonial',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Descubre Ocaña, pueblo de arquitectura colonial y plazas históricas.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Columna_de_la_Libertad_de_los_Esclavos_Plaza_29_de_mayo.JPG',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Ocaña Histórica',
            activities: ['Plaza 29 de Mayo', 'Catedral Santa Ana', 'Casa Museo', 'Arquitectura republicana', 'Dulces tradicionales', 'Almuerzo típico', 'Regreso Cúcuta']
          }
        ]
      },
      {
        name: 'Chinácota y Pueblos del Área',
        duration: '1 día',
        price: '$160.000 COP',
        description: 'Recorre pueblos pintorescos cerca de Cúcuta, tradición y naturaleza.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjCEVFzIyd6n-AhtA3NXjZg8xc-mpsH5sOqg&s',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Degustaciones'],
        itinerary: [
          {
            day: 1,
            title: 'Ruta de Pueblos',
            activities: ['Chinácota pueblo colonial', 'Arquitectura típica', 'Dulces artesanales', 'Ragonvalia montañoso', 'Miradores naturales', 'Café de altura', 'Regreso']
          }
        ]
      },
      {
        name: 'Páramo de Santurbán',
        duration: '1 día',
        price: '$190.000 COP',
        description: 'Explora el páramo fronterizo, ecosistema vital de frailejones y lagunas.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoOi468eZ1ubgQjNyOVcOcbSXl4xXhOiH-XA&s',
        includes: ['Transporte 4x4', 'Guía ecológico', 'Almuerzo', 'Equipo'],
        itinerary: [
          {
            day: 1,
            title: 'Páramo Vital',
            activities: ['Ascenso Páramo de Santurbán', 'Frailejones', 'Lagunas de alta montaña', 'Importancia hídrica', 'Avistamiento flora endémica', 'Almuerzo campestre', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Cabrito de Oro', 
        type: 'Comida típica', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Restaurante especializado en cabrito nortesantandereano.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRs6tH722SPqpbkaArUXIrvalAH4EfscDcdA&s', 
        specialties: ['Cabrito', 'Pepitoria', 'Hayacas'], 
        rating: 4.5 
      }
    ],
    gastronomy: {
      description: 'La cocina nortesantandereana es encuentro de montaña andina y frontera con Venezuela, donde las tradiciones se mezclan en fogones de piedra. Cúcuta, capital fronteriza, y Pamplona, ciudad colonial de clima frío, marcan los dos polos gastronómicos: el calor cucuteño privilegia asados y frituras, el frío pamplonés pide caldos y pucheros. El cabrito es rey absoluto, criado en zonas semiáridas y asado al carbón con secretos transmitidos de generación en generación. La influencia venezolana es inevitable: hallacas navideñas, arepas de maíz pelao, cachapas. Los hormigones culonas (hormigas tostadas) son delicatessen indígena de temporada. El ají de huevo, salsa única de la región, acompaña carnes y sopas. Es gastronomía de frontera, de intercambio cultural, donde lo colombiano y lo venezolano conviven en armonía culinaria.',
      typicalDishes: [
        { name: 'Cabrito Nortesantandereano', 
          description: 'Plato emblemático de Norte de Santander donde cabrito joven (de 2-3 meses) se adoba con cerveza negra o masato, ajo, comino, cebolla larga, naranja agria, sal y especias secretas de cada asador, dejándolo marinar por horas o toda la noche. Se asa lentamente sobre parrilla de carbón vegetal o al palo, girándolo constantemente y bañándolo con el mismo adobo para que la carne quede jugosa y la piel crujiente, levemente ahumada. El secreto está en el punto exacto de cocción y la calidad del carbón. Se sirve con papa criolla, yuca, plátano maduro, arepa santandereana y ají de huevo. En Cúcuta y pueblos como Chinácota, el cabrito es tradición de fines de semana y celebraciones familiares.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR33daz7hIzYwGnWss-zunvAt2LESogIhVbcg&s', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Hallacas Nortesantandereanas', 
          description: 'Preparación navideña de clara influencia venezolana adoptada como tradición propia en la frontera. La masa se elabora con harina de maíz amarillo coloreada con onoto, extendida fina sobre hojas de plátano previamente asadas. El relleno es guiso complejo de carne de res, cerdo, gallina, tocino, alcaparras, pasas, aceitunas, pimentón, cebolla, ajo, tomate, huevo duro, todo picado y sofrito con especias. Se envuelve cuidadosamente formando paquete rectangular, se amarra con pita y se cocina en agua hirviendo. Cada familia tiene su receta heredada, y hacer hallacas es ritual familiar que reúne varias generaciones. Se sirven en Navidad con pan de jamón y ensalada.', 
          image: 'https://www.cocinadelirante.com/sites/default/files/images/2021/11/que-son-las-hallacas-y-como-se-preparan.jpg', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Pepitoria de Cabrito', 
          description: 'Guiso tradicional hecho con las vísceras del cabrito (hígado, riñones, corazón, pulmón, bofe) picadas finamente y cocinadas en su propia sangre con cebolla larga, tomate, ají, ajo, comino, cilantro cimarrón y especias. Se cocina lentamente en paila hasta que las vísceras están tiernas y la salsa espesa, oscura. El sabor es intenso, no apto para todos los paladares, pero es plato de orgullo nortesantandereano que se sirve en las mismas ocasiones que el cabrito asado. Se acompaña con yuca, papa, plátano, arepa y ají de huevo. Es herencia de la tradición de aprovechar todo el animal sacrificado.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFhbR0UgeEz0iSEWm1QtBKaIWLvExCiEIIAw&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Mute Santandereano', 
          description: 'Sopa contundentísima hecha con panza de res (mondongo), pata de res, garbanzos, frijol blanco, maíz pelao (mote), arveja seca, papa criolla, papa sabanera, yuca, plátano verde, mazorca, cebolla larga, ajo, cilantro cimarrón y especias secretas. Se cocina en olla grande durante muchas horas hasta que el mondongo está tierno y el caldo adquiere textura gelatinosa por el colágeno. Es sopa espesa, casi como guiso, extremadamente nutritiva. Se sirve bien caliente con arroz blanco, aguacate, hogao, cilantro picado y ají. Es plato de domingo en Pamplona y pueblos fríos de montaña, perfecto para los días helados del páramo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2y4uCR8aWSo5sW-3ZSTV6UVuP6PRopAQiEQ&s', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Hormigas Culonas', 
          description: 'Delicatessen única de Santander y Norte de Santander donde hormigas arrieras hembras (Atta laevigata) de abdomen grande se recolectan durante marzo-abril cuando salen de los hormigueros en vuelo nupcial. Se tuestan vivas en budare de barro con sal hasta quedar crujientes, café oscuro, perdiendo las alas. El sabor es intenso, terroso, a nuez tostada. Se comen como snack, algunas personas las usan en salsas o como topping de ensaladas. Son tradición indígena Guane preservada, consideradas afrodisíacas y nutritivas (alto contenido de proteína). Se venden en mercados de Barichara, San Gil y Pamplona durante la temporada, en bolsitas como si fueran maní.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpMPkkbUhUK8jeVwFUrTO8sqFdtYNGskObMQ&s', 
          price: '$30.000 - $60.000 COP por bolsita' 
        },
        { name: 'Puchero Pamplonés', 
          description: 'Caldo tradicional de la ciudad colonial de Pamplona, preparado con carne de res (costilla, hueso carnudo), gallina criolla, costilla de cerdo, chorizo, garbanzos, papa criolla, papa sabanera, yuca, zanahoria, col, habas, mazorca, cebolla larga, ajo y cilantro. Se cocina lentamente en olla de barro sobre fogón de leña hasta que las carnes están tiernas y el caldo aromático, dorado. Se sirve tradicionalmente en dos partes: primero el caldo con algunas verduras, luego un plato con las carnes y viandas acompañadas de ají de huevo y hogao. Es plato de domingo en Pamplona, perfecto para el clima frío de montaña.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg693o6kIbZ86SCVaQZYVJVmliH83kW9-9rg&s', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Arepa Santandereana con Chicharrón', 
          description: 'Arepa característica de Santander y Norte de Santander, hecha con maíz amarillo pelado y molido, mezclado con chicharrón de cerdo molido fino que le da sabor y textura única. La masa se amasa agregando el chicharrón molido hasta integrar, se forman arepas delgadas que se asan en budare o plancha hasta quedar doradas con manchas oscuras. El chicharrón le da sabor salado, un poco grasoso, completamente diferente a las arepas de otras regiones. Se sirven con queso campesino, cuajada, hogao o simplemente solas. Son desayuno tradicional acompañadas de chocolate o café con leche.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEs6h7IVfAiSEtbgqiTtZgluhkU1nDG6E1bg&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Tamal Cucuteño', 
          description: 'Tamal envuelto en hojas de plátano, relleno con masa de arroz cocido y molido mezclado con garbanzo molido, coloreado con color y caldo. El relleno lleva presa de gallina criolla, costilla de cerdo, tocino, arveja verde, zanahoria, papa, huevo duro, alcaparras. Se envuelve formando paquetes rectangulares, se amarra con pita y se cocina en agua hirviendo. Se diferencia de otros tamales colombianos por su masa de arroz y garbanzo (no maíz). Se sirve caliente para desayuno o cena con chocolate o café, típico de domingos y días especiales. Cada familia cucuteña tiene su receta particular heredada.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDUF3D_L4krZ3aHSmv3GiFwMbH6PL4QOqv5A&s', 
          price: '$15.000 - $25.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Masato de Arroz',
          description: 'Bebida de arroz fermentado con panela, canela y clavos. Cremosa y refrescante, típica de Norte de Santander.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL-Ugg2fKbTVR1q6pSKDnVrzVtqVz9GqM_8Q&s',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Chicha de Maíz',
          description: 'Bebida fermentada de maíz con panela. Tradición de Pamplona y Cúcuta, se consume en fiestas populares.',
          image: 'https://recetasdecocteles.net/wp-content/uploads/2025/03/Chicha-Colombiana.jpg',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Guarapo de Caña',
          description: 'Jugo fresco de caña de azúcar. Natural y energizante, se sirve frío con limón.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZI6iGiQy06497odCqpPSTjntZd3nkGDw-QA&s',
          price: '$2.000 - $3.500 COP'
        },
        {
          name: 'Aguapanela con Limón',
          description: 'Bebida caliente o fría de panela con limón. Reconfortante en el clima frío de Pamplona.',
          image: 'https://blog.amigofoods.com/wp-content/uploads/2024/05/aguapanela-con-limon.jpg',
          price: '$1.500 - $3.000 COP'
        },
        {
          name: 'Café Cucuteño',
          description: 'Café tinto fuerte de la región fronteriza. Norte de Santander es zona cafetera, el café se sirve negro y aromático.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_mJY-SrgKZjZSiqqAQzlsoE0zv6Dqn35qNg&s',
          price: '$1.500 - $3.000 COP'
        },
        {
          name: 'Avena Fría',
          description: 'Bebida de avena licuada con leche, canela y azúcar. Refrescante y nutritiva, se sirve bien fría.',
          image: 'https://www.bancodealimentoschicago.org/wp-content/uploads/2023/08/overnight-oats-900x600-1.jpg',
          price: '$2.500 - $4.500 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe de Pamplona',
          description: 'Dulce de leche artesanal de Pamplona, cremoso y espeso. Tradición conventual de más de 100 años.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmYf6El9BndX8bzM6x3A6AcIhxqK4eabMi-Q&s ',
          price: '$6.000 - $15.000 COP'
        },
        {
          name: 'Bocadillo Veleño con Queso',
          description: 'Dulce de guayaba con queso campesino. Contraste perfecto entre lo dulce y lo salado, postre típico de la región.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Galzgt3QNSIJQ_dhyA27BKVjLvpfjrXf1w&s',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Cuajada con Melao',
          description: 'Cuajada fresca bañada en melao de panela. Postre tradicional de Pamplona y pueblos andinos.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnaSy9a_KV8H_SmszCi6P_iAS5vGkp78uMZw&s',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Obleas con Arequipe',
          description: 'Hostias crujientes rellenas de arequipe y mermelada, espolvoreadas con queso. Postre popular en Cúcuta.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS20jIdJR-130y1LEEgOmAMlzRGux8r0N3YGg&s',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Dulce de Uchuva',
          description: 'Uchuvas (fruta ácida) en almíbar. Sabor agridulce, típico de zonas frías de Norte de Santander.',
          image: 'https://mycolombiancocina.com/wp-content/uploads/2024/11/dulce_uchuvas.jpg',
          price: '$7.000 - $14.000 COP'
        },
        {
          name: 'Esponjado de Curuba',
          description: 'Mousse de curuba con clara de huevo. Textura aireada, sabor agridulce. Postre tradicional de Pamplona.',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3ElhPZ7rgI8CW2JKiXLQljGZLm2KXpHPvFg&s',
          price: '$6.000 - $12.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel El Solar', 
        category: 'Boutique', 
        location: 'Pamplona', 
        price: '$180.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Hotel colonial en el centro histórico.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/840821346.jpg?k=9507ba4e204f3545af7c9a5823ffe56a151a00c6c1752c632e71dffd1b514af0&o=', 
        amenities: ['WiFi', 'Chimenea', 'Patio colonial', 'Restaurante'], 
        rating: 4.4 
      },
      { name: 'Hotel Bolívar Cúcuta', 
        category: '4 estrellas', 
        location: 'Cúcuta', 
        price: '$210.000 COP/noche', 
        promo: 'Desayuno fronterizo', 
        description: 'Hotel en la capital de Norte de Santander, ciudad fronteriza con Venezuela.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/df/80/c0/caption.jpg?w=900&h=500&s=1', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Gimnasio', 'AC', 'Bar'], 
        rating: 4.4 
      },
      { name: 'Hotel Frontera Cúcuta', 
        category: '3 estrellas', 
        location: 'Cúcuta', 
        price: '$160.000 COP/noche', 
        promo: 'Tour Casa Nariño gratis', 
        description: 'Hotel cómodo cerca del centro histórico de Cúcuta y la frontera con Venezuela.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/d2/bd/b5/fachada-hotel-casablanca.jpg?w=1200&h=-1&s=1', 
        amenities: ['WiFi', 'AC', 'Restaurante', 'Parqueadero', 'Tours'], 
        rating: 4.1 
      },
      { name: 'Hacienda Toledo Serrana', 
        category: 'Lodge', 
        location: 'Toledo', 
        price: '$220.000 COP/noche', 
        promo: 'Trekking Páramo incluido', 
        description: 'Hacienda en Toledo, municipio andino con páramos y naturaleza de gran biodiversidad.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/0c/5f/76/7c/terraza-restaurante.jpg', 
        amenities: ['Naturaleza', 'Senderos', 'Desayuno', 'WiFi', 'Tours páramo'], 
        rating: 4.6 
      },
      { name: 'Hotel Casa Pamplona Colonial', 
        category: '3 estrellas', 
        location: 'Pamplona', 
        price: '$150.000 COP/noche', 
        promo: 'Tour museos gratis', 
        description: 'Hotel en casa colonial de Pamplona con calefacción y acceso a museos coloniales.', 
        image: 'https://cdn.prod.website-files.com/6473b1579c08906b606a3658/64b5d97bf54b87b6b712f932_2.webp', 
        amenities: ['Calefacción', 'WiFi', 'Desayuno', 'Restaurante', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Hostal Los Estoraques', 
        category: 'Hostal', 
        location: 'Ocaña', 
        price: '$90.000 COP/noche', 
        promo: 'Tour rocas gratis', 
        description: 'Hostal a pasos del Área Natural Los Estoraques, para exploradores y senderistas.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/120241610.jpg?k=293195ac7480d8736f0d2f49d5e121d534b7733db095b9a9e93ddb9f586a5db3&o=', 
        amenities: ['WiFi', 'Cocina', 'Tours Estoraques', 'Parqueadero', 'Guías'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Área Natural Los Estoraques', 
        description: 'Formaciones rocosas espectaculares con cañones y columnas de piedra.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVmwMnl3pHXydjW552tejhuRKYI_iUjki7VA&s', 
        hours: '8am-4pm', 
        price: '$15.000 COP', 
        duration: '3-4 horas' 
      },
      { name: 'Centro Histórico de Pamplona', 
        description: 'Ciudad colonial preservada en las montañas andinas.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJLK-ta88pDpAX5JTOA30shb6qXkyRMQ4kAw&s', 
        hours: 'Acceso libre', 
        price: 'Gratis (museos $10.000)', 
        duration: '3-4 horas' 
      }
    ]
  },

  'Arauca': {
    name: 'Arauca',
    region: 'Arauca',
    description: 'Llanura infinita, cultura llanera, corocora y atardeceres en la sabana.',
    price: 'Desde $400.000 COP',
    image: 'https://tse1.mm.bing.net/th/id/OIP.wE0B_RxVaBMXrVrl5hFCsQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://colombia.co/sites/default/files/2025-01/monumento-ecuestre-arauca.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ_gEueo7MGo1Oqsy90_jClFCrtV1wIFP2Tw&s',
      'https://www.triviantes.com/wp-content/uploads/2023/02/departamento-arauca-2.jpg'
    ],
    highlights: ['Sabana llanera', 'Corocora', 'Fauna', 'Cultura llanera'],
    detailedInfo: {
      history: 'Arauca es Colombia llanera en su máxima expresión: sabanas infinitas donde el horizonte se pierde, atardeceres que incendian el cielo, cultura ganadera ancestral y el joropo como música del alma. La ciudad de Arauca, capital, es fronteriza con Venezuela sobre el río Arauca. La corocora, ave roja símbolo del departamento, vuela en parvadas que colorean el cielo al amanecer y atardecer. Los caballos, chigüiros, garzas y caimanes habitan estas tierras inundables. El trabajo de llano sigue vivo: vaquería, ordeño, doma de caballos, canto de tonada y el grito característico del llanero. Las fiestas llaneras celebran el joropo, arpa, cuatro, maracas y contrapunteo. La gastronomía incluye mamona (ternera a la llanera), cachama, hallacas. El Santuario de Fauna y Flora Cinaruco es área protegida de sabana inundable. Arauca es tierra de horizontes amplios y libertad.',
      climate: 'Cálido (24-34°C), con época seca e invierno llanero (inundaciones)',
      bestTime: 'Diciembre-marzo (seco, mejor para recorrer); julio (Torneo Internacional del Joropo)',
      population: '270.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Experiencia Llanera',
        duration: '3 días / 2 noches',
        price: '$680.000 COP',
        description: 'Vive la cultura llanera auténtica en hatos tradicionales.',
        image: 'https://posadasrurales.co/9898-large_default/finca-maturi-san-luis-de-palenque-casanare.jpg',
        includes: ['Hato llanero', 'Alimentación completa', 'Actividades', 'Cabalgatas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada al Llano',
            activities: ['Traslado a hato', 'Cabalgata', 'Ordeño', 'Joropo', 'Fogata']
          },
          {
            day: 2,
            title: 'Sabana y Fauna',
            activities: ['Safari fotográfico', 'Avistamiento corocoras', 'Pesca deportiva', 'Mamona', 'Atardecer']
          },
          {
            day: 3,
            title: 'Vaquería',
            activities: ['Trabajo de llano', 'Doma', 'Artesanías', 'Regreso']
          }
        ]
      },
      {
        name: 'Atardecer Llanero Premium',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Contempla el atardecer más hermoso de Colombia en la sabana infinita.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTYTLCqscD1sYBhjQGTzbtkN9G43qmDnZBvg&s',
        includes: ['Hato boutique', 'Alimentación gourmet', 'Cabalgata atardecer', 'Joropo', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Sabana Dorada',
            activities: ['Llegada hato', 'Cabalgata hacia la sabana', 'Atardecer infinito (espectáculo natural)', 'Mamona gourmet', 'Joropo bajo estrellas', 'Contrapunteo']
          },
          {
            day: 2,
            title: 'Amanecer Llanero',
            activities: ['Amanecer en la sabana', 'Avistamiento aves', 'Desayuno campestre', 'Regreso']
          }
        ]
      },
      {
        name: 'Corocoras en Vuelo',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Observa las parvadas de corocoras rojas tiñendo el cielo al amanecer y atardecer.',
        image: 'https://i.pinimg.com/564x/4c/c0/7e/4cc07e41c51aad344e8fba38ab562aac.jpg',
        includes: ['Transporte 4x4', 'Guía ornitólogo', 'Desayuno', 'Binoculares'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Aves',
            activities: ['Salida madrugada', 'Punto de observación corocoras', 'Amanecer con parvadas rojas', 'Desayuno llanero', 'Sabana inundable', 'Otras aves (garzas, patos, águilas)', 'Atardecer segundo vuelo', 'Regreso']
          }
        ]
      },
      {
        name: 'Cabalgata Llanera Extrema',
        duration: '2 días / 1 noche',
        price: '$480.000 COP',
        description: 'Cabalga por la sabana como un llanero de verdad, paisajes sin fin.',
        image: 'https://cunaguarotravel.co/wp-content/uploads/2024/03/HATO-BORAL-CABALLO-Y-SABANA-caballos-768x768.jpg',
        includes: ['Caballo entrenado', 'Guía llanero', 'Alojamiento hato', 'Comidas', 'Equipo'],
        itinerary: [
          {
            day: 1,
            title: 'Primera Jornada',
            activities: ['Preparación caballo', 'Cabalgata 4 horas', 'Cruce caños', 'Almuerzo en sabana', 'Continuación cabalgata', 'Llegada hato', 'Joropo']
          },
          {
            day: 2,
            title: 'Regreso',
            activities: ['Cabalgata matutina', 'Avistamiento fauna', 'Descanso', 'Regreso']
          }
        ]
      },
      {
        name: 'Safari Fotográfico Llanero',
        duration: '1 día',
        price: '$280.000 COP',
        description: 'Captura la fauna y paisajes del llano: venados, chigüiros, caimanes y aves.',
        image: 'https://cloudfront-us-east-1.images.arcpublishing.com/elespectador/YSF73KEPDVHZRFAVDBRFQ3Z5RY.jpg',
        includes: ['Transporte 4x4', 'Guía naturalista', 'Almuerzo', 'Puntos estratégicos'],
        itinerary: [
          {
            day: 1,
            title: 'Safari Llanero',
            activities: ['Salida temprano', 'Búsqueda venados sabaneros', 'Chigüiros (capibara)', 'Garzas y aves acuáticas', 'Caimanes llaneros', 'Almuerzo en hato', 'Atardecer fotográfico', 'Regreso']
          }
        ]
      },
      {
        name: 'Pesca Deportiva Río Arauca',
        duration: '1 día',
        price: '$250.000 COP',
        description: 'Pesca cachama, bagre y otras especies del río fronterizo Arauca.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.MS-oRhPZzgL1225HUrBVrAHaDx?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Bote', 'Equipo de pesca', 'Guía pescador', 'Almuerzo pescado', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Jornada de Pesca',
            activities: ['Salida al Río Arauca', 'Pesca deportiva', 'Cachama, bagre, pavón', 'Técnicas llaneras', 'Almuerzo con la pesca', 'Preparación pescado fresco', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Llanero', 
        type: 'Comida llanera', 
        priceRange: 'Desde $30.000 hasta $50.000 COP', 
        description: 'Restaurante tradicional con mamona y cachama.', 
        image: 'https://degusta-pictures-hd.b-cdn.net/3_586_r_0.jpg?v=20', 
        specialties: ['Mamona', 'Cachama', 'Palo a pique'], 
        rating: 4.3 
      }
    ],
    gastronomy: {
      description: 'La cocina araucana es canto puro al llano infinito, donde la cultura llanera venezolana y colombiana se fusionan sin fronteras. La mamona, ternera asada durante horas bajo el cielo abierto, es ritual gastronómico que reúne familias y celebra la vida ganadera. Los ríos Arauca, Casanare, Ele y Lipa proveen cachama, valentón, cajaro, sapuara, pescados de carne blanca y sabrosa. El arroz llanero se cocina con costilla salada y color hasta quedar amarillo y suelto. La influencia venezolana es inevitable por la cercanía con Apure: hallacas, cachapas, pabellón. La cultura del hato marca el ritmo: levantada antes del alba, desayuno contundente, almuerzo abundante, guarapo en las tardes mientras se canta joropo. Es gastronomía de horizonte abierto, de trabajo duro, de celebración con arpa, cuatro y maracas.',
      typicalDishes: [
        { name: 'Mamona (Ternera a la Llanera)', 
          description: 'Ritual gastronómico sagrado del llano donde ternera joven (de 6-10 meses) se sacrifica al amanecer, se despresa y se ensarta en varas de madera atravesando la carne de lado a lado. Las varas se clavan alrededor de brasas de leña de guayacán o roble, inclinadas para que la carne se ase lentamente por calor indirecto durante 6-8 horas. Se voltea cada tanto, se baña con salmuera, y el humo de la leña le da sabor ahumado característico. Las diferentes partes tienen nombres llaneros: rabo, lengua, chunchurria, ubre, lomo, costilla. Se sirve con yuca cocida, plátano maduro, ensalada de tomate y cebolla, ají llanero. Comerla es celebración comunitaria, acompañada de guarapo, música llanera y conversación bajo los árboles.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2020/11/Mamona-o-ternera-a-la-llanera-receta.jpg', 
          price: '$35.000 - $60.000 COP' 
        },
        { name: 'Cachama Frita', 
          description: 'Cachama, pez grande de río de hasta 20 kilos, de escamas plateadas y carne blanca, se corta en filetes gruesos o rodajas, se adoba con sal, ajo, comino y limón, se enharina ligeramente y se fríe en aceite bien caliente hasta quedar dorada y crujiente por fuera, jugosa por dentro. Se sirve con arroz llanero (arroz amarillo con costilla), patacones de plátano verde, yuca frita, ensalada y ají. La cachama es pescado noble de los ríos llaneros, especialmente abundante en época de subienda. Su carne es suave, con pocas espinas grandes. Se pesca con atarraya en los raudales, actividad que requiere fuerza y técnica llanera.', 
          image: 'https://caracol.com.co/resizer/KP_joVdyTFgBN54PkhBOeU7Psao=/arc-photo-prisaradioco/arc2-prod/public/5ECEWWZR4NL3LJDQIEASH4YHAQ.jpg', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Arroz Llanero con Costilla Salada', 
          description: 'Arroz tradicional del llano cocinado con costilla de res salada y secada al sol (conservación tradicional antes de la refrigeración), que aporta sabor salado intenso. Se sofríe la costilla con cebolla larga, ajo, tomate y color (onoto), se agrega el arroz y agua, cocinando hasta que queda suelto, amarillo brillante, cada grano impregnado de sabor. Se sirve como acompañamiento de mamona, pescado frito, carne asada o huevos fritos. Es arroz de sabor fuerte, característico del llano, diferente al arroz blanco suave del resto de Colombia. En cada hato se prepara en grandes cantidades para alimentar a los trabajadores.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTS7qpEFC2UpJiq-KrHqVW2Aw3lJwrK6dT_A&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Pisillo de Chigüiro', 
          description: 'El chigüiro (capibara), roedor gigante de los llanos, se caza legalmente en temporada, su carne se seca al sol cortada en tiras delgadas (cecina), luego se desmecha finamente quedando como hilos. Este pisillo se sofríe con cebolla larga, tomate, ají dulce y color, quedando dorado, aromático. Se sirve con arroz, plátano maduro y yuca, o se usa como relleno de arepas y empanadas. El chigüiro tiene carne roja similar a res pero más magra, de sabor particular. Es tradición llanera ancestral, permitida durante Semana Santa cuando la Iglesia lo consideraba "pescado" por vivir en el agua. Es plato especial, no cotidiano.', 
          image: 'https://cdn.yoo.rs/uploads/157996/photos/1590252241-chiguire_1590252241.jpg', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Hayaca Llanera', 
          description: 'Versión llanera de la hallaca venezolana, preparación navideña heredada del lado venezolano del llano. Masa de maíz amarillo coloreada con onoto, extendida sobre hoja de plátano, rellena con guiso de carne de res, cerdo, gallina, alcaparras, pasas, aceitunas, pimentón, cebolla, huevo duro. Se envuelve, se amarra y se cocina en agua. La diferencia con la venezolana está en las proporciones de ingredientes y el punto de cocción de la masa. En Arauca se prepara en diciembre, ritual familiar que une a varias generaciones cocinando juntas, preparando docenas que se reparten entre amigos y vecinos.', 
          image: 'https://cdn-ilddihb.nitrocdn.com/MgqZCGPEMHvMRLsisMUCAIMWvgGMxqaj/assets/images/optimized/rev-b739e33/www.goya.com/wp-content/uploads/2021/11/hallacas-900x900.jpg', 
          price: '$12.000 - $20.000 COP' 
        },
        { name: 'Sancocho de Gallina Llanero', 
          description: 'Gallina criolla de patio (que anda libre picoteando en los corrales del hato) se cocina en olla grande con yuca, plátano verde, plátano maduro, mazorca, papa criolla, cebolla larga, ajo, cilantro cimarrón. El caldo es dorado, aromático, la gallina tierna después de cocción larga. Se sirve bien caliente con arroz blanco, aguacate, ají llanero y limón. Es sancocho de domingo, de celebración, de reunión familiar. La diferencia con otros sancochos colombianos está en que el llanero lleva plátano maduro además del verde, dándole toque dulce característico. Se cocina en fogón de leña cuando es posible, para sabor ahumado sutil.', 
          image: 'https://recetasdemicolombia.com/wp-content/uploads/2019/10/sancocho-llanero.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Pabellón Criollo Llanero', 
          description: 'Plato venezolano adoptado en Arauca fronteriza, que combina arroz blanco, caraotas negras (frijol negro guisado con cebolla, ajo, comino), carne mechada (res desmechada guisada), plátano maduro frito en tajadas y huevo frito encima. Cada elemento se cocina por separado y se sirve junto en el mismo plato formando composición colorida. La carne mechada es falda de res cocinada lentamente hasta poder desmechar, luego guisada con tomate, cebolla, pimentón. Es plato completo, contundente, que representa la fusión cultural entre Colombia y Venezuela en la región fronteriza del Arauca.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMSk7lFoH1d6COb5wSEyfPBMxuroiPCkGoxg&s', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Picadillo Llanero', 
          description: 'Mezcla de carne de res molida, plátano maduro picado en cubitos, papa en cubitos, zanahoria, arveja, todo guisado con cebolla, tomate, ajo, comino y color hasta quedar jugoso pero no caldoso. Es plato versátil que se sirve con arroz blanco y huevo frito para almuerzo, o se usa como relleno de empanadas, arepas rellenas, carimañolas. El toque llanero está en agregar plátano maduro que le da dulzor característico. Es comida de diario en los hatos, preparada en grandes cantidades para alimentar a vaqueros y trabajadores después de la jornada en la sabana.', 
          image: 'https://media-cdn.tripadvisor.com/media/photo-s/2c/e3/f7/96/picadillo-llanero.jpg', 
          price: '$15.000 - $28.000 COP' 
        }
      ],
      drinks: [
        {
          name: 'Guarapo de Caña Llanero',
          description: 'Jugo de caña de azúcar ligeramente fermentado. Bebida tradicional de los hatos llaneros, refrescante y energizante.',
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2024/11/guarapo-llanero.jpg',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Masato de Arroz',
          description: 'Bebida cremosa de arroz fermentado con panela y especias. Se sirve fría, típica de los llanos orientales.',
          image: 'https://www.arrozdelllano.com/wp-content/uploads/2020/06/MG_2030.jpg',
          price: '$2.000 - $4.000 COP'
        },
        {
          name: 'Chicha de Maíz',
          description: 'Bebida fermentada de maíz amarillo con panela. Tradición llanera que se consume en fiestas y celebraciones.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/03/chicha-1604-1.gif',
          price: '$2.500 - $5.000 COP'
        },
        {
          name: 'Jugo de Corozo',
          description: 'Jugo de corozo (fruta silvestre de palma) con agua y azúcar. Color naranja, sabor tropical de los llanos.',
          image: 'https://imagenes2.eltiempo.com/files/og_thumbnail/uploads/2024/02/20/65d4e89c2c395.jpeg',
          price: '$2.500 - $4.500 COP'
        },
        {
          name: 'Aguapanela con Limón',
          description: 'Bebida de panela con limón, servida fría o caliente. Reconfortante después del trabajo en la sabana.',
          image: 'https://imag.bonviveur.com/aguapanela-con-limon.jpg',
          price: '$1.500 - $3.000 COP'
        },
        {
          name: 'Jugo de Parchita',
          description: 'Jugo de maracuyá (parchita) con agua y azúcar. Refrescante y ácido, típico de los llanos orientales.',
          image: 'https://www.clarin.com/2024/06/28/-f2M6O9wV_2000x1500__1.jpg',
          price: '$3.000 - $5.000 COP'
        }
      ],
      desserts: [
        {
          name: 'Arequipe Casero Llanero',
          description: 'Dulce de leche artesanal de los hatos. Cremoso y espeso, preparado en paila de cobre. Tradición ganadera de Arauca.',
          image: 'https://confirmado.com.ve/conf/conf-upload/uploads/2016/05/img_como_hacer_dulce_de_leche_casero_23486_orig.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Dulce de Lechosa',
          description: 'Papaya verde cocida en almíbar de panela. Textura carnosa, muy dulce. Postre tradicional llanero.',
          image: 'https://comidasvenezolanas.net/wp-content/uploads/2019/06/Dulce-de-lechosa.jpg',
          price: '$6.000 - $12.000 COP'
        },
        {
          name: 'Quesillo Llanero',
          description: 'Flan de huevo con caramelo, tradición venezolana-llanera. Textura suave, se desmolda y sirve frío.',
          image: 'https://images.aws.nestle.recipes/original/0f31d65b31758692fcb2c85b7657cb56_quesillo-carnation-recetas-nestle-venezuela.jpg',
          price: '$5.000 - $10.000 COP'
        },
        {
          name: 'Majarete',
          description: 'Dulce de maíz tierno con leche de coco, canela y panela. Textura cremosa, se sirve frío en vasitos.',
          image: 'https://radiomundial.com.ve/wp-content/uploads/2018/10/el-majarete-un-antiguo-dulce-criollo-venezolano502941.jpg',
          price: '$4.000 - $8.000 COP'
        },
        {
          name: 'Cocadas Llaneras',
          description: 'Dulce de coco rallado con panela. Se moldean en bolas, textura masticable. Postre típico de los llanos.',
          image: 'https://imagenes2.eltiempo.com/files/og_thumbnail/uploads/2023/04/14/64395c5630294.png',
          price: '$2.000 - $5.000 COP'
        },
        {
          name: 'Arroz con Leche Llanero',
          description: 'Arroz cocinado en leche con panela, canela y clavos. Se sirve frío espolvoreado con canela.',
          image: 'https://cdn.colombia.com/gastronomia/2011/08/04/arroz-de-leche-1618.gif',
          price: '$5.000 - $10.000 COP'
        }
      ]
    },
    hotels: [
      { name: 'Hotel Los Colonizadores', 
        category: '3 estrellas', 
        location: 'Arauca ciudad', 
        price: '$160.000 COP/noche', 
        promo: 'Vista al río', 
        description: 'Hotel en la ciudad de Arauca.', 
        image: 'https://www.hotelcolonizador.com.ar/hotel/images/slider/hotel-slider4.jpg', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Aire'], 
        rating: 4.0 
      },
      { name: 'Hotel Fluvial Arauca', 
        category: '4 estrellas', 
        location: 'Arauca ciudad', 
        price: '$220.000 COP/noche', 
        promo: 'Desayuno llanero incluido', 
        description: 'Hotel frente al Río Arauca con vistas a Venezuela y tradición llanera.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/16/2a/ff/hotel-verano-plaza.jpg?w=900&h=500&s=1', 
        amenities: ['Piscina', 'Vista río', 'Restaurante', 'WiFi', 'AC', 'Bar'], 
        rating: 4.3 
      },
      { name: 'Hato El Viento Llanero', 
        category: 'Eco-hato', 
        location: 'Saravena', 
        price: '$300.000 COP/noche', 
        promo: 'Experiencia llanera completa', 
        description: 'Hato ganadero auténtico con cabalgatas, joropo y observación de corocoras.', 
        image: 'https://visitmycolombia.com/wp-content/uploads/2025/12/hato-berlin-casanare-meilleur-hato-llanos-colombie-1-768x512.jpg', 
        amenities: ['Cabalgatas', 'Shows joropo', 'Pesca', 'Alimentación', 'Guías'], 
        rating: 4.7 
      },
      { name: 'Hotel Tame Llanero', 
        category: '3 estrellas', 
        location: 'Tame', 
        price: '$140.000 COP/noche', 
        promo: 'Tour selva y sabana', 
        description: 'Hotel en Tame, municipio de transición entre los llanos y la selva araucana.', 
        image: 'https://tamearauca.com/wp-content/uploads/2021/05/SANTA-LUCIA_1-1.jpg', 
        amenities: ['WiFi', 'AC', 'Restaurante', 'Parqueadero', 'Tours'], 
        rating: 4.0 
      },
      { name: 'Posada Saravena Arauca', 
        category: 'Lodge', 
        location: 'Saravena', 
        price: '$160.000 COP/noche', 
        promo: 'Tour río Arauca gratis', 
        description: 'Lodge familiar en Saravena con excursiones a la fauna llanera y pesca deportiva.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/5e/97/52/la-xalca-hotel.jpg?w=400&h=-1&s=1', 
        amenities: ['WiFi', 'Restaurante', 'Tours fauna', 'Pesca', 'AC'], 
        rating: 4.1 
      },
      { name: 'Hostal Joropo Arauca', 
        category: 'Hostal', 
        location: 'Arauca ciudad', 
        price: '$90.000 COP/noche', 
        promo: 'Noche de joropo gratis', 
        description: 'Hostal cultural con noches de joropo, arpa y contrapunteo en ambiente llanero.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/112242393.jpg?k=5700920e663deedd8887a23f6f468b7992c9d219e8518842b646b20ae3d6fe6e&o=', 
        amenities: ['WiFi', 'Música en vivo', 'Patio', 'Bar', 'Tours sabana'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Sabana Llanera', 
        description: 'Paisaje infinito de sabana con fauna silvestre y cultura ganadera.', 
        image: 'https://elparaiso.co/es/wp-content/uploads/2022/10/15-finca-el-paraiso-yopal-casanare-colombia-turismo-aventura-tradicion-plan-pasadia-cabalgata-caballos-atardecer-llanura-turistas-sabana-225.jpg', 
        hours: 'Tours desde hatos', 
        price: 'Tour $150.000 - $300.000 COP/día', 
        duration: 'Día completo' 
      },
      { name: 'Avistamiento de Corocora', 
        description: 'Observa las parvadas de corocoras, ave símbolo de los llanos.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAlJyhm3lwn1F_9ZvAzkcfyM1fmSL0evzinQ&s', 
        hours: 'Amanecer/atardecer', 
        price: 'Incluido en tours', 
        duration: '2-3 horas' 
      }
    ]
  },

  'Casanare': {
    name: 'Casanare',
    region: 'Casanare',
    description: 'Yopal llanero, caño cristales del llano, cultura vaquera y biodiversidad.',
    price: 'Desde $420.000 COP',
    image: 'https://www.triviantes.com/wp-content/uploads/2023/05/departamento-casanare-1-scaled.jpg',
    gallery: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/eb/29/e1/caption.jpg?w=400&h=400&s=1',
      'https://www.triviantes.com/wp-content/uploads/2023/05/departamento-casanare-3.jpeg',
      'https://viajaporcolombia.com/images/medium/mani-1.jpg '
    ],
    highlights: ['Yopal', 'Sabana inundable', 'Joropo', 'Hatos'],
    detailedInfo: {
      history: 'Casanare es corazón del Llano colombiano, tierra de sabanas que se inundan en invierno creando espejos de agua donde el cielo se refleja, fauna extraordinaria y cultura llanera profundamente arraigada. Yopal, la capital, es ciudad petrolera moderna pero con alma llanera. Los hatos ganaderos son experiencia auténtica donde se vive el trabajo del llano: vaquería, ordeño, cabalgatas entre venados, chigüiros, garzas y caimanes. El joropo resuena en parrandos que duran toda la noche con arpa, cuatro, maracas y contrapunteo de versos improvisados. La Ruta del Amanecer Llanero ofrece uno de los espectáculos naturales más hermosos: miles de aves levantando vuelo al amanecer tiñendo el cielo. La mamona, ternera asada lentamente, es ritual gastronómico. El Parque Natural El Tuparro (compartido con Vichada) protege selva y sabana. Las fiestas del San Juan y San Pedro celebran la tradición.',
      climate: 'Cálido (24-35°C), con estación seca y lluviosa (inundaciones)',
      bestTime: 'Diciembre-marzo (seco, mejor vías); abril-mayo (inundación espectacular)',
      population: '400.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Hato Llanero Casanare',
        duration: '3 días / 2 noches',
        price: '$750.000 COP',
        description: 'Vive la experiencia completa del llano en hatos tradicionales.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEOboAxECBtvBCWaDrR1sMmN1cRFwRqYiS1A&s',
        includes: ['Hato completo', 'Todas las comidas', 'Actividades llaneras', 'Cabalgatas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Inmersión Llanera',
            activities: ['Llegada hato', 'Cabalgata inicial', 'Ordeño', 'Joropo nocturno', 'Mamona']
          },
          {
            day: 2,
            title: 'Sabana y Fauna',
            activities: ['Amanecer llanero', 'Safari fauna', 'Pesca cachama', 'Vaquería', 'Atardecer']
          },
          {
            day: 3,
            title: 'Cultura Llanera',
            activities: ['Trabajo de llano', 'Artesanía', 'Coleo', 'Regreso Yopal']
          }
        ]
      },
      {
        name: 'Ruta del Amanecer Llanero',
        duration: '1 día',
        price: '$240.000 COP',
        description: 'Contempla el amanecer más espectacular de Colombia: miles de aves en vuelo.',
        image: 'https://www.colombiatudestino.com/colombia/meta/rutadelamanecerllanero/images/images3_big.jpg',
        includes: ['Transporte 4x4', 'Guía naturalista', 'Desayuno campestre', 'Binoculares'],
        itinerary: [
          {
            day: 1,
            title: 'Amanecer Mágico',
            activities: ['Salida 4:30am', 'Punto estratégico sabana inundable', 'Amanecer llanero (cielo rojo)', 'Miles de garzas, patos, corocoras volando', 'Fotografía espectacular', 'Desayuno llanero', 'Regreso Yopal']
          }
        ]
      },
      {
        name: 'Yopal y Cultura Urbana Llanera',
        duration: '1 día',
        price: '$150.000 COP',
        description: 'Conoce la capital casanareña, mezcla de modernidad petrolera y alma llanera.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCEhXZJY2W-PEKj7krYEHjJS45Cjl13v7fow&s',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entradas'],
        itinerary: [
          {
            day: 1,
            title: 'Yopal Moderno',
            activities: ['Centro de Yopal', 'Monumento al Coleo', 'Malecón de Yopal', 'Parque La Iguana', 'Almuerzo mamona', 'Mercado local', 'Artesanías llaneras', 'Regreso']
          }
        ]
      },
      {
        name: 'Coleo Llanero Experiencia',
        duration: '1 día',
        price: '$200.000 COP',
        description: 'Vive el coleo, deporte nacional llanero donde jinetes derriban toros a galope.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb4qe8YZjSJFoq0ypzh-wSo8k9ODyfFAk9nw&s',
        includes: ['Transporte', 'Entrada manga coleo', 'Almuerzo', 'Bebidas'],
        itinerary: [
          {
            day: 1,
            title: 'Coleo y Tradición',
            activities: ['Manga de coleo', 'Explicación del deporte', 'Competencia coleo', 'Jinetes expertos', 'Cabalgatas', 'Almuerzo con los coleadores', 'Joropo en vivo', 'Regreso']
          }
        ]
      },
      {
        name: 'Sabana Inundada en Invierno',
        duration: '2 días / 1 noche',
        price: '$580.000 COP',
        description: 'Descubre la sabana inundada (abril-mayo), espejo de agua donde el cielo se refleja.',
        image: 'https://www.imeditores.com/banocc/orinoquia/display_image.php?src=fotos/450x500/104A.jpg',
        includes: ['Hato', 'Alimentación', 'Bote', 'Guía', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Sabana Espejo',
            activities: ['Llegada hato', 'Paseo en bote sabana inundada', 'Reflejo del cielo en agua', 'Fauna acuática', 'Atardecer mágico', 'Noche en hato']
          },
          {
            day: 2,
            title: 'Amanecer Acuático',
            activities: ['Amanecer en bote', 'Aves pescando', 'Caimanes', 'Regreso']
          }
        ]
      },
      {
        name: 'Pesca de Cachama',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Pesca deportiva de cachama, el pescado más apetecido del llano.',
        image: 'https://i.ytimg.com/vi/Jh2qq9Qn4Hw/maxresdefault.jpg',
        includes: ['Transporte', 'Equipo pesca', 'Guía pescador', 'Almuerzo con la pesca'],
        itinerary: [
          {
            day: 1,
            title: 'Jornada de Pesca',
            activities: ['Caño o río', 'Técnicas de pesca llanera', 'Pesca cachama', 'Preparación pescado fresco', 'Almuerzo cachama frita', 'Relax en el agua', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Guatapé Llanero', 
        type: 'Comida llanera',
        priceRange: 'Desde $15.000 hasta $30.000 COP', 
        description: 'Restaurante tradicional con ambiente de hato.',
        image: 'https://revistadiners.com.co/wp-content/smush-webp/2025/07/guatape_1200x800_restaurantes_1200x800_2024.jpg.webp', 
        specialties: ['Mamona', 'Cachama', 'Palo a pique'], 
        rating: 4.4 
      },
      { name: 'La Mamona de Yopal', 
        type: 'Parrilla llanera', 
        priceRange: 'Desde $20.000 hasta $40.000 COP', 
        description: 'Especialistas en mamona asada al estilo tradicional.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlCLn08u6KaAapmRGvRN5J5qLpsUqutt2v2g&s', 
        specialties: ['Mamona', 'Ternera a la llanera', 'Costilla asada'], 
        rating: 4.5 
      },
      { name: 'Donde Juancho', 
        type: 'Comida casera', 
        priceRange: 'Desde $10.000 hasta $50.000 COP', 
        description: 'Comida llanera casera y económica.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/1f/5f/13/nuestras-instalaciones.jpg?w=900&h=500&s=1', 
        specialties: ['Palo a pique', 'Viudo de pescado', 'Caldo de costilla'], 
        rating: 4.2 
      },
      { name: 'Asadero El Llano', 
        type: 'Pescados y carnes', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Pescados frescos del río y carnes llaneras.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/a6/e3/4e/interior-do-restaurante.jpg?w=900&h=500&s=1', 
        specialties: ['Cachama frita', 'Mamona', 'Bocachico'], 
        rating: 4.3 
      },
      { name: 'La Casona Llanera', 
        type: 'Comida regional', 
        priceRange: 'Desde $15.000 hasta $60.000 COP', 
        description: 'Ambiente tradicional con música llanera en vivo.', 
        image: 'https://content.skyscnr.com/available/1968675945/1968675945_WxH.jpg', 
        specialties: ['Hallaca llanera', 'Picadillo', 'Ternera sudada'], 
        rating: 4.4 
      }
    ],
    gastronomy: {
      description: 'La cocina casanareña es esencia pura del llano colombiano, donde la tradición ganadera dicta el ritmo de la mesa. Yopal, Paz de Ariporo, Hato Corozal son pueblos llaneros donde la mamona se asa cada fin de semana mientras suenan arpas, cuatros y maracas. Los ríos Meta, Casanare, Ariporo, Cravo Sur proveen cachama, bagre, bocachico, payara. El palo a pique, arroz cocinado en paila de hierro sobre fogón de leña, es técnica ancestral que le da sabor ahumado único. La yuca brava se procesa artesanalmente para hacer casabe, herencia indígena. Las mañanas llaneras empiezan antes del alba con caldo de costilla, arepas de maíz, chocolate o café cerrero. Es cocina de trabajo duro en la sabana, de coleo los domingos, de parrandos que duran hasta que sale el sol.',
      typicalDishes: [
        { name: 'Mamona Casanareña', 
          description: 'La mamona alcanza su máxima expresión en Casanare, donde se considera arte transmitido de abuelos a nietos. Ternera de 8-12 meses se sacrifica al amanecer, se despresa y cada parte (costilla, lomo, brazuelo, pecho, chunchullo, ubre, lengua, rabo) se ensarta en varas de madera gruesa que se clavan alrededor de un círculo de brasas de carbón vegetal o leña de guayacán. La carne se asa lentamente durante 6-8 horas bajo el sol llanero, volteándola, bañándola con salmuera, controlando el calor. El resultado es carne ahumada, jugosa, tierna, con sabor incomparable. Se sirve con yuca, plátano, ensalada, ají llanero y guarapo. Comerla es celebración comunitaria bajo los samanes.', 
          image: 'https://images.rappi.com/restaurants_background/2-1732228801109.jpg', 
          price: '$40.000 - $70.000 COP' 
        },
        { name: 'Palo a Pique', 
          description: 'Plato emblemático casanareño donde arroz se cocina en paila de hierro sobre fogón de leña con carne desmechada (falda de res cocinada lentamente hasta poder desmechar), chorizo llanero picado, costilla salada, cebolla larga, tomate, ajo, color y especias. El secreto está en cocinar el arroz directamente sobre las brasas de leña, revolviendo constantemente con palo de madera hasta que el arroz absorbe los sabores y queda suelto, cada grano impregnado del humo de la leña y la grasa de las carnes. Se sirve acompañado de plátano maduro frito, huevo frito, aguacate. El nombre viene de cocinar con palo y picar (revolver) constantemente.', 
          image: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Palo_a_pique1.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Cachama Frita Casanareña', 
          description: 'Cachama pescada en los ríos casanareños se filetea en trozos gruesos o se corta en rodajas con espina central, se adoba con sal gruesa, ajo machacado, comino y limón del llano, se deja reposar, luego se enharina levemente con harina de trigo y se fríe en aceite de girasol hirviendo en paila grande de hierro hasta quedar dorada, crujiente, con carne blanca que se desmenuza fácilmente. Se sirve con arroz llanero amarillo, patacones gruesos, yuca cocida con mantequilla, ensalada de tomate y cebolla morada, y ají llanero picante. La cachama casanareña se distingue por su tamaño (pueden pesar hasta 25 kilos) y sabor.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1S2fl77B3KuNRCPHN04pcfkOZvoKE6OJdGg&s', 
          price: '$28.000 - $48.000 COP' 
        },
        { name: 'Hallaca Llanera', 
          description: 'Preparación navideña donde masa de maíz amarillo se extiende sobre hoja de plátano, se rellena con guiso de gallina criolla, cerdo, res, tocino, alcaparras, pasas, aceitunas, pimentón, cebolla, huevo duro, todo envuelto, amarrado y hervido. La versión casanareña se diferencia por usar gallina de patio que anda libre en los hatos, dándole sabor más intenso, y por la proporción de masa más gruesa que la venezolana. Se prepara en diciembre en ritual familiar donde varias generaciones se reúnen en la cocina durante días, preparando cientos de hallacas que se regalan a amigos, vecinos, trabajadores del hato.', 
          image: 'https://radiomundial.com.ve/wp-content/uploads/2015/12/hallacavzlana-g-011113.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Viudo de Pescado Llanero', 
          description: 'Pescado de río (bagre, valentón o cajaro) cocinado en caldo con yuca llanera, plátano verde, plátano maduro (característico del llano), mazorca tierna, cebolla larga, ajo, cilantro cimarrón y ají. El pescado se cocina entero o en trozos grandes, soltando su sabor al caldo que se espesa con la yuca. Se llama viudo porque va solo el pescado, sin mezcla de carnes. Se sirve en plato hondo con todo el caldo, acompañado de arroz blanco y ají picante. Es plato de diario en los hatos durante época de subienda cuando el pescado abunda en los ríos y caños.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmERn6svSqZ4H7NWFdzi9H4aLcaNdVEqu5tg&s', 
          price: '$22.000 - $38.000 COP'
         },
        { name: 'Caldo de Costilla Llanero', 
          description: 'Desayuno tradicional del llano preparado con costilla de res carnuda, papa criolla, yuca, cebolla larga, ajo, cilantro cimarrón, sal, cocinado en olla grande sobre fogón de leña desde la madrugada. El caldo adquiere sabor profundo de la carne y los huesos, quedando dorado, aromático, reconfortante. Se sirve bien caliente a las 5am antes de que los vaqueros salgan a trabajar en la sabana, acompañado de arepa de maíz, chocolate o café cerrero. Es combustible para el día largo de trabajo bajo el sol. Cada hato tiene su receta particular, algunas incluyen mazorca o plátano verde.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHwU0swpXAbgs34xydDRCM9ewFlh3kkaGiSQ&s',
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Picadillo con Arroz', 
          description: 'Carne de res molida guisada con plátano maduro picado en cubitos pequeños, papa criolla, zanahoria, arveja, cebolla larga, tomate, ajo, comino y color, cocinado hasta quedar jugoso pero no caldoso. El plátano maduro se deshace parcialmente dándole dulzor característico llanero. Se sirve con arroz blanco, huevo frito con yema líquida, tajadas de plátano maduro y aguacate. Es comida de diario en Yopal y pueblos casanareños, económica, rendidora, que se prepara en grandes cantidades en las cocinas de los hatos para alimentar a trabajadores y familia.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfhOdMdiyhndtvCXM7q6xFGy2qhp9X8nHlqQ&s', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Ternera Sudada Llanera', 
          description: 'Carne de ternera cortada en trozos con hueso, guisada en su propio jugo con yuca, plátano verde, papa criolla, cebolla larga, tomate, ajo, cilantro y especias, cocinada en olla tapada hasta que la carne está tierna y las viandas suaves. Es preparación más sencilla que la mamona, para días de semana, donde la carne se cocina en la cocina en lugar de asarse afuera. El caldo resultante es sabroso, se sirve junto con la carne y las viandas, acompañado de arroz blanco. Es plato casero de las familias llaneras, menos ceremonial que la mamona pero igualmente delicioso.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/ternera-a-la-llanera-1668.gif', 
          price: '$25.000 - $42.000 COP' 
        }
      ],
      drinks: [
        { name: 'Guarapo de Caña Fermentado', 
          description: 'Jugo de caña de azúcar fermentado naturalmente que se convierte en bebida espumosa, ligeramente alcohólica, refrescante y energizante. Es la bebida emblemática de los parrandos llaneros.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4cBmV0j5tQuoG7T6Y7T6Lhl63qe9fcpmeJw&s', 
          price: '$3.000 - $6.000 COP' 
        },
        { name: 'Masato de Arroz Casanareño', 
          description: 'Bebida cremosa hecha de arroz cocido, molido y fermentado con panela, canela y clavos. Refrescante y nutritiva, perfecta para el calor del llano.', 
          image: 'https://www.unacolombianaencalifornia.com/wp-content/uploads/2013/12/Masato-de-arroz-900x600.jpg', 
          price: '$4.000 - $7.000 COP' 
        },
        { name: 'Chicha de Maíz Llanera', 
          description: 'Chicha tradicional de maíz fermentado con panela, preparada artesanalmente en los hatos. Bebida ancestral de los parrandos y fiestas patronales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHEYTR5iyOWiZWx-_C6ui0pZOqiFFEz45lEg&s', 
          price: '$3.500 - $6.500 COP' 
        },
        { name: 'Jugo de Corozo', 
          description: 'Jugo de la fruta de la palma de corozo, color naranja intenso, sabor tropical único entre ácido y dulce. Rico en vitaminas y minerales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU8SkBAOgVfiFlY2EV4Pz-8c9D6ALLWCFDSw&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Aguapanela con Limón', 
          description: 'Agua caliente o fría con panela disuelta y jugo de limón del llano. Bebida hidratante y energizante consumida a toda hora en los hatos.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRla8VEg04H3WLCk5_hmjitv2lmFP0iQSAskQ&s', 
          price: '$2.500 - $5.000 COP' 
        },
        { name: 'Café Cerrero del Llano', 
          description: 'Café negro fuerte hervido en olla de peltre sobre fogón de leña, endulzado con panela. El combustible de los vaqueros desde la madrugada.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYLKtp-RZZ7MkR_akZ308UhmFHlRSUwyo2KQ&s', 
          price: '$3.000 - $5.000 COP' 
        }
      ],
      desserts: [
        { name: 'Arequipe Casero de Leche Fresca', 
          description: 'Dulce de leche preparado en paila de cobre con leche recién ordeñada de los hatos casanareños. Cremoso, intenso, con sabor a caramelo profundo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXcYTJ2lSJuU0DdzMWi5ORXUCQT4O2pXzblw&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Dulce de Guayaba con Quesillo', 
          description: 'Bocadillo de guayaba artesanal servido con quesillo fresco llanero. Combinación perfecta de dulce y salado, tradición de toda Colombia que en Casanare alcanza perfección.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXbuF9qEJouJR50UwhgTHm9qIJPPBv_8qE_Q&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Quesillo Llanero', 
          description: 'Postre tradicional hecho con leche, huevos, azúcar y caramelo, similar al flan pero con textura más firme. Preparado en moldes individuales sobre fogón.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaxT5vieWnenFb1Nd5kfAziXpHfo-IG6vDYQ&s', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Majarete', 
          description: 'Dulce cremoso de maíz tierno molido, cocinado con leche, panela, canela y clavos. Textura suave similar a natilla, sabor intenso a maíz.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRDKa9kv4sWRXjAxWxAN5WsE28QD25RaZtZw&s', 
          price: '$4.000 - $9.000 COP' 
        },
        { name: 'Cocadas de Panela', 
          description: 'Dulce tradicional de coco rallado con panela fundida, formando bolitas crujientes por fuera y melosas por dentro. Perfectas con café.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqfSnq8azLD0z-kHUqjm9n8k3A6ncpL4o68Q&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Alfandoque', 
          description: 'Dulce antiguo de panela con maní o ajonjolí, estirado formando barras duras. Tradición llanera que requiere técnica para lograr punto exacto de la panela.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwDexsPeotGkhtKHavKlCcDV5wn_Ot7-royw&s', 
          price: '$3.000 - $6.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Yopal Plaza Hotel', 
        category: '3 estrellas', 
        location: 'Yopal', 
        price: '$180.000 COP/noche', 
        promo: 'Centro de la ciudad', 
        description: 'Hotel moderno en Yopal.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-p/0f/5d/33/79/hotel-yopal-plaza.jpg', 
        amenities: ['WiFi', 'Restaurante', 'Piscina', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Hotel Llano Grande Yopal', 
        category: '4 estrellas', 
        location: 'Yopal', 
        price: '$240.000 COP/noche', 
        promo: 'Desayuno llanero + tour', 
        description: 'Hotel moderno con vista a la sabana, punto de partida para hatos y naturaleza.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ58m8jr4IyOvjP-8ErSdEaTsupW1J8l-OneA&s', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'Bar', 'Gimnasio', 'Parqueadero'], 
        rating: 4.4 
      },
      { name: 'Hato La Esperanza Casanare', 
        category: 'Eco-hato', 
        location: 'Aguazul', 
        price: '$350.000 COP/noche', 
        promo: 'Experiencia llanera completa', 
        description: 'Hato ganadero tradicional con coleo, joropo y fauna llanera en inmensas sabanas.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwgwv9jwTp7LkG3U9qkGu9R_pggzEsz77dJQ&s', 
        amenities: ['Cabalgatas', 'Coleo', 'Pesca', 'Shows', 'Todo incluido'], 
        rating: 4.8 
      },
      { name: 'Hotel Aguazul Casanare', 
        category: '3 estrellas', 
        location: 'Aguazul', 
        price: '$160.000 COP/noche', 
        promo: 'Tour fauna casanareña', 
        description: 'Hotel en Aguazul, municipio con fuertes tradiciones llaneras y petróleo.', 
        image: 'https://lh3.googleusercontent.com/p/AF1QipMg_pSKAroFv8B43iduTUSL2oOGBZP2Au9GxY3r', 
        amenities: ['WiFi', 'AC', 'Restaurante', 'Piscina', 'Parqueadero'], 
        rating: 4.1 
      },
      { name: 'Lodge Tauramena Ecológico', 
        category: 'Lodge', 
        location: 'Tauramena', 
        price: '$200.000 COP/noche', 
        promo: 'Tour pesca deportiva', 
        description: 'Lodge en Tauramena con pesca deportiva en ríos de los llanos casanareños.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6qjN77qZS67cH5YmK51hgv9rnLhDwlot7lw&s', 
        amenities: ['Pesca deportiva', 'Restaurante', 'WiFi', 'Tours', 'Naturaleza'], 
        rating: 4.3 
      },
      { name: 'Hostal Amanecer Llanero', 
        category: 'Hostal', 
        location: 'Yopal', 
        price: '$100.000 COP/noche', 
        promo: 'Tour amanecer llanero', 
        description: 'Hostal con ambiente llanero auténtico y paquetes de amanecer fotográfico.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnst1vCFzfIP0suW_3GBNg40fHNL85wrKfoA&s', 
        amenities: ['WiFi', 'Tours amanecer', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
    ],
    touristSites: [
      { name: 'Hatos Llaneros', 
        description: 'Experiencia auténtica de vida llanera con fauna y cultura ganadera.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Rkc5LMVhe6BXK-B3RbJenRkojGU1zrFh_A&s', 
        hours: 'Paquetes completos', 
        price: '$200.000 - $400.000 COP/día', 
        duration: '2-3 días' 
      },
      { name: 'Ruta del Amanecer Llanero', 
        description: 'Espectáculo natural de miles de aves al amanecer.', 
        image: 'https://www.viveelmeta.com/wp-content/uploads/2018/06/Ruta-amanecer-llanero-1.jpg', 
        hours: '5am-7am', 
        price: 'Incluido en tours', 
        duration: '2-3 horas' 
      }
    ]
  },

  'Caquetá': {
    name: 'Caquetá',
    region: 'Caquetá',
    description: 'Florencia amazónica, Chiribiquete, selva y puerta a la Amazonía.',
    price: 'Desde $480.000 COP',
    image: 'https://tse2.mm.bing.net/th/id/OIP.U6zJHjo1wTQbLJs20y9n_QHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ6F34zNANR2-N_wMcolZKKi-1cve9KAYYeg&s',
      'https://colombia.co/sites/default/files/2024-12/banner-caqueta.jpg',
      'https://www.triviantes.com/wp-content/uploads/2023/03/departamento-caqueta-12.jpg'
    ],
    highlights: ['Florencia', 'Chiribiquete', 'Selva amazónica', 'Ríos'],
    detailedInfo: {
      history: 'Caquetá es la puerta de entrada a la Amazonía colombiana, departamento de selvas espesas, ríos caudalosos, biodiversidad desbordante y el misterioso Parque Nacional Natural Serranía de Chiribiquete, la zona protegida más grande de Colombia con tepuyes (mesetas) y arte rupestre de 20.000 años de antigüedad que fue declarado Patrimonio de la Humanidad. Florencia, la capital, es ciudad amazónica con ambiente cálido, malecón sobre el río Hacha y gastronomía selvática. El Parque Temático Ecoturístico Cueva de los Guácharos protege aves nocturnas y cavernas. Los ríos Caquetá, Orteguaza y Pescado son arterias vitales. La colonización trajo campesinos que hoy conviven con comunidades indígenas. La selva ofrece ecoturismo, avistamiento de fauna (monos, dantas, aves), pesca deportiva y medicina tradicional. El mojojoy, larva de escarabajo, es delicia local. Las cascadas de Santana y el Cañón del Río Suaza son joyas naturales.',
      climate: 'Tropical húmedo (22-32°C), lluvia todo el año',
      bestTime: 'Diciembre-marzo (menos lluvia); todo el año para selva',
      population: '500.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Amazonía Caqueteña',
        duration: '3 días / 2 noches',
        price: '$680.000 COP',
        description: 'Explora la selva amazónica desde Florencia.',
        image: 'https://colombia.co/sites/default/files/2024-12/banner-caqueta.jpg',
        includes: ['Hotel', 'Alimentación', 'Tours selva', 'Guías nativos', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Florencia',
            activities: ['Llegada', 'Malecón río Hacha', 'Mercado local', 'Gastronomía amazónica']
          },
          {
            day: 2,
            title: 'Inmersión Selvática',
            activities: ['Caminata selva', 'Avistamiento fauna', 'Comunidad indígena', 'Medicina tradicional', 'Pesca']
          },
          {
            day: 3,
            title: 'Cascadas',
            activities: ['Cascadas de Santana', 'Baño natural', 'Regreso']
          }
        ]
      },
      {
        name: 'Selva Profunda Aventura',
        duration: '4 días / 3 noches',
        price: '$980.000 COP',
        description: 'Expedición profunda a la selva amazónica, fauna exótica y supervivencia.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/06/1b/2f/caption.jpg?w=1200&h=-1&s=1',
        includes: ['Alojamiento selvático', 'Alimentación completa', 'Guía indígena experto', 'Equipo selva', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada Selva',
            activities: ['Salida Florencia', 'Caminata inicial', 'Campamento base', 'Nocturno selvático', 'Sonidos de la selva']
          },
          {
            day: 2,
            title: 'Fauna Amazónica',
            activities: ['Búsqueda monos', 'Aves exóticas', 'Reptiles', 'Plantas medicinales', 'Pesca pirañas', 'Noche en hamacas']
          },
          {
            day: 3,
            title: 'Supervivencia',
            activities: ['Técnicas supervivencia', 'Construcción refugio', 'Agua potable', 'Alimentos selva', 'Medicina natural']
          },
          {
            day: 4,
            title: 'Regreso',
            activities: ['Últimas fotos', 'Regreso Florencia']
          }
        ]
      },
      {
        name: 'Cueva de los Guácharos',
        duration: '1 día',
        price: '$190.000 COP',
        description: 'Explora las cavernas habitadas por guácharos, aves nocturnas únicas.',
        image: 'https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2013/07/David_Paez.jpg',
        includes: ['Transporte', 'Guía espeleólogo', 'Entrada parque', 'Linternas', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Cavernas Misteriosas',
            activities: ['Parque Cueva de los Guácharos', 'Caminata ecológica', 'Entrada a cueva', 'Guácharos (aves ciegas nocturnas)', 'Formaciones geológicas', 'Almuerzo campestre', 'Regreso']
          }
        ]
      },
      {
        name: 'Río Orteguaza Aventura',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Navega el río Orteguaza, pesca, comunidades ribereñas y naturaleza.',
        image: 'https://colombia.travel/sites/default/files/El%20ferry%20de%20marco%20polo%2C%20Caqueta%3B%20Cortesia%20Mario%20Carvajal%20%282%29.jpg',
        includes: ['Bote', 'Alimentación', 'Guía local', 'Pesca', 'Alojamiento ribereño'],
        itinerary: [
          {
            day: 1,
            title: 'Río Abajo',
            activities: ['Navegación río Orteguaza', 'Paisajes selváticos', 'Pesca deportiva', 'Comunidad ribereña', 'Noche en maloca']
          },
          {
            day: 2,
            title: 'Regreso',
            activities: ['Amanecer amazónico', 'Avistamiento aves', 'Regreso Florencia']
          }
        ]
      },
      {
        name: 'Comunidad Indígena Inmersión',
        duration: '2 días / 1 noche',
        price: '$580.000 COP',
        description: 'Vive con comunidad indígena amazónica, aprende tradiciones y cosmovisión.',
        image: 'https://imagenes2.eltiempo.com/files/image_1200_675/uploads/2018/09/04/5b8f2ef774b30.jpeg',
        includes: ['Alojamiento comunitario', 'Alimentación tradicional', 'Guía indígena', 'Actividades', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Comunidad',
            activities: ['Bienvenida tradicional', 'Maloca comunitaria', 'Artesanías', 'Medicina ancestral', 'Yuca brava procesamiento', 'Ritual nocturno']
          },
          {
            day: 2,
            title: 'Conocimiento Ancestral',
            activities: ['Pesca tradicional', 'Plantas sagradas', 'Cosmovisión indígena', 'Despedida', 'Regreso']
          }
        ]
      },
      {
        name: 'Cascadas de Santana',
        duration: '1 día',
        price: '$170.000 COP',
        description: 'Disfruta las cascadas más hermosas del Caquetá, baño natural y ecoturismo.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/9d/f0/b7/cascada-santa-ana.jpg?w=900&h=500&s=1',
        includes: ['Transporte', 'Guía', 'Entrada', 'Almuerzo'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Cascadas',
            activities: ['Salida Florencia', 'Caminata ecológica', 'Cascadas de Santana', 'Baño en pozos naturales', 'Observación flora', 'Almuerzo típico', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Mojojoy', 
        type: 'Comida amazónica', 
        priceRange: 'Desde $15.000 hasta $40.000 COP', 
        description: 'Restaurante con gastronomía típica amazónica.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/13/8c/64/ec/photo1jpg.jpg', 
        specialties: ['Gamitana', 'Pirarucú', 'Mojojoy'], 
        rating: 4.3 
      },
      { name: 'Maloca Amazónica', 
        type: 'Comida regional', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Ambiente selvático con comida tradicional caqueteña.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/645992303.jpg?k=95d95ab5226fc31af6ac4993040e8bfe5527ff93e2855d34379f688c408827df&o=', 
        specialties: ['Patarashca', 'Sudado de pirarucú', 'Fariña'], 
        rating: 4.4 
      },
      { name: 'Donde Doña Rosa', 
        type: 'Comida casera', 
        priceRange: 'Desde $10.000 hasta $40.000 COP', 
        description: 'Comida amazónica casera y auténtica.', 
        image: 'https://static.wixstatic.com/media/25e173_1c44d8e063204ebf85a141d195e6c1c1~mv2.jpg/v1/fill/w_560,h_422,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/25e173_1c44d8e063204ebf85a141d195e6c1c1~mv2.jpg', 
        specialties: ['Sancocho de gallina', 'Tamales de pescado', 'Casabe'], 
        rating: 4.1 
      },
      { name: 'Sabor Amazónico', 
        type: 'Pescados', 
        priceRange: 'Desde $25.000 hasta $60.000 COP', 
        description: 'Especialistas en pescados del río Caquetá.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEGV4F0cAvMoyOEhMNEt7feQUJZyWmm41jxw&s', 
        specialties: ['Gamitana asada', 'Fariña con pescado', 'Tucunaré'], 
        rating: 4.2 
      },
      { name: 'La Selva Verde', 
        type: 'Comida regional', 
        priceRange: 'Desde $15.000 hasta $40.000 COP', 
        description: 'Cocina que fusiona lo andino con lo amazónico.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/6e/13/80/rainforest-rooms.jpg?w=700&h=-1&s=1', 
        specialties: ['Mojojoy asado', 'Sancocho con chontaduro', 'Frutas amazónicas'], 
        rating: 4.3 
      }
    ],
    gastronomy: {
      description: 'La cocina caqueteña es puerta de entrada a la Amazonía colombiana, donde la selva provee ingredientes que no existen en ninguna otra región. Florencia, capital en transición entre Andes y Amazonía, y San Vicente del Caguán son centros de gastronomía que fusiona tradición andina con ingredientes amazónicos. Los ríos Caquetá, Caguán, Orteguaza son autopistas líquidas llenas de gamitana, tambaquí, pirarucú, bagre. El mojojoy, larva blanca de escarabajo que crece en palmeras muertas, es delicatessen indígena rica en proteína. Frutas desconocidas para el resto de Colombia explotan en sabores: copoazú, arazá, cocona, caimarón. La yuca brava se procesa para hacer fariña y casabe. Es cocina de colonos, indígenas y campesinos que aprendieron a comer de la selva.',
      typicalDishes: [
        { name: 'Gamitana Asada', 
          description: 'La gamitana es pez grande de escamas grises que puede pesar hasta 30 kilos, abundante en el río Caquetá y sus afluentes. Se limpia, se sazona con sal gruesa, ajo machacado, comino y limón amazónico, se deja reposar, luego se asa sobre parrilla de varetas de madera verde (para que no se quemen) colocada sobre brasas de leña de la selva. La carne es blanca, firme, jugosa, con sabor suave que absorbe el humo de la leña. Se sirve con yuca amazónica cocida (más grande y almidonada que la andina), plátano verde asado, ají de cocona (fruta ácida amazónica) y fariña tostada para espolvorear. Es plato de celebración en las comunidades ribereñas.', 
          image: 'https://cms2.vitapp.com/wp-content/uploads/2020/05/Gamitana-frita-.jpg', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Mojojoy Asado', 
          description: 'El mojojoy es larva gruesa del escarabajo del chontaduro que vive en troncos de palma en descomposición. Tiene cuerpo blanco cremoso, cabeza negra, y puede medir hasta 10 cm. Se extrae de los troncos, se lava, y se ensarta vivo en palitos de madera para asarlo sobre brasas hasta que la piel exterior queda crujiente y el interior cremoso. El sabor es intenso, graso (alto contenido de grasa y proteína), parecido a tuétano o mantequilla con nueces. Se come entero, mordiendo y chupando el interior. Es tradición indígena uitoto, tikuna, coreguaje, considerada medicina ancestral y afrodisíaco. No es para todos los paladares, pero es experiencia amazónica auténtica.', 
          image: 'https://oem.com.mx/elsoldehermosillo/img/19044020/1638864667/BASE_LANDSCAPE/1200/image.jpg', 
          price: '$5.000 - $8.000 COP c/u' 
        },
        { name: 'Sudado de Pirarucú', 
          description: 'El pirarucú (paiche) es uno de los peces de agua dulce más grandes del mundo, puede pesar hasta 200 kilos, pescado en el río Caquetá. Su carne se corta en filetes o trozos grandes y se cocina sudada en olla con yuca, plátano verde, cebolla larga, tomate, ají dulce, cilantro cimarrón, formando caldo aromático. La carne del pirarucú es firme, blanca, de textura casi carnosa, completamente diferente a otros pescados. Se sirve en plato hondo con el caldo, acompañado de arroz blanco y ají de cocona. Es plato especial porque el pirarucú no se pesca todos los días, requiere permisos especiales por estar en peligro.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmsFT0Yj1pNEWDATC-Ew6nXTfHN58jBtvTtg&s', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Fariña con Pescado Frito', 
          description: 'La fariña es harina gruesa tostada hecha de yuca brava (venenosa si no se procesa) que las comunidades indígenas procesan rallando, exprimiendo en sebucán para eliminar el ácido cianhídrico, y tostando en budare grande hasta quedar dorada, crocante, con textura granulada. Se sirve como acompañamiento de pescado frito (gamitana, bagre, pintadillo), espolvoreándola sobre el pescado caliente donde absorbe la grasa y se mezcla con el jugo del limón y el ají. También se come sola, en sopas, mezclada con agua formando una especie de atol. Es el "pan" de la Amazonía, alimento básico de las comunidades ribereñas, transportable y durable.', 
          image: 'https://img-global.cpcdn.com/recipes/f7f6bae6bbcb25cf/200x200f0.514858_0.533386_1.13508q80/merluza-frita-pasadas-por-harina-foto-principal.jpg', 
          price: '$18.000 - $30.000 COP' 
        },
        { name: 'Patarashca de Mojarra', 
          description: 'Preparación ancestral amazónica donde mojarra o cualquier pescado pequeño se limpia, se adoba con sal, ajo y ají amazónico, se rellena con cebolla larga, tomate, cilantro cimarrón, luego se envuelve completamente en hojas grandes de bijao (parecidas al plátano pero más aromáticas), se amarra con bejuco y se asa sobre brasas o parrilla durante 20-30 minutos. El pescado se cocina al vapor dentro de las hojas, absorbiendo su aroma, quedando jugoso, aromático, casi deshecho. Se abre en la mesa, desprendiendo vapor perfumado, y se come directamente de las hojas con yuca y plátano. Es técnica indígena preservada en Florencia y San Vicente.', 
          image: 'https://i.pinimg.com/736x/a0/a3/75/a0a3751fd909848021e28cf28205ae9f.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Casabe con Ají de Hormiga Culona', 
          description: 'El casabe es tortilla crujiente y delgada hecha de yuca brava rallada, exprimida para eliminar venenos, y tostada en budare grande formando discos de 40-50 cm de diámetro. Se sirve quebrado en pedazos, acompañado de ají hecho con hormigas culonas tostadas y molidas, mezcladas con cilantro, cebolla, tomate y jugo de limón. El casabe es crocante, de sabor neutro, perfecto para mojar en ajíes, carnes, pescados. Las hormigas le dan sabor intenso, terroso, único. Es fusión de tradiciones indígenas amazónicas y andinas (las hormigas vienen del Huila). Se come como pasabocas o acompañamiento.', 
          image: 'https://caracoltv.brightspotcdn.com/dims4/default/a2ddfa1/2147483647/strip/true/crop/1600x899+0+84/resize/568x319!/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F7b%2Ff2%2F6a171ca04678bc8bf38277cc9ab4%2Fwhatsapp-image-2023-07-18-at-2.09.23%20PM.jpeg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Sancocho de Gallina con Chontaduro', 
          description: 'Gallina criolla se cocina en sancocho tradicional con yuca, plátano verde, mazorca, pero con la adición amazónica de chontaduro (fruto de palma de color naranja, rico en vitamina A y aceites) que se agrega pelado y cortado, aportando sabor ligeramente dulce y textura harinosa. El chontaduro tiñe el caldo de color amarillo-naranja. Se sirve caliente con arroz blanco, aguacate y ají de cocona. Es sancocho de identidad caqueteña, mezcla perfecta entre tradición andina del sancocho e ingrediente amazónico del chontaduro. Cada zona del Caquetá lo prepara con variaciones según disponibilidad de ingredientes.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/sancocho-de-gallina-1594.gif', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Tamales de Pescado Caqueteños', 
          description: 'Versión amazónica del tamal donde masa de arroz cocido y molido se mezcla con pescado desmenuzado (gamitana, bagre o mojarra), cebolla larga, tomate, cilantro cimarrón, ají, color, envuelta en hojas de bijao grandes formando paquetes rectangulares que se amarran con bejuco y se cocinan en agua hirviendo. El resultado es tamal húmedo, aromático, con sabor a pescado de río y el perfume de las hojas. Se sirve caliente para desayuno o cena, acompañado de chocolate o café. Es fusión entre tamal andino tradicional y pescado amazónico, creación de colonos que adaptaron recetas de sus tierras de origen.', 
          image: 'https://assets.elgourmet.com/wp-content/uploads/2023/05/Tamal-de-pescado-5-1.jpg', 
          price: '$12.000 - $20.000 COP' 
        }
      ],
      drinks: [
        { name: 'Jugo de Copoazú', 
          description: 'Jugo de fruta amazónica de sabor entre chocolate y piña, ácido y cremoso. Rico en antioxidantes, refrescante y energizante. El sabor único de la Amazonía.', 
          image: 'https://jameaperu.com/assets/images/2025/10/refresco-de-copoazu_800x534.webp', 
          price: '$5.000 - $9.000 COP' 
        },
        { name: 'Chicha de Chontaduro', 
          description: 'Bebida tradicional hecha de chontaduro (fruta de palma) cocido, molido y fermentado. Color naranja intenso, sabor dulce-salado, muy nutritiva.', 
          image: 'https://i0.wp.com/www.visitamoronasantiago.com/wp-content/uploads/2020/07/REPOR006.jpg?fit=700%2C349&ssl=1', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Masato de Yuca', 
          description: 'Bebida fermentada de yuca cocida, molida con panela y especias. Cremosa, ligeramente ácida, tradicional de comunidades indígenas amazónicas.', 
          image: 'https://jameaperu.com/assets/images/2026/03/masato-de-yuca_800x534.webp', 
          price: '$4.500 - $8.000 COP' 
        },
        { name: 'Jugo de Arazá', 
          description: 'Jugo de fruta amazónica pequeña y amarilla de sabor muy ácido y aromático, similar a guayaba silvestre. Rico en vitamina C.', 
          image: 'https://comopreparar.co/wp-content/uploads/2024/05/Jugo-de-araza-500x375.jpg', 
          price: '$5.000 - $9.000 COP' 
        },
        { name: 'Jugo de Cocona', 
          description: 'Fruta amazónica ácida parecida al tomate, de sabor entre tomate y limón. Se usa en jugos refrescantes y como aderezo.', 
          image: 'https://www.comida-peruana.com/base/stock/Recipe/cocona/cocona_web.jpg.webp', 
          price: '$4.500 - $10.000 COP' 
        },
        { name: 'Jugo de Caguana', 
          description: 'Fruta amazónica ácida parecida al tomate, de sabor entre tomate y limón. Se usa en jugos refrescantes y como aderezo.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/10/Caguana-de-pina.jpg', 
          price: '$5.000 - $10.000 COP' 
        }
      ],
      desserts: [
        { name: 'Helado de Copoazú', 
          description: 'Helado artesanal de la exótica fruta amazónica copoazú. Cremoso, ácido, con sabor a chocolate blanco y frutas tropicales. Experiencia única amazónica.', 
          image: 'https://www.buenvivirdigital.com/user-files/blog/1684523425helado-copoazu.jpg',
           price: '$6.000 - $12.000 COP' 
          },
        { name: 'Dulce de Borojó', 
          description: 'Conserva de borojó, fruta amazónica considerada afrodisíaca. Sabor intenso, dulce y medicinal. Se come solo o con queso.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/04/Arequipe-receta-colombiana.jpg', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Arazá en Almíbar', 
          description: 'Fruta amazónica pequeña y ácida cocinada en almíbar de panela. Conserva perfecta, sabor agridulce, aroma intenso.', 
          image: 'https://www.hola.com/horizon/original_aspect_ratio/4ab7cbbdaacb-macedonia-adobe-z.jpg', 
          price: '$7.000 - $13.000 COP' 
        },
        { name: 'Cocona Confitada', 
          description: 'Cocona amazónica confitada en panela con especias. Dulce exótico con toque ácido, perfecto acompañamiento de quesos.', 
          image: 'https://cocina-casera.com/wp-content/uploads/2020/06/coca-san-juan.jpg ', 
          price: '$6.000 - $11.000 COP' 
        },
        { name: 'Helado de Caimarón', 
          description: 'Helado de fruta amazónica de pulpa morada y sabor dulce único. Cremoso, refrescante, color llamativo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0UUF12jLsSOWYkBfAeBN1hBAEYa3NY4Rxxg&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Frutas Amazónicas Frescas', 
          description: 'Selección de frutas exóticas amazónicas: copoazú, arazá, caimarón, cocona, carambolo. Frescas y en su punto perfecto de maduración.', 
          image: 'https://andeangreattreks.com/wp-content/uploads/fruits-of-the-amazon-rainfores-.jpg', 
          price: '$8.000 - $16.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel Samarkanda', 
        category: '3 estrellas', 
        location: 'Florencia', 
        price: '$170.000 COP/noche', 
        promo: 'Desayuno amazónico', 
        description: 'Hotel con ambiente amazónico.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/172097965.jpg?k=441f4b2522b4519468fc0849bf59875744be336557e59ff23a9cd1653b16ee57&o=', 
        amenities: ['WiFi', 'Restaurante', 'Piscina', 'Aire'], 
        rating: 4.1 
      },
      { name: 'Hotel Caquetá Real Florencia', 
        category: '4 estrellas', 
        location: 'Florencia', 
        price: '$220.000 COP/noche', 
        promo: 'Tour Chiribiquete digital', 
        description: 'Hotel moderno en la capital de Caquetá, centro de operaciones para explorar la Amazonía.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/282184352.jpg?k=3c9b0ac501ac426532d40e4a939ca7aa1aad187a226b4e3c50790d9fbf99643f&o=', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'AC', 'Bar', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Eco-lodge Selva Caqueteña', 
        category: 'Eco-lodge', 
        location: 'San José del Fragua', 
        price: '$280.000 COP/noche', 
        promo: 'Inmersión selva incluida', 
        description: 'Lodge en plena selva amazónica de San José del Fragua con guías nativos.', 
        image: 'https://expeditionec.com/wp-content/uploads/2022/06/LA-SELVA-1.jpg', 
        amenities: ['Selva', 'Guías nativos', 'Restaurante', 'Tours', 'Hamacas'], 
        rating: 4.6 
      },
      { name: 'Hotel Malecón Hacha Florencia', 
        category: '3 estrellas', 
        location: 'Florencia', 
        price: '$150.000 COP/noche', 
        promo: 'Atardecer río Hacha gratis', 
        description: 'Hotel frente al Malecón del Río Hacha con vistas a la Amazonia caqueteña.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVzzk5AUj6wD4uJE8Ds1LveMlKq4fmZypPNg&s', 
        amenities: ['Vista río', 'WiFi', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Finca Agroecológica Caquetá', 
        category: 'Lodge', 
        location: 'Florencia', 
        price: '$180.000 COP/noche', 
        promo: 'Tour fauna amazónica', 
        description: 'Finca agroecológica a las afueras de Florencia con animales de la selva rescatados.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/0f/9e/35/55/cabana-nigayala.jpg', 
        amenities: ['Animales rescatados', 'Jardín tropical', 'Desayuno', 'Tours', 'WiFi'], 
        rating: 4.4 
      },
      { name: 'Hostal Guácharos Caquetá', 
        category: 'Hostal', 
        location: 'Florencia', 
        price: '$95.000 COP/noche', 
        promo: 'Tour cuevas gratis', 
        description: 'Hostal con tours a la Cueva de los Guácharos y cascadas amazónicas cercanas.', 
        image: 'https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2013/07/PNN_Cueva_de_los_Guacharos_-_Infraestructura_-_David_Paez_-_ArchivoParques_40_s12.jpg', 
        amenities: ['WiFi', 'Cocina', 'Tours selva', 'Parqueadero', 'AC'], 
        rating: 4.1 
      },
    ],
    touristSites: [
      { name: 'Cascadas de Santana', 
        description: 'Cascadas espectaculares en medio de la selva amazónica.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7HmbnGhOssQmiK0BoFIKXPMMDpvIAyyJUEA&s', 
        hours: '8am-5pm', 
        price: '$10.000 - $20.000 COP', 
        duration: '4-5 horas' 
      },
      { name: 'Cueva de los Guácharos', 
        description: 'Parque natural con cuevas habitadas por aves nocturnas.', 
        image: 'https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2016/03/PNN_Cueva_de_los_Guacharos_-_Lindosa_-_David_Paez_-_ArchivoParques_3.jpg', 
        hours: 'Tours guiados', 
        price: '$25.000 COP', 
        duration: '3-4 horas' 
      }
    ]
  },

  'Putumayo': {
    name: 'Putumayo',
    region: 'Putumayo',
    description: 'Mocoa amazónico, Fin del Mundo, yagé y biodiversidad de piedemonte.',
    price: 'Desde $450.000 COP',
    image: 'https://encolombia.com/wp-content/uploads/2012/12/putumayo.jpg',
    gallery: [
      'https://viajaporcolombia.com/images/medium/mocoa.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEXLXx0JVopWBrgwGXgBQrMD78Ife4Mn8fVQ&s',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/44/00/bd/centro-experimental-amazonico.jpg?w=500&h=500&s=1'
    ],
    highlights: ['Cascada Fin del Mundo', 'Mocoa', 'Yagé', 'Selva'],
    detailedInfo: {
      history: 'Putumayo es departamento amazónico de transición entre los Andes y la selva baja, tierra de cascadas espectaculares, biodiversidad extrema, medicina ancestral y pueblos indígenas guardianes del conocimiento tradicional. Mocoa, su capital, está en el piedemonte amazónico donde la montaña se rinde a la selva. La Cascada del Fin del Mundo es maravilla natural de 80 metros que cae en piscina natural turquesa rodeada de selva virgen. El Valle de Sibundoy es altiplano amazónico único habitado por comunidades Kamëntšá e Inga que preservan tradiciones, artesanías de chaquiras y medicina del yagé (ayahuasca), planta sagrada usada ceremonialmente por taitas (médicos tradicionales). Puerto Asís es puerta al río Putumayo. El Carnaval del Perdón en Sibundoy es fiesta colorida y ancestral. La biodiversidad incluye osos de anteojos, monos, aves endémicas. La gastronomía mezcla andino y amazónico.',
      climate: 'Tropical húmedo (20-30°C), lluvia constante',
      bestTime: 'Julio-septiembre (menos lluvia); febrero (Carnaval del Perdón)',
      population: '360.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Fin del Mundo',
        duration: '2 días / 1 noche',
        price: '$420.000 COP',
        description: 'Descubre la cascada más famosa del piedemonte amazónico.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRTvrcyoLJe2Ssb8vTCRsmGQLoHDOfChKt-Q&s',
        includes: ['Hotel Mocoa', 'Alimentación', 'Tour cascada', 'Guía', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Mocoa - Fin del Mundo',
            activities: ['Llegada Mocoa', 'Caminata a cascada', 'Baño natural', 'Observación fauna', 'Alojamiento']
          },
          {
            day: 2,
            title: 'Valle de Sibundoy',
            activities: ['Valle de Sibundoy', 'Comunidad Kamëntšá', 'Artesanías chaquira', 'Regreso']
          }
        ]
      },
      {
        name: 'Valle de Sibundoy Cultural',
        duration: '2 días / 1 noche',
        price: '$480.000 COP',
        description: 'Sumérgete en la cultura indígena Kamëntšá e Inga, medicina ancestral y artesanías.',
        image: 'https://cdn-eeafe.nitrocdn.com/ronSyXatAkJLnOJRGMhlJdhhuaZLjWJV/assets/images/optimized/rev-f118bc1/competitividad.ccpasto.org.co/wp-content/uploads/2021/06/Valle-de-Sibundoy-1.jpg',
        includes: ['Alojamiento comunidad', 'Alimentación tradicional', 'Ceremonias', 'Artesanías', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Comunidad Kamëntšá',
            activities: ['Llegada Valle de Sibundoy', 'Bienvenida tradicional', 'Taller artesanías chaquira', 'Medicina ancestral explicación', 'Comida tradicional', 'Noche cultural']
          },
          {
            day: 2,
            title: 'Inga y Carnaval',
            activities: ['Comunidad Inga', 'Historia del Carnaval del Perdón', 'Trajes típicos', 'Música autóctona', 'Regreso']
          }
        ]
      },
      {
        name: 'Cascadas Múltiples Putumayo',
        duration: '3 días / 2 noches',
        price: '$620.000 COP',
        description: 'Recorre las cascadas más impresionantes del piedemonte: Fin del Mundo, Ojo del Mundo, Hornoyaco.',
        image: 'https://www.ecoturismoputumayo.com/images/atractivos/4/cascadas-fin-del-mundo-1.jpg',
        includes: ['Hotel', 'Alimentación', 'Guías', 'Entradas', 'Transporte 4x4'],
        itinerary: [
          {
            day: 1,
            title: 'Fin del Mundo',
            activities: ['Cascada Fin del Mundo', 'Baño piscina natural', 'Caminata selva', 'Observación aves']
          },
          {
            day: 2,
            title: 'Ojo del Mundo',
            activities: ['Cascada Ojo del Mundo', 'Fotografía natural', 'Almuerzo campestre', 'Cascada Hornoyaco']
          },
          {
            day: 3,
            title: 'Mocoa',
            activities: ['Malecón de Mocoa', 'Mercado local', 'Regreso']
          }
        ]
      },
      {
        name: 'Trekking Selva Putumayo',
        duration: '3 días / 2 noches',
        price: '$720.000 COP',
        description: 'Caminata profunda en la selva de transición andino-amazónica.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt9hD_JFR28qZcAa-yPkt5nrUpBDXj-jauBg&s',
        includes: ['Guía experto selva', 'Camping', 'Alimentación', 'Equipo', 'Seguro'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada Selva',
            activities: ['Inicio trekking', 'Identificación plantas', 'Fauna búsqueda', 'Campamento noche 1', 'Sonidos nocturnos']
          },
          {
            day: 2,
            title: 'Selva Profunda',
            activities: ['Caminata larga', 'Ríos y quebradas', 'Monos aulladores', 'Aves exóticas', 'Campamento noche 2']
          },
          {
            day: 3,
            title: 'Regreso',
            activities: ['Últimas observaciones', 'Salida selva', 'Regreso Mocoa']
          }
        ]
      },
      {
        name: 'Artesanías Chaquira Sibundoy',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Aprende el arte ancestral de las chaquiras con artesanos Kamëntšá.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVUGV4x1OyMzteZYaxaJiWVcWaac51eoyv2w&s',
        includes: ['Transporte', 'Taller artesanal', 'Materiales', 'Almuerzo', 'Artesanía propia'],
        itinerary: [
          {
            day: 1,
            title: 'Día de Chaquira',
            activities: ['Valle de Sibundoy', 'Taller artesanal', 'Historia de las chaquiras', 'Creación propia artesanía', 'Almuerzo tradicional', 'Tiendas artesanales', 'Regreso Mocoa']
          }
        ]
      },
      {
        name: 'Río Putumayo Aventura',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Navega el caudaloso río Putumayo, frontera natural y arteria vital.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS387p8kbjVvUWXNF-kaO-W440PA-tQRh3Pxw&s',
        includes: ['Bote', 'Guía local', 'Alimentación', 'Alojamiento ribereño', 'Pesca'],
        itinerary: [
          {
            day: 1,
            title: 'Navegación',
            activities: ['Salida Puerto Asís', 'Navegación río Putumayo', 'Observación fauna ribereña', 'Comunidad fronteriza', 'Pesca deportiva', 'Noche maloca']
          },
          {
            day: 2,
            title: 'Regreso',
            activities: ['Amanecer en el río', 'Aves pescadoras', 'Regreso Puerto Asís']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Donde Juancho', 
        type: 'Comida putumayense', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Restaurante con comida tradicional del piedemonte.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/31/7f/ca/getlstd-property-photo.jpg?w=900&h=500&s=1', 
        specialties: ['Trucha', 'Cuy', 'Sancocho'], 
        rating: 4.2 
      },
      { name: 'El Valle de Sibundoy', 
        type: 'Comida indígena', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Cocina tradicional Kamëntšá e Inga del valle.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3BzhRYK54_c1FhqdrkQ-BMjhw8Bxygi2tkw&s', 
        specialties: ['Cuy asado', 'Chucula', 'Envueltos de choclo'], 
        rating: 4.4 
      },
      { name: 'Truchas del Fin del Mundo', 
        type: 'Pescados', 
        priceRange: 'Desde $25.000 hasta $50.000 COP', 
        description: 'Especialistas en trucha fresca junto a las cascadas.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXOf-RGOV5lNHeqBpykSFJ7EMsqMoyVl06cQ&s', 
        specialties: ['Trucha al ajillo', 'Trucha frita', 'Trucha en salsa'], 
        rating: 4.5 
      },
      { name: 'Sabor Amazónico Mocoa', 
        type: 'Comida regional', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Fusión de cocina andina y amazónica.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQghrHH7WGn62wvBGkJTYn04COp6SLmWmzjzA&s', 
        specialties: ['Gamitana', 'Sancocho con chontaduro', 'Tamales'], 
        rating: 4.1 
      },
      { name: 'La Tradición Inga', 
        type: 'Comida tradicional', 
        priceRange: 'Desde $15.000 hasta $40.000 COP', 
        description: 'Recetas ancestrales de la comunidad Inga.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtup-mJMCh9RiVhVvKYMb2RUMUu8rATshCRQ&s', 
        specialties: ['Chicharrón con arepa', 'Chucula', 'Chocolate inga'], 
        rating: 4.3 
      }
    ],
    gastronomy: {
      description: 'La cocina putumayense es encuentro único entre Andes y Amazonía, donde el Valle de Sibundoy (altiplano a 2,200 msnm) conserva tradiciones andinas mientras Mocoa y el bajo Putumayo celebran ingredientes de selva. Las comunidades indígenas inga y kamsá del valle cultivan maíz, papa, cuy, preparando chicha ceremonial y platos ancestrales. El río Putumayo, frontera natural con Ecuador y Perú, provee peces amazónicos. Las cascadas del piedemonte esconden truchas en aguas frías de montaña. La yagé (ayahuasca), planta sagrada usada en ceremonias de medicina ancestral, también se usa en algunos platillos tradicionales indígenas. Es gastronomía de transición, de mestizaje cultural, donde lo andino y lo amazónico conversan en cada plato.',
      typicalDishes: [
        { name: 'Trucha del Alto Putumayo', 
          description: 'Trucha arcoíris criada en las aguas frías y cristalinas de quebradas y ríos del piedemonte amazónico, especialmente alrededor de Mocoa y Sibundoy. Se prepara frita entera con ajo y sal hasta quedar crujiente, o al ajillo con mantequilla, ajo picado, perejil y vino blanco. La carne es rosada, firme, jugosa, de sabor delicado influenciado por las aguas puras de montaña. Se sirve con papa criolla cocida, yuca, arroz blanco, ensalada de lechuga y tomate, y tajadas de limón. Los restaurantes junto a las cascadas (Hornoyaco, Fin del Mundo) la sirven recién pescada mientras se escucha el rugido del agua cayendo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNjleUjMaiMF6BIiW44dS79VhjOOSjuEM15A&s', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Cuy Asado del Valle de Sibundoy', 
          description: 'En el Valle de Sibundoy, comunidades indígenas inga y kamsá crían cuy (cobayo) en sus cocinas desde tiempos ancestrales. El cuy se adoba con ajo, comino, sal, chicha de maíz y hierbas secretas, luego se asa lentamente sobre brasas de leña de eucalipto hasta que la piel queda crujiente dorada y la carne tierna. Se sirve entero con papa criolla, mote de maíz blanco, ají de tomate de árbol, ensalada y a veces chucula (sopa de maíz). Es plato de celebración, de fiestas patronales, del Carnaval del Perdón (febrero) donde se comparten recetas ancestrales. Cada familia inga tiene su técnica particular de adobo transmitida generaciones atrás.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW06PcM6Y73WZhY107J3L_Ta6CsGkRMQpc4Q&s', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Chucula del Valle', 
          description: 'Sopa espesa tradicional de las comunidades inga preparada con maíz blanco pelado y molido grueso, cocinado en agua con cebolla larga, sal y a veces arveja verde hasta formar caldo espeso, cremoso, de textura similar a la mazamorra pero más densa. Se sirve caliente, a veces con leche, mantequilla o queso desmenuzado encima. Es desayuno tradicional del valle, preparado desde la madrugada en ollas de barro sobre fogón de leña, consumido antes de salir a trabajar en las chagras (parcelas de cultivo). Es alimento reconfortante en el clima frío del altiplano, nutritivo, que da energía para el día de trabajo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz0FRIHFo7-OKKWVBWGnUDJmmPENVmZYJrsg&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Gamitana Asada con Fariña', 
          description: 'En el bajo Putumayo cercano al río, pescadores capturan gamitana, pez grande amazónico de carne blanca y firme. Se asa sobre parrilla de varetas verdes con sal gruesa, ajo y limón hasta quedar ahumada y jugosa. Se sirve con yuca cocida, plátano verde asado, ají amazónico y fariña tostada (harina de yuca brava procesada) para espolvorear sobre el pescado caliente. La fusión está en servir el mismo pescado amazónico con técnicas tanto de Mocoa (andinas) como del bajo Putumayo (amazónicas). Es plato de las comunidades ribereñas donde el río es carretera y despensa.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjz-CpXCD9siz7eRRuLvgxqWICB_i2JDKOAg&s', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Sancocho de Gallina con Chontaduro', 
          description: 'Gallina criolla de patio se cocina en sancocho con papa criolla, yuca, plátano verde, mazorca, y la adición característica del chontaduro (fruto de palma amazónica color naranja, rico en aceites y vitamina A) que aporta sabor ligeramente dulce y textura harinosa. El chontaduro tiñe el caldo de amarillo dorado. Se sazona con cebolla larga, ajo, cilantro cimarrón. Se sirve caliente con arroz blanco, aguacate y ají. Es fusión perfecta entre sancocho andino e ingrediente amazónico, símbolo de la identidad putumayense que mira a ambos mundos simultáneamente.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnHGqtetMi8XDCbfHWY6tTj7-nUklPhHnKNw&s', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Envueltos de Choclo', 
          description: 'Preparación tradicional del Valle de Sibundoy hecha con maíz tierno molido mezclado con panela rallada, canela, clavos, pasas, a veces queso, envuelto en hojas tiernas de maíz (capacho) formando paquetes que se cocinan al vapor o se asan en budare. El resultado es dulce suave, húmedo, aromático, con sabor intenso a maíz tierno y especias. Se sirven tibios con chocolate caliente o café con leche. Son tradicionales de fiestas, celebraciones, del Carnaval del Perdón donde se comparten entre familias. Cada familia inga tiene su receta con proporciones diferentes de dulce y especias.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRntHyRf3H5v54q-HPUqZxK03hvY8qVJ__ivQ&s', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Chicharrón con Arepa de Maíz', 
          description: 'Cerdo criado en el Valle de Sibundoy se cocina en paila de bronce en su propia grasa hasta que la carne queda frita, dorada, crujiente por fuera y jugosa por dentro. Se sirve con arepa de maíz gruesa asada en budare, papa criolla salada, ají de tomate de árbol picante, y a veces morcilla. Las arepas del valle son más gruesas que las santandereanas, de maíz blanco o amarillo molido en piedra. Es plato de mercado dominical en Sibundoy y Santiago, donde las señoras ingas venden chicharrón recién frito desde las 8am, perfumando la plaza con aroma a carne de cerdo dorada.', 
          image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhDnq8jRDllHFOmFx4eC-WUKTo6UuwA3Eu-W32SUm63fptvxTDpkMPtlCTdRwmECgvIUso_hl_VIUT7C86WiD_O_dvARV-R1eEMeGhjNyhfkR8ZfjV_Y7QfnWJDMOeDmj9IEZgOsXsaxAMzuGFBdO--sNRVXiNfbWPGuM0nfO-_B3hkroPzmWAa8D-8lg/s1600-rw/arepitas-chicharron-volao-receta.JPG', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Tamal Putumayense', 
          description: 'Tamal envuelto en hojas de achira o bijao, relleno con masa de arroz cocido y molido, garbanzo molido, coloreado con color. El relleno lleva presa de gallina criolla, costilla de cerdo, arveja, zanahoria, papa, huevo duro. Se diferencia de otros tamales por usar hojas de achira (cuando disponibles) que le dan aroma particular, y por la influencia tanto andina (del valle) como amazónica (de Mocoa). Se sirve caliente para desayuno o cena con chocolate o café. Es fusión de técnicas, ingredientes y tradiciones que convergen en el Putumayo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCJLsA7oHrEh0F0JqKfvNsXLoQqrqhjF14AA&s', 
          price: '$15.000 - $25.000 COP' 
        }
      ],
      drinks: [
        { name: 'Chicha de Maíz del Valle', 
          description: 'Chicha ceremonial fermentada de maíz morado preparada por comunidades Kamëntšá e Inga. Espesa, dulce-ácida, tradicional del Carnaval del Perdón.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbPJ3gpdjji2myHUapTdth0O7ptOTIVcnUsA&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Jugo de Lulo Amazónico', 
          description: 'Lulo del piedemonte amazónico, más ácido y aromático que el andino. Jugo refrescante color verde brillante, perfecto para el calor de Mocoa.', 
          image: 'https://luloskin.com/cdn/shop/articles/BLOG_POST_IMAGE_1920_x_1080_px_or_169_2.jpg?v=1771626321&width=1100', 
          price: '$4.500 - $8.000 COP' 
        },
        { name: 'Masato de Yuca', 
          description: 'Bebida fermentada ancestral de yuca dulce, panela y especias. Cremosa, nutritiva, tradicional de comunidades indígenas del bajo Putumayo.', 
          image: 'https://i.pinimg.com/736x/32/03/90/320390b2c9593c52ab895a486d3c3ec1.jpg', 
          price: '$4.000 - $7.500 COP' 
        },
        { name: 'Chicha de Chontaduro', 
          description: 'Bebida de chontaduro (fruto de palma) cocido y fermentado. Color naranja intenso, sabor dulce-salado, muy nutritiva y energizante.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMHriTbtUVVny9-gb9jUHAMEj9LWZVf_W98A&s', 
          price: '$4.500 - $8.500 COP' 
        },
        { name: 'Café del Piedemonte', 
          description: 'Café cultivado en las laderas del piedemonte amazónico, entre 1.200 y 1.800 msnm. Suave, aromático, con notas achocolatadas.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiKBAcXcniCZlap8C8Nc3pbuaHKBvzdvjPlg&s', 
          price: '$3.500 - $6.000 COP' 
        },
        { name: 'Chocolate Inga', 
          description: 'Chocolate espeso preparado con cacao amazónico, panela y especias según receta ancestral Inga. Se sirve caliente con queso o envueltos de choclo.', 
          image: 'https://img.freepik.com/foto-gratis/migas-papua-nueva-guinea-chocolate-aisladas-sobre-fondo-blanco_185193-162913.jpg?semt=ais_hybrid&w=740&q=80', 
          price: '$4.000 - $7.000 COP' 
        }
      ],
      desserts: [
        { name: 'Helado de Borojó', 
          description: 'Helado artesanal de borojó amazónico, fruta considerada afrodisíaca. Sabor único entre chocolate y frutas tropicales, cremoso y exótico.', 
          image: 'https://static.wixstatic.com/media/46eb78_490848ae41304c36a5d8fb0fdf71ea20~mv2.jpg/v1/fill/w_864,h_583,al_c,lg_1,q_85/46eb78_490848ae41304c36a5d8fb0fdf71ea20~mv2.jpg', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Dulce de Plátano Maduro', 
          description: 'Plátano maduro cocinado en panela con canela y clavos. Meloso, aromático, se sirve caliente o frío. Tradición del Valle de Sibundoy.', 
          image: 'https://www.infobae.com/resizer/v2/PJCEQHIPFNBDPFZS6MFPF7K7F4.jpg?auth=b4a4536987501786f0765540e95442f3091d54aec250206f4a6e08c59c54a911', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Brevas con Queso', 
          description: 'Brevas (higos) en almíbar de panela servidas con queso campesino. Contraste perfecto dulce-salado, tradición andina presente en el valle.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvvEu2IKGnGFgTS7Y4tlVt3UBMHDc1jQkYhQ&s', 
          price: '$7.000 - $13.000 COP' 
        },
        { name: 'Frutas Amazónicas Frescas', 
          description: 'Selección de frutas exóticas del piedemonte: copoazú, arazá, chontaduro, borojó, lulo amazónico. Frescas y naturales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ9Ri-MdzLp8tR1aYq1mKajdxNOZpoTO0vDg&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Manjar de Leche', 
          description: 'Dulce de leche espeso preparado en paila de cobre. Similar al arequipe pero más firme, perfecto para untar en pandequeso o comer solo.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkhnUhsDe9VN6EGCgVtpDMfpeT8FW66saW4Q&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Conserva de Mora Andina', 
          description: 'Mora de Castilla del Valle de Sibundoy en almíbar. Ácida, aromática, perfecta para acompañar quesos o postres. Tradición de las familias ingas.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1ffVMT5y7mvJBzcli6Tq6YdBJVhkPXeLq3g&s', 
          price: '$7.000 - $14.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel Casa del Valle', 
        category: 'Eco-lodge', 
        location: 'Mocoa', 
        price: '$160.000 COP/noche', 
        promo: 'Cerca cascadas', 
        description: 'Eco-lodge en las afueras de Mocoa.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQylQo_tnsoxkyyPKgaR46lbLd_eM-R_rO48g&s', 
        amenities: ['Naturaleza', 'Restaurante', 'WiFi', 'Tours'], 
        rating: 4.3 
      },
      { name: 'Hotel Mocoa Amazónico', 
        category: '3 estrellas', 
        location: 'Mocoa', 
        price: '$170.000 COP/noche', 
        promo: 'Tour Fin del Mundo', 
        description: 'Hotel confortable en Mocoa, capital de Putumayo y puerta a la Amazonía.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/a7/41/e8/asi-es-el-hotel-naturaleza.jpg?w=900&h=500&s=1', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'AC', 'Tours cascadas'], 
        rating: 4.2 
      },
      { name: 'Lodge La Paya Ecoturismo', 
        category: 'Eco-lodge', 
        location: 'Puerto Leguízamo', 
        price: '$320.000 COP/noche', 
        promo: 'Todo incluido selva', 
        description: 'Lodge dentro del Parque Nacional La Paya con ecoturismo amazónico de primer nivel.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/1a/12/7b/d1/paya-beach-spa-dive-resort.jpg', 
        amenities: ['Selva virgen', 'Guías indígenas', 'Alimentación', 'Kayak', 'Tours'], 
        rating: 4.7 
      },
      { name: 'Hotel Puerto Asís Río', 
        category: '3 estrellas', 
        location: 'Puerto Asís', 
        price: '$150.000 COP/noche', 
        promo: 'Tour río Putumayo', 
        description: 'Hotel en Puerto Asís con acceso al río Putumayo y excursiones a comunidades indígenas.', 
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max600/658801829.jpg?k=5a53c0f5065e32b1b3582abcc73f53b78ffb801b2b21846a248a36be9fc4c6dd&o=&a=1311119', 
        amenities: ['Vista río', 'Restaurante', 'WiFi', 'AC', 'Tours indígenas'], 
        rating: 4.1 
      },
      { name: 'Posada Sibundoy Valle', 
        category: 'Lodge', 
        location: 'Sibundoy', 
        price: '$190.000 COP/noche', 
        promo: 'Taller medicina ancestral', 
        description: 'Posada en el Valle de Sibundoy con talleres de medicina indígena y artesanías de chaquiras.', 
        image: 'https://www.encuentraloenputumayo.com/wp-content/uploads/2020/07/posadas-turistica-Villa-Beatriz-sitios-turisticos-zona-de-entretenimiento-valle-sibundoy-santiago-putumayo-colombia-8.jpeg', 
        amenities: ['Talleres indígenas', 'Desayuno', 'WiFi', 'Artesanías', 'Tours taitas'], 
        rating: 4.5 
      },
      { name: 'Hostal Cascadas Mocoa', 
        category: 'Hostal', 
        location: 'Mocoa', 
        price: '$90.000 COP/noche', 
        promo: 'Tour cascadas gratis', 
        description: 'Hostal en Mocoa con tours diarios a las cascadas del Fin del Mundo y la selva.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/1c/ed/d7/32/una-pequena-pscina-de.jpg', 
        amenities: ['WiFi', 'Cocina', 'Tours', 'Parqueadero', 'Guías'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      { name: 'Cascada Fin del Mundo', 
        description: 'Cascada de 80m que cae en piscina natural turquesa en plena selva.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVH9PKfEbrR5xuh8p3m0nXbUki7BUiebIwJQ&s', 
        hours: '7am-4pm', 
        price: '$5.000 COP', 
        duration: '4-6 horas' 
      },
      { name: 'Valle de Sibundoy', 
        description: 'Altiplano amazónico con comunidades indígenas y medicina ancestral.', 
        image: 'https://www.colombiainforma.info/wp-content/uploads/2018/11/46827192_2062215557135110_2247717133737787392_n.jpg', 
        hours: 'Acceso libre', 
        price: 'Tours $40.000 COP', 
        duration: 'Día completo' 
      }
    ]
  },

  'Guainía': {
    name: 'Guainía',
    region: 'Guainía',
    description: 'Estrella Fluvial, Inírida, cerros de Mavecure y selva virgen amazónica.',
    price: 'Desde $900.000 COP',
    image: 'https://wwflac.awsassets.panda.org/img/original/portada_libro_jpeg.jpg',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWxrnPUxqh_y6Y3jRZ54FSWpmXVsRArPhpeQ&s',
      'https://colombia.travel/sites/default/files/Avistamiento%20de%20delfines%20Rosados%20Toninas__FCR8971%20%282%29%20%281%29.jpg',
      'https://elturismoencolombia.com/wp-content/uploads/2023/08/Monumento-De-La-Princesa-Inirida-Colombia-2.jpg'
    ],
    highlights: ['Cerros Mavecure', 'Estrella Fluvial', 'Inírida', 'Selva virgen'],
    detailedInfo: {
      history: 'Guainía es uno de los departamentos más remotos y vírgenes de Colombia, tierra de la Estrella Fluvial del Inírida donde nacen los ríos Atabapo, Guaviare, Orinoco e Inírida en punto mágico de confluencia. Los Cerros de Mavecure son tres monolitos de roca que emergen dramáticamente de la selva plana alcanzando 250 metros de altura: Mavecure, Pajarito y Mono. Subir al Mavecure para ver el amanecer sobre la selva infinita es experiencia espiritual. Inírida, la capital, es pueblo fronterizo fluvial sobre el río del mismo nombre. Las playas de Inírida tienen arena blanca y aguas rojizas por los taninos naturales. Comunidades indígenas Curripaco, Puinave y Piapoco mantienen cultura ancestral. La Laguna de las Brujas esconde historias místicas. Caño Vitina fluye con aguas multicolores. El acceso es principalmente aéreo, lo que preserva su virginidad.',
      climate: 'Tropical húmedo (24-32°C), lluvia frecuente',
      bestTime: 'Diciembre-marzo (menos lluvia, mejores playas); todo el año para aventura',
      population: '50.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Mavecure Mágico',
        duration: '4 días / 3 noches',
        price: '$1.400.000 COP',
        description: 'Aventura a los cerros más místicos de la Amazonía colombiana.',
        image: 'https://tse1.mm.bing.net/th/id/OIP.i3HrBpCC6_6uKVw_FdP7hQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
        includes: ['Vuelo ida/vuelta', 'Hospedaje comunidad', 'Alimentación', 'Tours fluviales', 'Ascenso Mavecure'],
        itinerary: [
          {
            day: 1,
            title: 'Inírida',
            activities: ['Vuelo a Inírida', 'Playas río Inírida', 'Comunidad indígena', 'Alojamiento']
          },
          {
            day: 2,
            title: 'Cerros de Mavecure',
            activities: ['Navegación río', 'Ascenso Cerro Mavecure', 'Vista panorámica', 'Comunidad local']
          },
          {
            day: 3,
            title: 'Estrella Fluvial',
            activities: ['Tour Estrella Fluvial', 'Confluencia de ríos', 'Pesca deportiva', 'Artesanías']
          },
          {
            day: 4,
            title: 'Despedida',
            activities: ['Caño Vitina', 'Compras artesanías', 'Vuelo regreso']
          }
        ]
      },
      {
        name: 'Ascenso Cerro Mavecure',
        duration: '2 días / 1 noche',
        price: '$980.000 COP',
        description: 'Sube al monolito sagrado y contempla el amanecer sobre la selva infinita.',
        image: 'https://ecoglobalexpeditions.com/wp-content/uploads/2016/12/mavecure2.jpg',
        includes: ['Vuelo ida/vuelta', 'Hospedaje comunidad', 'Alimentación', 'Guía indígena', 'Navegación'],
        itinerary: [
          {
            day: 1,
            title: 'Viaje a Mavecure',
            activities: ['Vuelo a Inírida', 'Navegación río Inírida', 'Llegada comunidad Mavecure', 'Preparación ascenso', 'Noche en maloca']
          },
          {
            day: 2,
            title: 'Amanecer Sagrado',
            activities: ['Ascenso madrugada (3:30am)', 'Amanecer desde la cima', 'Vista 360° selva', 'Descenso', 'Vuelo regreso Bogotá']
          }
        ]
      },
      {
        name: 'Estrella Fluvial Expedición',
        duration: '3 días / 2 noches',
        price: '$1.200.000 COP',
        description: 'Navega hasta el punto exacto donde confluyen cuatro ríos amazónicos.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7LOdq921lmss9t5gSJqw2R5mTIsb5OKJXg&s',
        includes: ['Vuelo ida/vuelta', 'Hospedaje', 'Alimentación', 'Navegación fluvial', 'Guías'],
        itinerary: [
          {
            day: 1,
            title: 'Inírida - Río Atabapo',
            activities: ['Vuelo a Inírida', 'Inicio navegación', 'Río Atabapo', 'Comunidad ribereña', 'Pesca']
          },
          {
            day: 2,
            title: 'Estrella Fluvial',
            activities: ['Navegación río Guaviare', 'Punto de confluencia 4 ríos', 'Orinoco e Inírida', 'Fotografía aérea (drone)', 'Baño en la estrella']
          },
          {
            day: 3,
            title: 'Regreso',
            activities: ['Navegación regreso', 'Playas Inírida', 'Vuelo retorno']
          }
        ]
      },
      {
        name: 'Playas de Inírida',
        duration: '3 días / 2 noches',
        price: '$950.000 COP',
        description: 'Relájate en las playas de arena blanca con aguas rojizas únicas del río Inírida.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/b2/7e/75/ecolodge-yupi-nai-atabapo.jpg?w=500&h=500&s=1',
        includes: ['Vuelo ida/vuelta', 'Hotel Inírida', 'Alimentación', 'Tours', 'Hamacas playeras'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada',
            activities: ['Vuelo a Inírida', 'Check-in hotel', 'Playas del río', 'Atardecer amazónico', 'Cena pescado']
          },
          {
            day: 2,
            title: 'Día de Playa',
            activities: ['Playas de Remanso', 'Arena blanca fina', 'Aguas rojizas', 'Kayak', 'Pesca artesanal', 'Hamacas']
          },
          {
            day: 3,
            title: 'Caño Vitina',
            activities: ['Caño Vitina (aguas multicolores)', 'Natación', 'Regreso']
          }
        ]
      },
      {
        name: 'Caño Vitina Multicolor',
        duration: '1 día',
        price: '$450.000 COP',
        description: 'Descubre el caño de aguas multicolores, fenómeno natural único.',
        image: 'https://www.elpais.com.co/resizer/v2/LK5GPOCLUNDBPFS4CKCOQ4VHMU.jpg?auth=0d2b18af1443c90c66d358e34ba9677f0a7de0abb028c56cdcb39e28567f2c6c&smart=true&quality=75&width=768&height=432',
        includes: ['Vuelo ida/vuelta Inírida', 'Navegación', 'Guía', 'Almuerzo', 'Snorkel'],
        itinerary: [
          {
            day: 1,
            title: 'Caño Mágico',
            activities: ['Vuelo temprano a Inírida', 'Navegación Caño Vitina', 'Aguas rojas, negras y cristalinas', 'Snorkel', 'Almuerzo ribereño', 'Vuelo regreso tarde']
          }
        ]
      },
      {
        name: 'Comunidad Indígena Curripaco',
        duration: '3 días / 2 noches',
        price: '$1.100.000 COP',
        description: 'Convive con la comunidad Curripaco, aprende tradiciones y cosmovisión amazónica.',
        image: 'https://colecciones.icanh.gov.co/images/articulos/fotos_pueblos/KURRIPACO/indios%20con%20capi%20y%20trajes%20tradicionales.jpg',
        includes: ['Vuelo ida/vuelta', 'Alojamiento maloca', 'Alimentación tradicional', 'Actividades comunitarias'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Comunidad',
            activities: ['Vuelo a Inírida', 'Navegación comunidad', 'Bienvenida ancestral', 'Conocer familias', 'Ritual de integración']
          },
          {
            day: 2,
            title: 'Vida Indígena',
            activities: ['Pesca tradicional', 'Recolección yuca brava', 'Artesanía fibras', 'Medicina del bosque', 'Historias ancestrales']
          },
          {
            day: 3,
            title: 'Despedida',
            activities: ['Ceremonia despedida', 'Intercambio cultural', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'El Rincón Inírida', 
        type: 'Comida amazónica', 
        priceRange: 'Desde $15.000 hasta $40.000 COP', 
        description: 'Restaurante local con pescado del río.', 
        image: 'https://s1.wklcdn.com/image_598/17965210/210201730/127941469.400x300.jpg', 
        specialties: ['Gamitana', 'Mojojoy', 'Fariña'], 
        rating: 4.0 
      },
      { name: 'Sabor del Río', 
        type: 'Pescados', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Comida amazónica auténtica y económica.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/11/6c/2f/12/rio-sabores-y-experiencias.jpg', 
        specialties: ['Tucunaré', 'Casabe', 'Pescado moqueado'], 
        rating: 3.9 
      },
      { name: 'Maloca Curripaco', 
        type: 'Comida indígena', 
        priceRange: 'Desde $20.000 hasta $60.000 COP', 
        description: 'Gastronomía tradicional de comunidades curripaco.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/1b/b9/84/nuestro-corazon-3.jpg?w=900&h=-1&s=1', 
        specialties: ['Pirarucú', 'Hormigas arrieras', 'Caguana'], 
        rating: 4.1 
      },
      { name: 'Donde Doña Carmen', 
        type: 'Comida casera', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Comida casera con pescado fresco diario.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/7d/83/1b/caption.jpg?w=500&h=-1&s=1', 
        specialties: ['Gamitana moquiada', 'Fariña con pescado', 'Sancocho'], 
        rating: 3.8 
      },
      { name: 'Estrella Fluvial', 
        type: 'Comida regional', 
        priceRange: 'Desde $20.000 hasta $50.000 COP', 
        description: 'Vista al río Inírida con gastronomía amazónica.', 
        image: 'https://tse3.mm.bing.net/th/id/OIP.WPvz1sL1wc4Dko_1ySb00AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3', 
        specialties: ['Tucunaré en caldo', 'Mojojoy asado', 'Asaí'], 
        rating: 4.0 
      }
    ],
    gastronomy: {
      description: 'La cocina de Guainía es expresión pura de la Amazonía profunda, donde Inírida, capital remota accesible solo por aire o río, conserva tradiciones culinarias indígenas casi intactas. Las comunidades curripaco, puinave, piapoco, cubeo viven de la pesca, la chagra (agricultura de roza y quema), la recolección de frutas silvestres. El río Inírida, tributario del Guaviare que desemboca en el Orinoco, es autopista líquida llena de gamitana, tucunaré, pavón, payara. La yuca brava procesada es base de la alimentación: fariña, casabe, caguana. Las hormigas arrieras tostadas, larvas de palmera, termitas aladas son proteínas tradicionales. El asaí (açai), fruta amazónica morada, se consume en jugos y batidos. Es gastronomía de subsistencia, de conocimiento ancestral, de respeto profundo a la selva proveedora.',
      typicalDishes: [
        { name: 'Gamitana Moquiada', 
          description: 'Gamitana, pez grande de escamas grises abundante en el río Inírida, se corta en filetes gruesos y se cocina moquiada: técnica indígena donde el pescado se asa envuelto en hojas de bijao sobre brasas, cocinándose al vapor dentro de las hojas con su propio jugo, sal, ají amazónico y hierbas aromáticas de la selva. El resultado es pescado jugoso, aromático, con sabor ahumado sutil. Se abre en la mesa desprendiendo vapor perfumado, se come directamente de las hojas con yuca cocida, plátano asado y fariña. Es preparación ancestral de las comunidades ribereñas, perfecta para preservar la humedad del pescado en el calor amazónico.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2024/02/Gamitana-rellena.jpg', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Fariña con Pescado Frito', 
          description: 'La fariña es harina gruesa tostada hecha de yuca brava rallada, exprimida en sebucán para eliminar el veneno cianhídrico, y tostada en budare grande hasta quedar dorada, crocante, granulada. Es el "pan" de Guainía, alimento básico transportable que no se daña con el calor ni la humedad. Se sirve acompañando pescado frito (gamitana, tucunaré, bagre), espolvoreándola sobre el pescado caliente donde absorbe la grasa y se mezcla con limón y ají. También se come sola mezclada con agua formando atol, o en sopas. Cada comunidad indígena tiene su técnica particular de tostarla, resultando en diferentes texturas y sabores.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ4C-gl9J9RoEo2A-KK_QWY-tI8iySThQg6w&s', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Casabe con Hormigas Arrieras', 
          description: 'Casabe es tortilla grande crujiente de yuca brava rallada, exprimida y tostada en budare formando disco de 40-50 cm. Se sirve quebrado en pedazos acompañado de hormigas arrieras (bachaco) tostadas vivas en budare hasta quedar crujientes, de sabor intenso cítrico. Las hormigas se comen enteras o molidas formando polvo que se espolvorea sobre el casabe. Son ricas en proteína, recolectadas durante vuelos nupciales cuando salen de los hormigueros. El casabe es neutro, crocante, perfecto para cargar los sabores de las hormigas. Es snack tradicional, desayuno, acompañamiento de comidas, alimento de viaje en canoa río arriba.', 
          image: 'https://nuestrostories.com/wp-content/uploads/2023/03/Hormigas-culonas.jpg', 
          price: '$15.000 - $28.000 COP' 
        },
        { name: 'Tucunaré en Caldo', 
          description: 'Tucunaré (pavón), pez aguerrido de río de carne blanca firme, se cocina en caldo aromático con yuca, plátano verde, cebolla larga, ají amazónico, cilantro de monte. El pescado se agrega entero o en trozos grandes, cocinándose lentamente hasta que suelta su sabor al caldo. Se sirve en plato hondo con todo el caldo, yuca y pescado, acompañado de fariña para mezclar. Es plato reconfortante en Inírida, donde las tardes lluviosas de la selva piden caldos calientes. El tucunaré es pescado apreciado tanto por los indígenas como por los colonos, abundante en ríos y caños de Guainía.', 
          image: 'https://static.itdg.com.br/images/240-240/1011f332c14c4642222f6475dcf11a8e/260947-original.jpg', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Mojojoy Asado de Guainía', 
          description: 'Larva del escarabajo de palma extraída de troncos muertos de chontaduro o canangucha, se lava y se ensarta viva en palitos de madera para asarla sobre brasas hasta que la piel queda crujiente y el interior cremoso. En Guainía se considera alimento sagrado, medicina tradicional, fuente importante de proteína y grasas en zonas remotas. El sabor es intenso, graso, a tuétano con nueces. Se come entero, mordiendo y chupando el interior. Las comunidades curripaco y puinave lo consumen regularmente, especialmente en épocas de escasez de pescado. Es tradición que los niños aprendan a identificar troncos que contienen larvas.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy0rBlRI95QuFLbfn7nI6kIAUTNm5zw9sTOQ&s',
          price: '$8.000 - $15.000 COP cada uno' 
        },
        { name: 'Pescado Moqueado (Preservado)', 
          description: 'Técnica ancestral de preservación donde pescado fresco (gamitana, bagre, bocachico) se limpia, se sala generosamente, se abre en mariposa y se ahúma lentamente sobre parrilla de varetas verdes colocada sobre fogón de leña, durante 6-8 horas hasta quedar seco, ahumado, rígido. El moqueado preserva el pescado por semanas sin refrigeración, esencial en la Amazonía caliente. Para consumir, se rehidrata en agua, se desmenuza y se guisa con yuca, plátano, ají. Es alimento de viaje en las largas travesías por río, de expediciones de pesca, de comunidades alejadas sin electricidad.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHrSz5Fl0EpRdV-Bv3poRMIcH4g2aNbMTWWQ&s', 
          price: '$25.000 - $45.000 COP'
         },
        { name: 'Caguana de Yuca', 
          description: 'Bebida-comida tradicional indígena hecha de yuca brava cocida, majada y mezclada con agua, dejada fermentar levemente. Tiene consistencia entre líquido y puré, sabor ligeramente ácido, nutritiva y refrescante. Se consume fría o a temperatura ambiente, especialmente después de trabajar en la chagra bajo el sol amazónico. Es hidratante, alimenticia, fácil de digerir. Las mujeres indígenas la preparan en grandes bateas de madera, masticando parte de la yuca cocida (enzimas de la saliva inician fermentación) en el método ancestral, aunque hoy muchos usan ralladores. Se sirve en totumas (tazas de calabazo).', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaZyROkhGaGJw0r0PDaae_Y_ZqddHnUJbprQ&', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Sancocho de Pescado con Plátano Verde', 
          description: 'Pescado de río se cocina en sancocho simple con yuca, plátano verde (más común que el maduro en Guainía), mazorca pequeña de maíz amazónico, cebolla larga, ají, cilantro de monte. La simplicidad de ingredientes resalta el sabor del pescado fresco. Se cocina en olla de barro sobre fogón de leña, técnica que aporta sabor ahumado sutil. Se sirve caliente con fariña para espolvorear y ají amazónico picante. Es plato diario en las malocas (casas comunales) indígenas, preparado generalmente por las mujeres que regresan de la chagra con yuca recién cosechada y pescado que los hombres trajeron del río.', 
          image: 'https://i.ytimg.com/vi/2mgFKg6w02c/maxresdefault.jpg', 
          price: '$18.000 - $32.000 COP' 
        }
      ],
      drinks: [
        { name: 'Caguana de Yuca', 
          description: 'Bebida-comida ancestral indígena de yuca brava cocida, majada y fermentada. Espesa, ácida, nutritiva. Tradicionalmente masticada por mujeres para fermentación.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2023/10/Caguana-de-pina-500x500.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Jugo de Asaí', 
          description: 'Jugo de açai amazónico, superfood morado rico en antioxidantes. Energizante, nutritivo, sabor terroso único. Fruto sagrado de comunidades indígenas.', 
          image: 'https://www.clarin.com/img/2022/09/19/QKWMHLNwE_1200x630__1.jpg', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Chicha de Mandioca', 
          description: 'Chicha tradicional de yuca (mandioca) fermentada con panela. Bebida ceremonial de comunidades puinave y curripaco, espesa y nutritiva.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBI4Wadiyjt7GcUQbpHe5eWPkShpoN9MV68g&s', 
          price: '$4.500 - $9.000 COP' 
        },
        { name: 'Chicha de Piña Silvestre', 
          description: 'Chicha de piña silvestre amazónica fermentada naturalmente. Más ácida que la piña cultivada, aromática y refrescante.', 
          image: 'https://www.laylita.com/recetas/wp-content/uploads/Chicha-de-pi%C3%B1a.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Jugo de Copoazú', 
          description: 'Jugo de fruta amazónica prima del cacao, sabor entre chocolate blanco y piña. Ácido, cremoso, energizante. El sabor de la selva profunda.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaBN0sGMr0CIiPio2YrT_dRifm-dvhYVAjeQ&s', 
          price: '$6.000 - $11.000 COP' 
        },
        { name: 'Agua de Coco de Canangucha', 
          description: 'Agua fresca del coco de la palma canangucha amazónica. Dulce natural, hidratante, refrescante. Recolectada directamente de las palmeras.', 
          image: 'https://cdn0.uncomo.com/es/posts/3/1/7/beneficios_del_agua_de_coco_en_ayunas_46713_orig.jpg', 
          price: '$4.000 - $8.000 COP' 
        }
      ],
      desserts: [
        { name: 'Frutas Amazónicas Frescas', 
          description: 'Selección de frutas exóticas de la selva: asaí, copoazú, arazá, cocona, bacaba. Frescas, naturales, sin procesar. Experiencia amazónica auténtica.', 
          image: 'https://andeangreattreks.com/wp-content/uploads/fruits-of-the-amazon-rainfores-.jpg', 
          price: '$10.000 - $20.000 COP' 
        },
        { name: 'Dulce de Copoazú', 
          description: 'Conserva artesanal de copoazú amazónico con panela. Sabor intenso achocolatado y frutal, textura cremosa. Se come solo o con queso.', 
          image: 'https://comidaperuanaweb.org/wp-content/uploads/2019/03/Las-mejores-recetas-con-cupuacu-o-copoazu-Comidaperuanaunaweb-3.jpg', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Casabe con Miel Silvestre', 
          description: 'Casabe crujiente de yuca brava untado con miel de abejas nativas sin aguijón de la selva. Contraste perfecto neutro-dulce.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQACQ8mTCSclzQvZjp84FdN_TFhwlhAdjZHsw&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Asaí Batido con Azúcar', 
          description: 'Pulpa de asaí batida con azúcar formando crema morada espesa. Energizante, antioxidante, sabor terroso único. Bowl amazónico tradicional.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcAcrFWvdF0JqOS2fu-QG86GYklumngvDj4A&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Coco de Canangucha', 
          description: 'Fruto de la palma canangucha amazónica cocido. Textura harinosa, sabor dulce natural, color naranja. Rico en vitaminas y aceites.', 
          image: 'https://pbs.twimg.com/media/G8u5BIKXMAA_e1h.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Miel de Abejas Nativas', 
          description: 'Miel silvestre de abejas sin aguijón de la selva amazónica. Sabor intenso, medicinal, aromático. Recolectada por comunidades indígenas.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzyEnFRK1M_s8QMWUegEVJd1p84IbcGJ2UQg&s', 
          price: '$15.000 - $30.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel Toninas', 
        category: 'Básico', 
        location: 'Inírida', 
        price: '$120.000 COP/noche', 
        promo: 'Hospedaje sencillo', 
        description: 'Hotel básico en Inírida.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/0e/fb/3c/caption.jpg?w=1200&h=1200&s=1', 
        amenities: ['Ventilador', 'WiFi básico', 'Restaurante'], 
        rating: 3.8 
      },
      { name: 'Hotel Mavecure Inírida', 
        category: '3 estrellas', 
        location: 'Inírida', 
        price: '$180.000 COP/noche', 
        promo: 'Tour Cerros Mavecure', 
        description: 'El mejor hotel en Inírida con tours completos a los cerros sagrados y la Estrella Fluvial.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/57/e3/84/vista-frontal-del-hotel.jpg?w=400&h=-1&s=1', 
        amenities: ['AC', 'WiFi', 'Restaurante', 'Tours fluviales', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Lodge Estrella Fluvial', 
        category: 'Lodge', 
        location: 'Inírida', 
        price: '$280.000 COP/noche', 
        promo: 'Ascenso Mavecure incluido', 
        description: 'Lodge con acceso fluvial a los Cerros de Mavecure, en plena naturaleza del Guainía.', 
        image: 'https://www.elespectador.com/resizer/v2/DWQADWEJGFEKRGRF3DT6CBWXB4.JPG?auth=fab72cb79b01a661c2c36326a896bef32f0b5192d82d42dd3518914bca182afa&width=920&height=613&smart=true&quality=60', 
        amenities: ['Canoa', 'Guías nativos', 'Alimentación', 'Senderos', 'Hamacas'], 
        rating: 4.5 
      },
      { name: 'Posada Indígena Curripaco', 
        category: 'Lodge', 
        location: 'Inírida', 
        price: '$200.000 COP/noche', 
        promo: 'Inmersión cultural indígena', 
        description: 'Posada con familias indígenas Curripaco que comparten tradiciones, tejidos y cantos.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/df/87/07/posadas-eco-turisticas.jpg?w=900&h=500&s=1', 
        amenities: ['Cultura indígena', 'Cocina típica', 'Pesca artesanal', 'Artesanías', 'Canoa'], 
        rating: 4.6 
      },
      { name: 'Hostal Inírida Selva', 
        category: 'Hostal', 
        location: 'Inírida', 
        price: '$100.000 COP/noche', 
        promo: 'Tour playas del río gratis', 
        description: 'Hostal económico en Inírida con excursiones a las playas fluviales de arena blanca.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/804346530.jpg?k=10daf0820d143952f960c29cd5bd029c6daa29554bb5e34769d903e747040c1b&o=', 
        amenities: ['WiFi', 'Ventilador', 'Cocina', 'Tours', 'Hamacas'], 
        rating: 4.0 
      },
      { name: 'Apart-hotel Guainía Residencias', 
        category: 'Apart-hotel', 
        location: 'Inírida', 
        price: '$150.000 COP/noche', 
        promo: 'Cocina + estadías largas', 
        description: 'Apart-hotel para estancias prolongadas con cocina equipada, ideal para investigadores y turistas.', 
        image: 'https://a0.muscache.com/im/pictures/5ea30bc9-e6ec-4719-84eb-5f5ab2431a35.jpg?im_w=720', 
        amenities: ['Cocina completa', 'WiFi', 'AC', 'Lavandería', 'Parqueadero'], 
        rating: 3.9 
      },
    ],
    touristSites: [
      { name: 'Cerros de Mavecure', 
        description: 'Tres monolitos sagrados que emergen de la selva con vistas espectaculares.', 
        image: 'https://aventurecolombia.com/wp-content/uploads/2020/08/cerros-de-mavecure-llanos-%C2%A9-frank-charton-1.jpg', 
        hours: 'Tours desde Inírida', 
        price: 'Tour $200.000 - $400.000 COP', 
        duration: '2 días' 
      },
      { name: 'Estrella Fluvial del Inírida', 
        description: 'Punto único donde confluyen cuatro grandes ríos amazónicos.', 
        image: 'https://substackcdn.com/image/fetch/$s_!MLhF!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2b930d82-0b31-4069-b996-ebefd2f43eda_3541x1992.jpeg', 
        hours: 'Tours fluviales', 
        price: 'Tour $150.000 COP', 
        duration: 'Día completo' 
      }
    ]
  },

  'Guaviare': {
    name: 'Guaviare',
    region: 'Guaviare',
    description: 'Caño Cristales del sur, arte rupestre, Ciudad de Piedra y selva de transición.',
    price: 'Desde $550.000 COP',
    image: 'https://www.triviantes.com/wp-content/uploads/2023/07/Departamento-Guaviare-4.jpg',
    gallery: [
      'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/SZ267YDT7JCAFJONY76GOSEBFE.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn9h20S-giVk2cf_5v3LI80jCR3PBKRGaF8Q&s',
      'https://www.sanjosedelguaviare-guaviare.gov.co/info/guaviare_se/media/galeria123.jpg'
    ],
    highlights: ['Ciudad de Piedra', 'Arte rupestre', 'Caño Canoas', 'Puerta Orión'],
    detailedInfo: {
      history: 'Guaviare es departamento de transición entre los Llanos Orientales y la Amazonía, tierra de formaciones rocosas milenarias, arte rupestre que data de 12.000 años, ríos multicolores y biodiversidad que fusiona dos ecosistemas. San José del Guaviare, la capital, fue zona de colonización y hoy es destino de turismo de naturaleza y aventura. La Ciudad de Piedra (Cerros de Lindosa) es laberinto de formaciones rocosas con pinturas rupestres de culturas precolombinas: figuras humanas, animales, símiles de chamanes y escenas de caza. El Raudal del Guayabero tiene pozos naturales con aguas cristalinas color esmeralda. Caño Canoas es versión guaviarense de Caño Cristales con plantas acuáticas rojas, amarillas y verdes. La Puerta de Orión es formación rocosa con hueco que enmarca el cielo. Tranquilandia fue pista de aterrizaje del narcotráfico, hoy recuperada. Comunidades indígenas Jiw, Nukak y Tucano habitan el territorio.',
      climate: 'Tropical húmedo (22-32°C), lluvia frecuente',
      bestTime: 'Diciembre-marzo (menos lluvia); junio-noviembre (colores en caños)',
      population: '110.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Guaviare Mágico',
        duration: '3 días / 2 noches',
        price: '$780.000 COP',
        description: 'Descubre las maravillas naturales y arqueológicas del Guaviare.',
        image: 'https://th.bing.com/th/id/R.6300149fa5dc0c6672258920ea7bf7a6?rik=%2b5vxECi4PR8UuQ&pid=ImgRaw&r=0',
        includes: ['Hospedaje', 'Alimentación completa', 'Tours', 'Transporte terrestre', 'Guías'],
        itinerary: [
          {
            day: 1,
            title: 'Ciudad de Piedra',
            activities: ['Llegada San José', 'Cerros de Lindosa', 'Arte rupestre', 'Puerta de Orión', 'Atardecer']
          },
          {
            day: 2,
            title: 'Caños y Pozos',
            activities: ['Caño Canoas', 'Plantas acuáticas multicolores', 'Raudal del Guayabero', 'Pozos naturales', 'Baño']
          },
          {
            day: 3,
            title: 'Selva',
            activities: ['Caminata selva', 'Comunidad indígena', 'Artesanías', 'Regreso']
          }
        ]
      },
      {
        name: 'Arte Rupestre Milenario',
        duration: '2 días / 1 noche',
        price: '$520.000 COP',
        description: 'Explora las pinturas rupestres de 12.000 años en los Cerros de Lindosa.',
        image: 'https://periodico.unal.edu.co/uploads/UN_Periodico_Digital/Imagenes/2018/Mayo/0530/La_lindosa.jpg',
        includes: ['Hotel', 'Alimentación', 'Guía arqueológico', 'Entradas', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Ciudad de Piedra',
            activities: ['Cerros de Lindosa', 'Murales rupestres', 'Interpretación símbolos', 'Figuras humanas y animales', 'Escenas de caza precolombinas', 'Atardecer desde las rocas']
          },
          {
            day: 2,
            title: 'Más Pinturas',
            activities: ['Otros paneles rupestres', 'Puerta de Orión', 'Fotografía', 'Regreso']
          }
        ]
      },
      {
        name: 'Caño Canoas Multicolor',
        duration: '1 día',
        price: '$220.000 COP',
        description: 'Descubre el caño de siete colores del Guaviare, plantas acuáticas únicas.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoyQZR18vXMCfwhjexJ0_LqHeW978XZnz99g&s',
        includes: ['Transporte', 'Guía naturalista', 'Almuerzo', 'Snorkel'],
        itinerary: [
          {
            day: 1,
            title: 'Caño Mágico',
            activities: ['Salida San José', 'Caño Canoas', 'Plantas Macarenia clavigera (rojas, amarillas, verdes)', 'Snorkel aguas cristalinas', 'Fotografía subacuática', 'Almuerzo campestre', 'Regreso']
          }
        ]
      },
      {
        name: 'Raudal del Guayabero',
        duration: '2 días / 1 noche',
        price: '$580.000 COP',
        description: 'Pozos naturales de aguas esmeralda en el río Guayabero, paraíso escondido.',
        image: 'https://guaviarediferenteatodo.com/wp-content/uploads/2023/03/jpg_20230304_151349_0000-1024x768.jpg',
        includes: ['Hotel', 'Alimentación', 'Transporte 4x4', 'Guía', 'Equipo snorkel'],
        itinerary: [
          {
            day: 1,
            title: 'Pozos Esmeralda',
            activities: ['Viaje al Guayabero', 'Raudal', 'Pozos naturales color esmeralda', 'Natación', 'Saltos', 'Almuerzo ribereño', 'Atardecer en el río']
          },
          {
            day: 2,
            title: 'Exploración',
            activities: ['Más pozos', 'Snorkel', 'Pesca deportiva', 'Regreso San José']
          }
        ]
      },
      {
        name: 'Puerta de Orión Mística',
        duration: '1 día',
        price: '$180.000 COP',
        description: 'Contempla la formación rocosa natural que enmarca el cielo como portal cósmico.',
        image: 'https://www.infobae.com/resizer/v2/TIIWI7ZMENHXLIHMJBYWB6AK3Q.jpeg?auth=9facf12b0436e838bee9178a4e6ecb8c4183b7b41074ff08cf1d3ff254bb8f40&smart=true&width=1200&height=900&quality=85',
        includes: ['Transporte', 'Guía', 'Almuerzo', 'Entrada'],
        itinerary: [
          {
            day: 1,
            title: 'Portal Cósmico',
            activities: ['Cerros de Lindosa', 'Caminata a Puerta de Orión', 'Formación rocosa natural (arco)', 'Vista enmarcada del cielo', 'Fotografías espectaculares', 'Almuerzo', 'Interpretación cultural', 'Regreso']
          }
        ]
      },
      {
        name: 'Selva de Transición Biodiversidad',
        duration: '3 días / 2 noches',
        price: '$720.000 COP',
        description: 'Explora el ecosistema único donde se encuentran llano y Amazonía.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Selva_tropical_en_la_biosfera_de_el_rio_pl%C3%A1tano_Honduras.jpg',
        includes: ['Camping', 'Alimentación', 'Guía biólogo', 'Equipo', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada Selva',
            activities: ['Inicio expedición', 'Zona de transición llano-selva', 'Biodiversidad única', 'Aves de ambos ecosistemas', 'Campamento noche 1']
          },
          {
            day: 2,
            title: 'Fauna y Flora',
            activities: ['Caminata profunda', 'Monos, dantas, aves', 'Plantas medicinales', 'Ríos', 'Campamento noche 2']
          },
          {
            day: 3,
            title: 'Comunidad Indígena',
            activities: ['Visita comunidad Jiw', 'Conocimiento tradicional', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'La Casona', 
        type: 'Comida regional', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Restaurante con comida de la región.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ44j6zq2sr2CsPunOQjTXJHPc_eThgtHdeaA&s', 
        specialties: ['Gamitana', 'Cachama', 'Mojojoy'], 
        rating: 4.1 
      },
      { name: 'El Guaviarense', 
        type: 'Fusión llanera-amazónica', 
        priceRange: 'Desde $20.000 hasta $60.000 COP', 
        description: 'Fusión única de cocina llanera y amazónica.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/9d/65/b3/cocina-arte-y-leyenda.jpg?w=900&h=500&s=1', 
        specialties: ['Mamona guaviarense', 'Palo a pique con pescado', 'Viudo mixto'], 
        rating: 4.3 
      },
      { name: 'Donde Doña Luz', 
        type: 'Comida casera', 
        priceRange: 'Desde $10.000 hasta $50.000 COP', 
        description: 'Comida casera guaviarense auténtica.', 
        image: 'https://hips.hearstapps.com/hmg-prod/images/luz3-1545151052.jpg', 
        specialties: ['Cachama frita', 'Sancocho con chontaduro', 'Arepa híbrida'], 
        rating: 4.0 
      },
      { name: 'Sabor de Transición', 
        type: 'Comida regional', 
        priceRange: 'Desde $15.000 hasta $50.000 COP', 
        description: 'Cocina que refleja la transición llano-selva.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/17/47/21/56/vista-da-frente-do-restaurante.jpg', 
        specialties: ['Gamitana con guarapo', 'Mojojoy con fariña', 'Pescado mixto'], 
        rating: 4.2 
      },
      { name: 'Ciudad de Piedra', 
        type: 'Parrilla', 
        priceRange: 'Desde $20.000 hasta $60.000 COP', 
        description: 'Carnes y pescados a la parrilla estilo guaviarense.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/ca/2b/e5/fogon-de-piedra.jpg?w=900&h=500&s=1', 
        specialties: ['Mamona', 'Gamitana asada', 'Picadillo'], 
        rating: 4.2 
      }
    ],
    gastronomy: {
      description: 'La cocina guaviarense es mestizaje único entre tradición llanera de colonos llegados de Meta y Casanare, y realidad amazónica del territorio donde desembocaron. San José del Guaviare, puerta de la Amazonía, es ciudad joven fundada por colonos que trajeron la mamona, el guarapo, el joropo, y los fusionaron con pescados amazónicos, frutas de la selva, tubérculos indígenas. Las comunidades jiw (guayabero), nukak, tucano conservan conocimiento ancestral de plantas, peces, técnicas de caza. El río Guaviare, poderoso tributario del Orinoco, provee cachama, gamitana, valentón, bocachico. La transición entre sabana y selva crea biodiversidad gastronómica única: se come mamona con yuca amazónica, cachama con guarapo llanero, mojojoy con arepa. Es cocina fronteriza, de identidad en construcción, de colonización y resistencia.',
      typicalDishes: [
        { name: 'Cachama Frita Guaviarense', 
          description: 'Cachama pescada en el río Guaviare se filetea en trozos gruesos, se adoba con sal gruesa, ajo, comino y limón, se enharina levemente y se fríe en aceite de girasol bien caliente hasta quedar dorada, crujiente por fuera, jugosa por dentro. La cachama del Guaviare es especialmente apreciada por alimentarse en aguas limpias donde abundan frutas y semillas que caen de los árboles ribereños, dándole sabor particular. Se sirve con arroz llanero amarillo, patacones de plátano verde, yuca amazónica cocida, ensalada y ají. Es plato que representa la fusión guaviarense: pescado amazónico con técnica llanera.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFkdEZNI_qSr8iofyy4444uNdLghtDRYsgzw&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Mamona Guaviarense', 
          description: 'Ternera asada al estilo llanero tradicional pero con toques amazónicos: se adoba con naranja agria llanera más ají amazónico picante, se asa sobre brasas de leña de la selva (guayacán, roble amazónico) que aportan aromas diferentes. Se sirve con yuca amazónica (más grande y almidonada que la llanera), plátano verde, ensalada, ají de cocona (fruta ácida amazónica) además del ají llanero tradicional, y a veces fariña tostada. Es mamona reconocible pero con identidad propia del Guaviare, símbolo de la fusión cultural entre colonos llaneros y realidad amazónica. Se come en parrandos donde se canta joropo mientras cae la noche sobre la selva.', 
          image: 'https://caracol.com.co/resizer/v2/WUXQK4K2ZNFTPC47VFCC25U4V4.jpg?auth=34c24ba176635d42acbb242b7e58d44ed22452133961c7c3673bb24ef595c1f5&quality=70&width=1200&height=900&smart=true', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Viudo de Pescado Mixto', 
          description: 'Pescados del Guaviare (cachama, bocachico, valentón) se cocinan juntos en caldo con yuca amazónica, plátano verde, plátano maduro, cebolla larga, tomate, ají, cilantro cimarrón. La mezcla de pescados crea sabor complejo, cada uno aportando su característica. El caldo es espeso, rico, aromático. Se sirve en plato hondo con abundante caldo, acompañado de arroz blanco y ají picante. Es plato de diario en San José, donde el pescado es más accesible y económico que la carne de res. Las familias guaviarenses lo cocinan en grandes ollas para alimentar a todos después del trabajo.', 
          image: 'https://i.ytimg.com/vi/KMyWQ52-Jk8/maxresdefault.jpg', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Mojojoy con Fariña', 
          description: 'Larvas de escarabajo extraídas de troncos de palma se asan vivas sobre brasas hasta quedar crujientes por fuera y cremosas por dentro. En Guaviare se sirven acompañadas de fariña tostada (harina de yuca brava) y casabe quebrado, fusionando la proteína indígena con los acompañamientos amazónicos tradicionales. Los colonos llaneros inicialmente rechazaban comer mojojoy, pero las nuevas generaciones nacidas en Guaviare lo han adoptado como parte de su identidad. Se vende en el mercado de San José los fines de semana, junto a pescado y frutas amazónicas, señal del mestizaje gastronómico guaviarense.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlKbP8loRg2UXs28bNhUuBBEfQ8_pNDQbPGA&s', 
          price: '$8.000 - $15.000 COP cada uno' 
        },
        { name: 'Sancocho de Gallina con Chontaduro', 
          description: 'Gallina criolla se cocina en sancocho llanero tradicional (papa, yuca, plátano verde, mazorca) pero con adición de chontaduro, fruto de palma amazónica que aporta sabor dulce, textura harinosa y color amarillo-naranja al caldo. Es fusión perfecta entre técnica llanera e ingrediente amazónico, símbolo de la identidad híbrida guaviarense. Se sirve caliente con arroz blanco, aguacate, cilantro picado y ají. Es plato de domingo, de celebración familiar, donde varias generaciones comparten la mesa: los abuelos que llegaron del llano, los hijos nacidos en transición, los nietos que son ya guaviarenses de corazón.', 
          image: 'https://cdn.colombia.com/gastronomia/2011/07/28/sancocho-de-gallina-1594.gif', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Palo a Pique con Pescado', 
          description: 'Versión guaviarense del palo a pique llanero donde arroz se cocina en paila de hierro sobre fogón de leña, pero en lugar de carne desmechada se usa pescado desmenuzado (cachama, gamitana), mezclado con cebolla larga, tomate, ajo, color, cilantro. El arroz absorbe el sabor del pescado y el humo de la leña amazónica, quedando suelto, aromático, amarillo. Se sirve con plátano maduro frito, yuca, aguacate. Es plato que cuenta la historia del Guaviare: técnica llanera adaptada a ingredientes amazónicos por necesidad y creatividad. Es comida de colonos que aprendieron a vivir de los ríos.', 
          image: 'https://cdn0.recetasgratis.net/es/posts/1/1/0/palo_a_pique_llanero_16011_paso_6_600.jpg', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Gamitana Asada con Guarapo', 
          description: 'Gamitana se asa sobre parrilla con sal, ajo y limón hasta quedar ahumada y jugosa, servida con yuca, plátano verde y ensalada. Lo característico guaviarense es acompañarla con guarapo de caña (jugo de caña fermentado naturalmente), bebida llanera que los colonos trajeron y ahora se produce en trapiches alrededor de San José. El contraste entre pescado amazónico y guarapo llanero es quintesencia guaviarense. Se come en los asaderos ribereños mientras se escucha joropo en el equipo de sonido y se observa el atardecer sobre el río Guaviare, rojo como la sangre.', 
          image: 'https://lh3.googleusercontent.com/blogger_img_proxy/AEn0k_sytlkc0Zy5WS8CV96wy9W-y5c-nC6hMIJJkZtOY2r7ZwdbxGlBzaG3z8mUTqpHPuyAQi260F6bN4wrA_hfLgzWqxm56Z8e4l0oG8v73SnpH36LpVLoNegrJ1nqLaSjRBQF_DaxjXZgBqkQzM0Ngt5RFdrfUS26bzw2aCPG=w1200-h630-p-k-no-nu', 
          price: '$28.000 - $45.000 COP' 
        },
        { name: 'Arepa Llanera con Casabe', 
          description: 'Innovación guaviarense donde masa de arepa de maíz llanera se mezcla con casabe amazónico molido fino, creando arepa híbrida de textura única, crujiente por fuera y suave por dentro. Se asa en budare hasta quedar dorada con manchas oscuras. Se sirve con queso costeño, huevos revueltos, carne desmechada o simplemente con mantequilla. Es símbolo gastronómico de la fusión cultural: dos tradiciones (llanera y amazónica) que se unen en un solo alimento. Las señoras del mercado de San José la venden desde temprano, perfecta para desayuno con chocolate o café.', 
          image: 'https://i.ytimg.com/vi/PaTQKqKNYYs/maxresdefault.jpg', 
          price: '$5.000 - $10.000 COP' 
        }
      ],
      drinks: [
        { name: 'Jugo de Copoazú Amazónico', 
          description: 'Jugo de copoazú del Guaviare, más intenso que en otras regiones. Sabor entre chocolate y frutas tropicales, ácido y energizante.', 
          image: 'https://www.amazonate.com/hubfs/BLOG/BLOG%2013/Copoazu%CC%81.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Chicha de Maíz Llanera', 
          description: 'Chicha fermentada tradicional traída por colonos del Meta. Dulce-ácida, espumosa, bebida de parrandos donde se fusionan llano y selva.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJjqwy8P2n2LdnrHleqMm-ToJmQqL_f9fmPA&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Guarapo de Caña Fermentado', 
          description: 'Guarapo llanero producido en trapiches de San José. Fermentado natural, espumoso, ligeramente alcohólico. Bebida de los nuevos guaviarenses.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzoLg3mtxRtewephNwIwC9tfxLG112xnni-Q&s', 
          price: '$3.500 - $7.000 COP' 
        },
        { name: 'Jugo de Arazá', 
          description: 'Arazá amazónico del Guaviare, fruta ácida y aromática. Jugo refrescante amarillo brillante, rico en vitamina C.', 
          image: 'https://boquisabroso.com.co/wp-content/uploads/2023/11/Receta-de-Jugo-de-Lulo-300x200.jpg', 
          price: '$5.000 - $9.000 COP' 
        },
        { name: 'Masato de Yuca', 
          description: 'Masato amazónico adoptado por colonos llaneros. Fermentado, cremoso, nutritivo. Símbolo de la fusión cultural guaviarense.', 
          image: 'https://jameaperu.com/assets/images/2026/03/masato-de-yuca_800x534.webp', 
          price: '$4.500 - $8.500 COP' 
        },
        { name: 'Chicha de Chontaduro', 
          description: 'Chicha de chontaduro amazónico, fruto de palma color naranja. Nutritiva, energizante, sabor dulce-salado único.', 
          image: 'https://putumayoec.com/wp-content/uploads/2025/06/chicha-de-chonta.png', 
          price: '$4.500 - $9.000 COP' 
        }
      ],
      desserts: [
        { name: 'Frutas Amazónicas Frescas', 
          description: 'Selección de frutas exóticas de transición llano-selva: copoazú, arazá, caimarón, cocona. Frescas de las chagras guaviarenses.', 
          image: 'https://img.freepik.com/foto-gratis/variedad-frutas-frescas-expuestas-cestas_23-2151973380.jpg?semt=ais_hybrid&w=740&q=80', 
          price: '$8.000 - $16.000 COP' 
        },
        { name: 'Dulce de Guayaba Llanero', 
          description: 'Bocadillo tradicional llanero hecho en San José con guayabas locales. Compacto, dulce, perfecto con queso campesino.', 
          image: 'https://www.recetasparaguay.com/base/stock/Recipe/dulce-de-guayaba/dulce-de-guayaba_web.jpg', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Arequipe Casero', 
          description: 'Dulce de leche preparado artesanalmente en paila. Cremoso, intenso, con leche de pequeños hatos guaviarenses.', 
          image: 'https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP3092870A-h-s.webp', 
          price: '$7.000 - $14.000 COP' 
        },
        { name: 'Helado de Copoazú', 
          description: 'Helado artesanal de copoazú amazónico del Guaviare. Cremoso, ácido, sabor único entre chocolate y frutas tropicales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOu3aEC9Ln7B9Fq_Ug3f-8xxjztm-7IUzxPw&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Cocadas de Panela', 
          description: 'Dulce tradicional llanero de coco rallado con panela. Crujientes por fuera, melosas por dentro. Perfectas con café guaviarense.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOu3aEC9Ln7B9Fq_Ug3f-8xxjztm-7IUzxPw&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Casabe con Miel', 
          description: 'Casabe amazónico crujiente untado con miel silvestre o de panela. Fusión perfecta de tradiciones indígenas y colonas.', 
          image: 'https://previews.123rf.com/images/jantroyka/jantroyka1701/jantroyka170100021/70722451-casabe-bammy-beiju-bob-biju-flatbread-of-cassava-tapioca-with-ricotta-and-honey-and-cup-of.jpg', 
          price: '$5.000 - $10.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel Huakari', 
        category: '3 estrellas', 
        location: 'San José del Guaviare', 
        price: '$150.000 COP/noche', 
        promo: 'Desayuno incluido', 
        description: 'Hotel cómodo en San José.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnDgVKgZz7xaZmHeha0sqyZ8qknQa_FfOJEw&s', 
        amenities: ['WiFi', 'Aire', 'Restaurante', 'Tours'], 
        rating: 4.0 
      },
      { name: 'Hotel Lindosa San José', 
        category: '4 estrellas', 
        location: 'San José del Guaviare', 
        price: '$220.000 COP/noche', 
        promo: 'Tour Ciudad de Piedra', 
        description: 'Hotel más completo del Guaviare con paquetes para las maravillas naturales del departamento.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/b2/41/07/img-20170315-181147-largejpg.jpg?w=1200&h=-1&s=1', 
        amenities: ['Piscina', 'WiFi', 'Restaurante', 'AC', 'Tours', 'Bar'], 
        rating: 4.4 
      },
      { name: 'Lodge Serranía Lindosa', 
        category: 'Eco-lodge', 
        location: 'Serranía de la Lindosa', 
        price: '$300.000 COP/noche', 
        promo: 'Arte rupestre + Caño Canoas', 
        description: 'Lodge en la serranía con arte rupestre de 12,000 años y caños multicolores a pasos.', 
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/634822912.jpg?k=79dc7838374cb814a10f2087d135ed78531b02f61b377c6d0324c9e7ad453c0f&o=', 
        amenities: ['Arte rupestre', 'Guías', 'Alimentación', 'Senderos', 'Hamacas'], 
        rating: 4.7 
      },
      { name: 'Posada Caño Canoas Guaviare', 
        category: 'Lodge', 
        location: 'San José del Guaviare', 
        price: '$250.000 COP/noche', 
        promo: 'Tour caño multicolor', 
        description: 'Posada fluvial con tours a los caños multicolores y la Puerta de Orión.', 
        image: 'https://www.hostalcanonevera.com/wp-content/uploads/2025/03/cabana-la-macarena-6.webp', 
        amenities: ['Tours caños', 'Kayak', 'Restaurante', 'WiFi', 'Guías nativos'], 
        rating: 4.5 
      },
      { name: 'Hotel Raudal del Guayabero', 
        category: '3 estrellas', 
        location: 'San José del Guaviare', 
        price: '$170.000 COP/noche', 
        promo: 'Natación pozos gratis', 
        description: 'Hotel a orillas del río con acceso al Raudal del Guayabero y sus pozos de esmeralda.', 
        image: 'https://myreps.travel/wp-content/uploads/2017/08/raudal-inicio2.jpg', 
        amenities: ['Río', 'WiFi', 'Restaurante', 'AC', 'Parqueadero'], 
        rating: 4.2 
      },
      { name: 'Hostal Aventura Guaviare', 
        category: 'Hostal', 
        location: 'San José del Guaviare', 
        price: '$95.000 COP/noche', 
        promo: 'Paquete aventura 3 días', 
        description: 'Hostal para aventureros con paquetes completos de naturaleza, arte rupestre y caños.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/db/3d/77/bungalow-frente-al-rio.jpg?w=400&h=300&s=1', 
        amenities: ['WiFi', 'Cocina', 'Tours completos', 'Parqueadero', 'Guías'], 
        rating: 4.3 
      },
    ],
    touristSites: [
      { name: 'Ciudad de Piedra (Cerros de Lindosa)', 
        description: 'Formaciones rocosas con arte rupestre de 12.000 años de antigüedad.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6qF8tYV3w_URMkACi7xeY5BKwET-CCkHqZA&s', 
        hours: 'Tours desde San José', 
        price: '$80.000 - $120.000 COP', 
        duration: 'Día completo' 
      },
      { name: 'Caño Canoas', 
        description: 'Caño con plantas acuáticas multicolores, similar a Caño Cristales.', 
        image: 'https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP3588423A-h-o.jpeg', 
        hours: 'Tours guiados', 
        price: '$60.000 - $100.000 COP', 
        duration: '4-5 horas' 
      }
    ]
  },

  'Vaupés': {
    name: 'Vaupés',
    region: 'Vaupés',
    description: 'Mitú amazónico, selva profunda, culturas indígenas ancestrales y ríos sagrados.',
    price: 'Desde $1.000.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.rGrDGhcFVv4rXf71EGYw8gHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://viajaporcolombia.com/images/medium/tunel-del-apaporis-1.jpg',
      'https://1af0dd2094.cbaul-cdnwnd.com/3829c649d08d708839dc5465971c9bc2/200000048-7a3b67a3b8/Cerro%20Tipiaca_1.jpeg?ph=1af0dd2094',
      'https://i.pinimg.com/originals/c9/bb/12/c9bb12f9e88dd11073bee13cc7b48b01.jpg'
    ],
    highlights: ['Mitú', 'Río Vaupés', 'Comunidades indígenas', 'Selva virgen'],
    detailedInfo: {
      history: 'Vaupés es el corazón más profundo de la Amazonía colombiana, departamento de selva virgen, ríos caudalosos, comunidades indígenas que mantienen conocimiento ancestral intacto y cosmovisión que honra la naturaleza como sagrada. Mitú, su capital, es accesible solo por avión, ciudad pequeña sobre el río Vaupés en plena selva. El departamento es territorio de más de 20 etnias indígenas incluyendo Cubeo, Wanano, Tucano, Desano, Piratapuyo, Tuyuka, cada una con lengua propia. La Maloca es vivienda tradicional comunitaria donde se conserva el conocimiento de plantas medicinales, cantos sagrados, danzas ceremoniales y uso ritual del yagé. El río Vaupés es arteria vital que conecta comunidades. Los raudales (rápidos) son espacios sagrados. La Piedra del Cocuy es sitio ceremonial. La biodiversidad es abrumadora: jaguares, dantas, monos, guacamayas, peces ornamentales. El acceso limitado preserva la cultura.',
      climate: 'Tropical lluvioso (24-32°C), lluvia constante todo el año',
      bestTime: 'Agosto-octubre (menos lluvia relativa); requiere espíritu aventurero',
      population: '45.000 habitantes (mayoría indígena)'
    },
    tourPlans: [
      {
        name: 'Inmersión Cultural Vaupés',
        duration: '5 días / 4 noches',
        price: '$2.200.000 COP',
        description: 'Experiencia profunda con comunidades indígenas del Vaupés.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQYRsVw3KGghVjHndEGSzc6kANw-8xKA6adw&s',
        includes: ['Vuelos', 'Hospedaje en maloca', 'Alimentación', 'Guías indígenas', 'Transporte fluvial'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Mitú',
            activities: ['Vuelo a Mitú', 'Río Vaupés', 'Introducción cultural', 'Alojamiento']
          },
          {
            day: 2,
            title: 'Comunidad Indígena',
            activities: ['Navegación río', 'Llegada comunidad', 'Maloca tradicional', 'Plantas medicinales', 'Pesca']
          },
          {
            day: 3,
            title: 'Conocimiento Ancestral',
            activities: ['Caminata selva', 'Cazabe artesanal', 'Medicina tradicional', 'Cantos sagrados']
          },
          {
            day: 4,
            title: 'Selva Profunda',
            activities: ['Expedición selva', 'Avistamiento fauna', 'Raudales sagrados', 'Ceremonia']
          },
          {
            day: 5,
            title: 'Regreso',
            activities: ['Despedida comunidad', 'Mitú', 'Vuelo regreso']
          }
        ]
      },
      {
        name: 'Maloca Tradicional Experiencia',
        duration: '3 días / 2 noches',
        price: '$1.600.000 COP',
        description: 'Vive en una maloca tradicional, centro de la vida comunitaria indígena.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSggShEADlHGm57NgEB3Hb46VJRbIptl5ckDQ&s',
        includes: ['Vuelo ida/vuelta', 'Alojamiento maloca', 'Alimentación tradicional', 'Actividades comunitarias'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Comunidad',
            activities: ['Vuelo Mitú', 'Navegación río Vaupés', 'Bienvenida maloca', 'Integración familiar', 'Hamaca tradicional', 'Cena comunitaria']
          },
          {
            day: 2,
            title: 'Vida Diaria',
            activities: ['Pesca tradicional', 'Preparación cazabe (pan de yuca)', 'Cosecha de chagra (huerto)', 'Artesanía cestería', 'Historias del abuelo', 'Cantos nocturnos']
          },
          {
            day: 3,
            title: 'Despedida',
            activities: ['Ritual de despedida', 'Intercambio regalos', 'Regreso Mitú', 'Vuelo']
          }
        ]
      },
      {
        name: 'Río Vaupés Navegación',
        duration: '4 días / 3 noches',
        price: '$1.800.000 COP',
        description: 'Navega el poderoso río Vaupés visitando comunidades ribereñas.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhppNwiGF02zS5qMYx8MzeVze3WnewLv_8kw&s',
        includes: ['Vuelos', 'Bote', 'Alojamiento comunidades', 'Alimentación', 'Guías locales'],
        itinerary: [
          {
            day: 1,
            title: 'Inicio Navegación',
            activities: ['Vuelo Mitú', 'Salida río Vaupés', 'Primera comunidad Cubeo', 'Intercambio cultural', 'Noche maloca']
          },
          {
            day: 2,
            title: 'Río Arriba',
            activities: ['Navegación aguas arriba', 'Raudales', 'Comunidad Wanano', 'Pesca con atarraya', 'Historias ancestrales']
          },
          {
            day: 3,
            title: 'Comunidad Tucano',
            activities: ['Llegada Tucano', 'Medicina del bosque', 'Cazabe y fariña', 'Baile tradicional']
          },
          {
            day: 4,
            title: 'Regreso',
            activities: ['Navegación regreso', 'Mitú', 'Vuelo retorno']
          }
        ]
      },
      {
        name: 'Medicina Ancestral y Plantas',
        duration: '3 días / 2 noches',
        price: '$1.700.000 COP',
        description: 'Aprende sobre medicina tradicional amazónica con taitas expertos.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLFeJyWl7yMfS3noBOYuIqcOK0_D62sEd3Sg&s',
        includes: ['Vuelos', 'Alojamiento', 'Alimentación', 'Guía chamán', 'Transporte'],
        itinerary: [
          {
            day: 1,
            title: 'Introducción Medicina',
            activities: ['Vuelo Mitú', 'Comunidad sanadora', 'Introducción plantas medicinales', 'Jardín etnobotánico', 'Limpieza espiritual']
          },
          {
            day: 2,
            title: 'Conocimiento Profundo',
            activities: ['Caminata selva medicinal', 'Identificación plantas', 'Preparación remedios', 'Cantos curativos', 'Cosmogonía indígena']
          },
          {
            day: 3,
            title: 'Cierre',
            activities: ['Ceremonia cierre', 'Entrega conocimientos', 'Regreso']
          }
        ]
      },
      {
        name: 'Raudales Sagrados',
        duration: '2 días / 1 noche',
        price: '$1.400.000 COP',
        description: 'Visita los raudales sagrados del Vaupés, espacios ceremoniales ancestrales.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROCU8_hvihzx37bIsB3JSaf4GdDqR9lxl0rQ&s',
        includes: ['Vuelo ida/vuelta', 'Bote', 'Guía indígena', 'Alimentación', 'Alojamiento'],
        itinerary: [
          {
            day: 1,
            title: 'Viaje a Raudales',
            activities: ['Vuelo Mitú', 'Navegación río', 'Raudales sagrados', 'Explicación cosmogónica', 'Pesca', 'Noche ribereña']
          },
          {
            day: 2,
            title: 'Ritual y Regreso',
            activities: ['Ceremonia en raudal', 'Ofrenda al agua', 'Natación sagrada', 'Regreso Mitú', 'Vuelo']
          }
        ]
      },
      {
        name: 'Selva Virgen Vaupés',
        duration: '4 días / 3 noches',
        price: '$1.900.000 COP',
        description: 'Expedición a la selva más virgen de Colombia, biodiversidad extrema.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4RwMexgeeO6MgD_qJpszx5imF50hBBKWLbA&s',
        includes: ['Vuelos', 'Guía indígena', 'Camping selva', 'Alimentación', 'Equipo'],
        itinerary: [
          {
            day: 1,
            title: 'Entrada Selva',
            activities: ['Vuelo Mitú', 'Inicio trekking', 'Selva primaria', 'Fauna salvaje', 'Campamento 1']
          },
          {
            day: 2,
            title: 'Profundidad',
            activities: ['Caminata profunda', 'Monos tití, jaguares (rastros)', 'Guacamayas', 'Plantas gigantes', 'Campamento 2']
          },
          {
            day: 3,
            title: 'Supervivencia',
            activities: ['Técnicas supervivencia indígena', 'Agua potable selva', 'Construcción refugio', 'Pesca artesanal', 'Campamento 3']
          },
          {
            day: 4,
            title: 'Salida',
            activities: ['Regreso Mitú', 'Vuelo retorno']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Restaurante Mitú', 
        type: 'Comida amazónica', 
        priceRange: 'Desde $15.000 COP', 
        description: 'Restaurante básico con pescado de río.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/c4/e6/96/nueva-imagen-de-pataclaun.jpg?w=900&h=500&s=1', 
        specialties: ['Pirarucú', 'Casabe', 'Mojojoy'], 
        rating: 3.9 
      },
      { name: 'Maloca Cubeo', 
        type: 'Comida indígena', 
        priceRange: 'Desde $20.000 COP', 
        description: 'Gastronomía ancestral de comunidades cubeo.', 
        image: 'https://maloka.org/wp-content/uploads/2025/10/restaurante-parrillisimo-maloka.jpg', 
        specialties: ['Pirarucú asado', 'Casabe tradicional', 'Tucunaré con tucupí'], 
        rating: 4.0 
      },
      { name: 'Donde Doña María', 
        type: 'Comida casera', 
        priceRange: 'Desde $20.000 COP', 
        description: 'Comida amazónica simple y auténtica.', 
        image: 'https://mall.paginasamarillasinternet.com/wp-content/uploads/2025/08/Restaurante-Dona-Maria-y-Sabor-02.jpg', 
        specialties: ['Tucunaré en caldo', 'Fariña', 'Pescado moqueado'], 
        rating: 3.7 
      },
      { name: 'Río Vaupés', 
        type: 'Pescados', 
        priceRange: 'Desde $25.000 COP', 
        description: 'Pescados frescos del río Vaupés diariamente.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/19/cf/a4/aa/brand-new-rio.jpg', 
        specialties: ['Gamitana moquiada', 'Quiñapira', 'Hormigas yapurá'], 
        rating: 3.8 
      },
      { name: 'Sabor Ancestral', 
        type: 'Comida tradicional', 
        priceRange: 'Desde $30.000 COP', 
        description: 'Recetas ceremoniales de pueblos del Vaupés.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/96/40/2b/espectacular-lugar-para.jpg?w=900&h=500&s=1', 
        specialties: ['Mojojoy ceremonial', 'Caguana', 'Carne de monte'], 
        rating: 3.9 
      }
    ],
    gastronomy: {
      description: 'La cocina vaupense es expresión más pura y ancestral de la Amazonía colombiana, donde 25 etnias indígenas (cubeo, desano, siriano, piratapuyo, tukano, wanano, barasano, tatuyo, yukuna) preservan conocimiento culinario milenario transmitido oralmente. Mitú, capital remota accesible solo por aire, es ventana a mundo donde la comida es ritual, medicina, identidad. El río Vaupés y sus afluentes son caminos sagrados llenos de pirarucú, tucunaré, arawana. La maloca (casa comunal) es espacio de transformación donde yuca brava venenosa se convierte en casabe, fariña, caguana. El mojojoy no es snack sino medicina ancestral. Las frutas del cananguchal (bosque de palma canangucha) alimentan durante meses. La caguana masticada por mujeres fermenta en bateas ceremoniales. Es gastronomía chamánica, de ayuno ritual antes de yagé, de dietas vegetales estrictas, de respeto profundo a espíritus de plantas y animales.',
      typicalDishes: [
        { name: 'Pirarucú Asado', 
          description: 'El pirarucú (paiche, arapaima) es pez de agua dulce más grande del mundo, puede pesar hasta 200 kilos y medir 3 metros. En Vaupés se pesca con arpón desde canoa, siguiendo conocimiento ancestral de sus rutas y épocas. La carne se corta en filetes gruesos, se sala, se asa sobre parrilla de varetas verdes colocada sobre brasas de leña aromática de la selva. La carne es blanca, firme, casi carnosa, de textura única. Se sirve con casabe quebrado, yuca cocida, ají amazónico hecho con cocona y hormigas tostadas, y fariña. Es plato ceremonial, compartido en la maloca durante rituales, preparado por los hombres pescadores mientras las mujeres preparan el casabe.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgcZAY2zp70N5IUE0meTBhvKtAwFh0L1YvUA&s', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Casabe Tradicional Vaupense', 
          description: 'El casabe es pan sagrado de la Amazonía, elaborado por mujeres en proceso ritual que puede tomar días. La yuca brava se cosecha de la chagra, se pela, se ralla en ralladores de madera con espinas de palma incrustadas, se exprime en sebucán (cilindro tejido que al estirarse exprime la masa eliminando ácido cianhídrico venenoso). El líquido exprimido (yare) se hierve para hacer tucupí (salsa negra). La masa seca se cierne en cernidor tejido y se tuesta en budare grande de barro sobre fogón durante horas, formando tortas delgadas de 50-70 cm. El resultado es crujiente, neutro, durable meses sin refrigeración. Se come quebrado con pescado, carne de monte, hormigas, o solo. Es identidad, es supervivencia, es tradición femenina sagrada.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiTUotOi9OCyPyEZSP-Gi4tOwL-isKY8gXVQ&s', 
          price: '$5.000 - $8.000 COP' 
        },
        { name: 'Mojojoy Ceremonial', 
          description: 'En Vaupés el mojojoy no es solo comida sino medicina ancestral. Las larvas se extraen de troncos de palma canangucha o chontaduro muertos, siguiendo conocimiento transmitido por shamanes sobre cuáles troncos contienen larvas y cuándo. Se asan vivas sobre brasas en la maloca durante ceremonias. Los ancianos cuentan que comer mojojoy da fuerza espiritual, mejora visión nocturna, conecta con espíritus de la selva. Se consumen en dietas especiales antes de caza, pesca importante, o rituales de yagé. El sabor intenso, graso, se acompaña con caguana ceremonial fermentada. No todos pueden comer mojojoy en cualquier momento: hay restricciones según edad, género, estado espiritual. Es alimento sagrado.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS12o4QF_23fT0yaDmx1zeDenlwHW83cq-hAg&s', 
          price: '$10.000 - $20.000 COP por porción ceremonial' 
        },
        { name: 'Tucunaré en Caldo con Tucupí', 
          description: 'Tucunaré (pavón) se cocina en caldo con yuca, plátano, ají, pero la característica vaupense es agregar tucupí, salsa negra fermentada hecha del líquido venenoso exprimido de la yuca brava, hervido durante horas hasta que el veneno se evapora y queda líquido oscuro, espeso, de sabor fuerte, ácido, único. El tucupí transforma el caldo común en plato de identidad vaupense, de sabor que no existe en ninguna otra región de Colombia. Se sirve en totumas (calabazos), comido con cucharas de madera tallada. Es plato de conocimiento ancestral: saber procesar veneno en alimento requiere generaciones de sabiduría.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHBrD5MNMlEnNWotut5ducFKrXEnn0zBz8Ig&s', 
          price: '$25.000 - $40.000 COP' 
        },
        { name: 'Hormiga Yapurá Tostada', 
          description: 'La yapurá es hormiga grande de trasero rojizo que sale de los hormigueros en vuelos nupciales durante temporada de lluvias. En Vaupés se recolectan en grandes cantidades, se tuestan vivas en budare hasta quedar crujientes, se muelen en mortero formando polvo que se usa como condimento, o se comen enteras. Tienen sabor intenso, cítrico, medicinal. Se cree que dan fuerza, curan enfermedades, protegen de espíritus malignos. Se mezclan con ají para formar salsa que acompaña pescado y casabe. Los niños vaupenses crecen comiendo hormigas, es parte de su formación cultural. En Mitú se venden en bolsitas en el pequeño mercado.', 
          image: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/node/article/field_image/Foto%201-%20Hormigas%20culonas.jpeg', 
          price: '$15.000 - $25.000 COP por bolsita' 
        },
        { name: 'Pescado Moqueado con Ají de Hormiga', 
          description: 'Pescado (gamitana, bocachico, sardinas amazónicas) se moquea: se sala, se ahúma lentamente sobre parrilla de varetas durante 8-12 horas hasta quedar seco, rígido, preservado. Dura semanas sin refrigeración, esencial para viajes largos por río. Para comer, se desmenuza y se mezcla con ají hecho de hormigas yapurá tostadas y molidas, cocona (fruta ácida), cilantro de monte, cebolla silvestre. Se come con casabe quebrado, mojando pedazos en el ají. Es comida de viaje, de expediciones de caza, de comunidades remotas sin acceso a pescado fresco diario. El sabor es intenso, ahumado, ácido, picante, complejo.', 
          image: 'https://www.elespectador.com/resizer/5CPWA8MICvE39IxDwVjEMe-w8tw=/arc-anglerfish-arc2-prod-elespectador/public/5IZX6CLUQBF5DGEVZJAIYZTULA.jpg', 
          price: '$22.000 - $38.000 COP' 
        },
        { name: 'Quiñapira (Caldo Ritual)', 
          description: 'Caldo tradicional preparado para ceremonias importantes: nacimientos, iniciaciones, curaciones shamánicas. Se cocina pescado pequeño entero (sardinas, bocachico) con ají picante amazónico, cilantro de monte, sal, en agua pura del río. El caldo debe ser picante, casi ardiente. Se sirve muy caliente en totumas. Según tradición, limpia el cuerpo, prepara el espíritu, purifica antes de ceremonias de yagé. Las mujeres embarazadas toman quiñapira especial con menos ají. Los cazadores lo toman antes de expediciones largas. Los shamanes lo prescriben para diferentes malestares. Es medicina tanto como comida, preparada con intención ritual, consumida con respeto.', 
          image: 'https://i.ytimg.com/vi/kMFHWF115Dg/maxresdefault.jpg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Fariña con Carne de Monte', 
          description: 'Fariña (harina gruesa tostada de yuca brava) se sirve acompañando carne de monte: danta, cafuche (pecarí), armadillo, guara, cazados siguiendo calendarios ancestrales que respetan ciclos reproductivos de animales. La carne se asa sobre brasas, se desmenuza, se mezcla con fariña tostada formando una especie de farofa brasileña. Se come con las manos, formando bolas que se llevan a la boca. Es comida de cazadores, preparada en campamentos de caza en lo profundo de la selva, donde solo hay lo que se caza, se pesca, se recolecta. La fariña es fundamental: da saciedad, energía, se transporta fácil, no se daña.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt0Xb9P9BaLfF1GO818A-2qD8UdzCLxh2-AQ&s', 
          price: '$30.000 - $50.000 COP' 
        }
      ],
      drinks: [
        { name: 'Caguana Ceremonial', 
          description: 'Bebida sagrada de yuca brava masticada por mujeres y fermentada en bateas. Espesa, ácida, nutritiva. Consumida en rituales y ceremonias ancestrales.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK9rVSWkVcQztJMQhKOeK_W3i94jrh3-zAxA&s', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Jugo de Asaí', 
          description: 'Açai amazónico del Vaupés, fruto sagrado de color morado intenso. Energizante, antioxidante, sabor terroso único de la selva profunda.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFRT4-kOBVkcNBXA8xn1_gB7nSKkPc6mocqA&s', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Tucupí', 
          description: 'Líquido negro fermentado extraído de yuca brava, hervido para eliminar veneno. Sabor intenso, ácido, único. Usado en caldos ceremoniales.', 
          image: 'https://cms2.vitapp.com/wp-content/uploads/2020/05/Tucupi-.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Chicha de Piña Silvestre', 
          description: 'Chicha de piña amazónica silvestre fermentada naturalmente. Más ácida y aromática que la cultivada, refrescante y tradicional.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTObf8fVOGnFcaxcec08VX0CwSxfPmt2l1d_A&s', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Jugo de Bacaba', 
          description: 'Jugo de bacaba, fruta de palma amazónica prima del asaí. Color morado, sabor terroso, energizante. Recolectada por comunidades indígenas.', 
          image: 'https://cms2.vitapp.com/wp-content/uploads/2020/05/bacaba.png', 
          price: '$6.000 - $11.000 COP' 
        },
        { name: 'Agua de Canangucha', 
          description: 'Agua fresca del coco de palma canangucha de los cananguchales vaupenses. Dulce natural, hidratante, refrescante. Bebida del bosque inundado.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4qYcs9lMwXRUTKuGqBxk1ri2KxeKbS7cRAA&s', 
          price: '$5.000 - $10.000 COP' 
        }
      ],
      desserts: [
        { name: 'Frutas Amazónicas Frescas', 
          description: 'Selección de frutas sagradas de la selva profunda: asaí, bacaba, uva caimarona, ingá, copoazú. Frescas, sin procesar, en su estado natural.', 
          image: 'https://img.freepik.com/fotos-premium/plumeria-flor-frutas-exoticas-frescas-caja-madera-closeup_107592-465.jpg?semt=ais_hybrid&w=740&q=80', 
          price: '$10.000 - $20.000 COP' 
        },
        { name: 'Hormigas Yapurá Tostadas', 
          description: 'Hormigas arrieras grandes tostadas vivas hasta quedar crujientes. Sabor intenso cítrico-terroso. Pueden ser dulces o saladas. Proteína ancestral.', 
          image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/JWDBXS46KFEQXDEFOGM2TDM574.jpeg', 
          price: '$15.000 - $25.000 COP' 
        },
        { name: 'Miel de Abejas Nativas', 
          description: 'Miel silvestre de abejas sin aguijón de la selva vaupense. Sabor medicinal, intenso, aromático. Considerada medicina ancestral sagrada.', 
          image: 'https://i.ytimg.com/vi/ROsOk1VZ8RI/maxresdefault.jpg', 
          price: '$20.000 - $40.000 COP' 
        },
        { name: 'Coco de Canangucha', 
          description: 'Fruto de palma canangucha cocido. Textura harinosa color naranja, sabor dulce natural. Rico en vitaminas y aceites. Alimento tradicional.', 
          image: 'https://imgs.mongabay.com/wp-content/uploads/sites/25/2023/05/26005552/WhatsApp-Image-2023-05-25-at-7.46.51-PM-6.jpeg', 
          price: '$6.000 - $12.000 COP' },
        { name: 'Pupunha Cocida', 
          description: 'Chontaduro (pupunha) cocido en agua con sal. Color naranja, textura harinosa, sabor dulce-salado. Alimento básico de comunidades del Vaupés.', 
          image: 'https://www.shutterstock.com/image-photo/roasted-fruit-pupunha-palm-bactris-260nw-2422081679.jpg', 
          price: '$5.000 - $10.000 COP' },
        { name: 'Ingá Amazónico', 
          description: 'Fruta de vaina larga con pulpa algodonosa blanca y dulce. Se chupa directamente de la semilla. Sabor delicado, dulce natural de la selva.', 
          image: 'https://media.istockphoto.com/id/927733542/photo/inga-pod-native-tropical-fruit-from-amazon-rainforest.jpg?s=612x612&w=is&k=20&c=WAR1puEzcFt_92SrI6O4RhaPNDumkrW0dv5X4aDPR3E=', 
          price: '$4.000 - $8.000 COP' }
      ]
    },
    hotels: [
      { name: 'Hotel Waira Selva', 
        category: 'Básico', 
        location: 'Mitú', 
        price: '$130.000 COP/noche', 
        promo: 'Hospedaje sencillo', 
        description: 'Hotel básico en Mitú.', 
        image: 'https://wairahotel.com.co/wp-content/uploads/2024/08/1-26-1024x683.webp', 
        amenities: ['Ventilador', 'Mosquitero', 'WiFi limitado'], 
        rating: 3.7 
      },
      { name: 'Hotel Vaupés Real Mitú', 
        category: '3 estrellas', 
        location: 'Mitú', 
        price: '$180.000 COP/noche', 
        promo: 'Tour comunidades indígenas', 
        description: 'El mejor hotel en Mitú, punto de partida para explorar el Vaupés profundo.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/3f/62/0e/caption.jpg?w=1200&h=-1&s=1', 
        amenities: ['AC', 'WiFi', 'Restaurante', 'Tours fluviales', 'Parqueadero'], 
        rating: 4.0 
      },
      { name: 'Maloca Lodge Vaupés', 
        category: 'Eco-lodge', 
        location: 'Mitú', 
        price: '$350.000 COP/noche', 
        promo: 'Inmersión cultural indígena', 
        description: 'Lodge inspirado en malocas con experiencias culturales de las 20+ etnias del Vaupés.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/51/34/f3/getlstd-property-photo.jpg?w=900&h=500&s=1', 
        amenities: ['Maloca ceremonial', 'Guías indígenas', 'Alimentación', 'Tours', 'Canoa'], 
        rating: 4.6 
      },
      { name: 'Posada Cubeo Río Vaupés', 
        category: 'Lodge', 
        location: 'Mitú', 
        price: '$280.000 COP/noche', 
        promo: 'Navegación río sagrado', 
        description: 'Posada con familia Cubeo en orilla del Río Vaupés con cantos ceremoniales y pesca.', 
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/840x460/160556000.jpg?k=d0b2d4978f9e9a88196f6dd396948513dd3d1091125c8adbea142e75f64d7523&o=', 
        amenities: ['Cultura Cubeo', 'Pesca ancestral', 'Alimentación', 'Canoa', 'Danzas'], 
        rating: 4.5 
      },
      { name: 'Hospedaje Selva Profunda', 
        category: 'Hostal', 
        location: 'Mitú', 
        price: '$110.000 COP/noche', 
        promo: 'Tour selva gratis', 
        description: 'Hospedaje sencillo en Mitú con tours a comunidades y naturaleza amazónica.', 
        image: 'https://tse2.mm.bing.net/th/id/OIP.vF5rCcgYFdyet738SDLG2wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', 
        amenities: ['Ventilador', 'WiFi', 'Restaurante', 'Tours', 'Hamacas'], 
        rating: 3.9 
      },
      { name: 'Apart-hotel Mitú Residencias', 
        category: 'Apart-hotel', 
        location: 'Mitú', 
        price: '$160.000 COP/noche', 
        promo: 'Estadías largas con cocina', 
        description: 'Apart-hotel para investigadores y cooperantes que trabajan en el Vaupés.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmH2KfJuBH66FLbPxFgHc42hOzdqQEp1HAFA&s', 
        amenities: ['Cocina equipada', 'WiFi', 'AC', 'Lavandería', 'Parqueadero'], 
        rating: 3.8 
      },
    ],
    touristSites: [
      { name: 'Comunidades Indígenas del Vaupés', 
        description: 'Experiencia cultural con etnias que preservan conocimiento ancestral.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-tkLw2FhV_adjkATCwBKNA2OfOEksnqzUZw&s', 
        hours: 'Tours organizados', 
        price: '$400.000 - $800.000 COP', 
        duration: '3-5 días' 
      },
      { name: 'Río Vaupés', 
        description: 'Río sagrado que conecta comunidades en la selva profunda.', 
        image: 'https://media-cdn.tripadvisor.com/media/photo-s/22/cc/57/fe/la-vista-del-rio-vaupes.jpg', 
        hours: 'Navegación diurna', 
        price: 'Incluido en tours', 
        duration: 'Variable' 
      }
    ]
  },

  'Vichada': {
    name: 'Vichada',
    region: 'Vichada',
    description: 'Puerto Carreño fronterizo, sabana infinita, ríos Orinoco y Meta, fauna salvaje.',
    price: 'Desde $700.000 COP',
    image: 'https://tse4.mm.bing.net/th/id/OIP.uOKciKRGgAXXd9Ab7JIh3AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdvtKSSM2O7zfKg48-nn9lzxYABAAylE_hRw&s',
      'https://www.todacolombia.com/imagenes/departamentos-de-colombia/Vichada/Turismo_departamento_Vichada_small.jpg',
      'https://elrinconcolombiano.com/wp-content/uploads/2021/07/playas-del-rio-orinoco-en-vichada.jpg'
    ],
    highlights: ['Puerto Carreño', 'Orinoco', 'Tuparro', 'Sabana virgen'],
    detailedInfo: {
      history: 'Vichada es el departamento más grande y menos poblado de Colombia, inmensa sabana donde la civilización se rinde ante la naturaleza salvaje, el río Orinoco marca la frontera con Venezuela, y la vida transcurre al ritmo de atardeceres que parecen interminables. Puerto Carreño, su capital, es pueblo fronterizo sobre el río Orinoco, accesible principalmente por avión, puerta a aventuras extremas. El Parque Nacional Natural El Tuparro es joya de biodiversidad: sabanas, ríos cristalinos, cerros que emergen dramáticamente, playas de río de arena blanca, raudales espectaculares y fauna que incluye nutrias gigantes, delfines de río rosados, jaguares, dantas y cientos de especies de aves. Los atardeceres en el Orinoco son legendarios, el cielo se tiñe de naranja, rojo y púrpura reflejándose en el río inmenso. Comunidades indígenas Sikuani, Piaroa, Curripaco y Puinave habitan el territorio. La pesca deportiva es excepcional.',
      climate: 'Sabana tropical (24-35°C), seco diciembre-marzo, lluvioso abril-noviembre',
      bestTime: 'Diciembre-marzo (seco, mejor acceso); abril-mayo (transición)',
      population: '75.000 habitantes'
    },
    tourPlans: [
      {
        name: 'Tuparro Salvaje',
        duration: '4 días / 3 noches',
        price: '$1.600.000 COP',
        description: 'Aventura al corazón del Parque Tuparro y el Orinoco.',
        image: 'https://wildexpedition.com/wp-content/uploads/2022/09/Parque-Tuparro-Vichada-Rio-Orinoco-Colombia-@MatBohringer-2295.jpg',
        includes: ['Vuelo ida/vuelta', 'Hospedaje', 'Alimentación', 'Tours', 'Transporte fluvial', 'Guías'],
        itinerary: [
          {
            day: 1,
            title: 'Puerto Carreño - Orinoco',
            activities: ['Vuelo Puerto Carreño', 'Río Orinoco', 'Atardecer legendario', 'Alojamiento']
          },
          {
            day: 2,
            title: 'Parque Tuparro',
            activities: ['Navegación río Tomo', 'Raudales de Maipures', 'Playas de río', 'Avistamiento fauna']
          },
          {
            day: 3,
            title: 'Cerros y Sabana',
            activities: ['Cerro Tomás', 'Vista panorámica sabana', 'Comunidad indígena', 'Pesca deportiva']
          },
          {
            day: 4,
            title: 'Regreso',
            activities: ['Última navegación', 'Puerto Carreño', 'Vuelo regreso']
          }
        ]
      },
      {
        name: 'Atardecer en el Orinoco',
        duration: '2 días / 1 noche',
        price: '$980.000 COP',
        description: 'Contempla los atardeceres más espectaculares de Colombia en el río Orinoco.',
        image: 'https://media.istockphoto.com/id/495097706/es/foto/atardecer-en-el-r%C3%ADo-orinoco.jpg?s=612x612&w=0&k=20&c=qrRqcNTZR8_vN3Wgx1-oPPb7URkGwcXnz3DK21IGJBw=',
        includes: ['Vuelo ida/vuelta', 'Hotel río', 'Alimentación', 'Paseo en bote', 'Guía'],
        itinerary: [
          {
            day: 1,
            title: 'Orinoco Mágico',
            activities: ['Vuelo Puerto Carreño', 'Check-in hotel', 'Paseo río Orinoco', 'Atardecer legendario (cielo naranja-rojo)', 'Cena pescado del río', 'Noche estrellada']
          },
          {
            day: 2,
            title: 'Amanecer y Regreso',
            activities: ['Amanecer en el Orinoco', 'Pesca matutina', 'Desayuno', 'Vuelo regreso']
          }
        ]
      },
      {
        name: 'Raudales de Maipures',
        duration: '3 días / 2 noches',
        price: '$1.400.000 COP',
        description: 'Explora los raudales más impresionantes del Orinoco, considerados octava maravilla natural.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Orinoco-Landschaft.JPG',
        includes: ['Vuelo ida/vuelta', 'Campamento', 'Alimentación', 'Navegación', 'Guías indígenas'],
        itinerary: [
          {
            day: 1,
            title: 'Viaje a Maipures',
            activities: ['Vuelo Puerto Carreño', 'Navegación río Orinoco', 'Llegada raudales', 'Campamento ribereño', 'Sonido del agua']
          },
          {
            day: 2,
            title: 'Exploración Raudales',
            activities: ['Navegación entre raudales', 'Formaciones rocosas', 'Piscinas naturales', 'Pesca payara', 'Atardecer espectacular']
          },
          {
            day: 3,
            title: 'Regreso',
            activities: ['Última visita raudales', 'Navegación regreso', 'Vuelo Puerto Carreño']
          }
        ]
      },
      {
        name: 'Pesca Deportiva Orinoco',
        duration: '3 días / 2 noches',
        price: '$1.350.000 COP',
        description: 'Pesca de clase mundial: payara, pavón, bagre gigante en el poderoso Orinoco.',
        image: 'https://www.fishcolombia.com/wp-content/uploads/2023/07/ORINOCOPRIMERGRUPO-85-scaled.jpg',
        includes: ['Vuelo ida/vuelta', 'Campamento pescador', 'Alimentación', 'Equipo pesca', 'Guía experto', 'Bote'],
        itinerary: [
          {
            day: 1,
            title: 'Primera Jornada',
            activities: ['Vuelo Puerto Carreño', 'Instalación campamento', 'Primer día pesca', 'Payara colmilluda', 'Preparación captura']
          },
          {
            day: 2,
            title: 'Pesca Intensiva',
            activities: ['Jornada completa pesca', 'Diferentes zonas del río', 'Pavón real', 'Bagre gigante', 'Técnicas locales', 'Asado pescado']
          },
          {
            day: 3,
            title: 'Última Pesca',
            activities: ['Pesca matutina', 'Despedida del río', 'Regreso']
          }
        ]
      },
      {
        name: 'Sabana Virgen Safari',
        duration: '2 días / 1 noche',
        price: '$1.100.000 COP',
        description: 'Safari fotográfico por la sabana más virgen de Colombia, fauna salvaje.',
        image: 'https://travelgrafia.co/wp-content/uploads/2022/10/Safari-llanero-en-los-Llanos-Orientales.jpg',
        includes: ['Vuelo ida/vuelta', 'Transporte 4x4', 'Campamento', 'Alimentación', 'Guía naturalista'],
        itinerary: [
          {
            day: 1,
            title: 'Safari Día',
            activities: ['Vuelo Puerto Carreño', 'Entrada sabana virgen', 'Venados sabaneros', 'Osos hormigueros', 'Dantas', 'Aves rapaces', 'Campamento bajo estrellas']
          },
          {
            day: 2,
            title: 'Amanecer Safari',
            activities: ['Amanecer sabana', 'Última búsqueda fauna', 'Fotografías', 'Regreso Puerto Carreño', 'Vuelo']
          }
        ]
      },
      {
        name: 'Comunidad Sikuani Ancestral',
        duration: '3 días / 2 noches',
        price: '$1.250.000 COP',
        description: 'Convive con la comunidad Sikuani, guardianes de la sabana y el Orinoco.',
        image: 'https://colombia.un.org/sites/default/files/styles/featured_image/public/2022-08/Casa%20Sikunai.JPG?itok=j5ZdoF7d',
        includes: ['Vuelo ida/vuelta', 'Alojamiento comunidad', 'Alimentación tradicional', 'Actividades culturales', 'Guía indígena'],
        itinerary: [
          {
            day: 1,
            title: 'Llegada Comunidad',
            activities: ['Vuelo Puerto Carreño', 'Viaje comunidad Sikuani', 'Bienvenida tradicional', 'Maloca comunitaria', 'Integración familiar', 'Historias orales']
          },
          {
            day: 2,
            title: 'Vida Sikuani',
            activities: ['Pesca en el río', 'Caza con cerbatana (práctica)', 'Artesanía tradicional', 'Cantos y danzas', 'Comida comunitaria', 'Cosmogonía Sikuani']
          },
          {
            day: 3,
            title: 'Despedida',
            activities: ['Ceremonia despedida', 'Intercambio cultural', 'Regreso']
          }
        ]
      }
    ],
    restaurants: [
      { name: 'Donde La Negra', 
        type: 'Comida llanera', 
        priceRange: 'Desde $15.000 COP',
        description: 'Restaurante en Puerto Carreño con comida típica.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkOJ-ddYKHF3P_ORmdN4iAipMtCTCV-OeF2Q&s', 
        specialties: ['Payara', 'Cachama', 'Mamona'], 
        rating: 4.0 
      },
      { name: 'Orinoco Grill', 
        type: 'Parrilla', 
        priceRange: 'Desde $20.000 COP',
        description: 'Carnes y pescados del Orinoco a la parrilla.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgTPdVBYxCCLfG8ZzasvzEZWUvAXPjVa4WdA&s', 
        specialties: ['Mamona vichadense', 'Bagre rayado', 'Payara asada'], 
        rating: 4.2 
      },
      { name: 'Donde Don Carlos', 
        type: 'Comida casera', 
        priceRange: 'Desde $20.000 COP',
        description: 'Comida llanera casera y pescados frescos.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Zo97Q_QqvUY14lJ0JIqIqPCRu6r82gUOzQ&s', 
        specialties: ['Valentón en caldo', 'Cachama del Tuparro', 'Palo a pique'], 
        rating: 3.9 
      },
      { name: 'Sabana y Río', 
        type: 'Comida regional', 
        priceRange: 'Desde $25.000 COP',
        description: 'Fusión de tradición llanera y amazónica sikuani.', 
        image: 'https://static.wixstatic.com/media/4da8a8_36167eefd56046ffa65b8b8dbb7af52a~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/4da8a8_36167eefd56046ffa65b8b8dbb7af52a~mv2.jpg', 
        specialties: ['Casabe con pescado moqueado', 'Pisillo de chigüiro', 'Payara'], 
        rating: 4.1 
      },
      { name: 'La Última Frontera', 
        type: 'Comida llanera', 
        priceRange: 'Desde $20.000 COP',
        description: 'Ambiente fronterizo con vista al Orinoco.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe00BC_QbuL1cqAXZKTd073fYfxMV6fgeMZQ&s', 
        specialties: ['Mamona de sabana virgen', 'Bagre frito', 'Guarapo'], 
        rating: 4.0 
      }
    ],
    gastronomy: {
      description: 'La cocina vichadense es frontera última donde el llano colombiano se encuentra con el Orinoco venezolano y la influencia amazónica del sur. Puerto Carreño, capital remota donde Colombia, Venezuela y la selva conversan, es ciudad de atardeceres rojos sobre el Orinoco y pescados legendarios. La sabana virgen del Parque El Tuparro sostiene ganadería extensiva que produce la mejor mamona de los llanos. El Orinoco y sus afluentes (Meta, Vichada, Tomo, Bita) son ríos de peces gigantes: payara colmilluda, bagre rayado, valentón, cachama. Las comunidades indígenas sikuani, curripaco, piapoco, puinave conservan conocimiento ancestral de plantas, pescado moqueado, casabe. Es cocina de extremos: el calor de la sabana y el frescor del río, la inmensidad del horizonte y la intimidad de la maloca, la tradición llanera de colonos y la sabiduría amazónica indígena.',
      typicalDishes: [
        { name: 'Payara Asada del Orinoco', 
          description: 'La payara (vampiro de río) es pez legendario del Orinoco de hasta 15 kilos, reconocible por sus dos colmillos enormes que sobresalen de la mandíbula. Su carne es blanca, firme, excelente. Se pesca deportivamente con señuelo en los raudales del Orinoco y río Tomo, donde las corrientes son fuertes. Se limpia, se adoba con sal gruesa, ajo machacado y limón, se asa entera sobre parrilla de varetas verdes colocada sobre brasas de leña de moriche. Se voltea cuidadosamente para no romperla. Se sirve con yuca del Vichada (variedad local grande), plátano verde asado, ensalada, ají llanero. Comerla es experiencia vichadense esencial, pescado que no existe en otras regiones.', 
          image: 'https://haimaneltroudi.com/wp-content/uploads/2025/03/Haiman-el-troudi-exoticas-delicias-del-Amazonas-una-herencia-ancestral-05.jpg', 
          price: '$30.000 - $50.000 COP' 
        },
        { name: 'Mamona Vichadense de Sabana Virgen', 
          description: 'La mamona alcanza expresión suprema en Vichada, donde ganado criollo (cebú, brahman, criollo llanero) pasta en sabanas vírgenes del Tuparro comiendo pastos nativos, bebiendo agua cristalina de caños, desarrollando carne de sabor único. Ternera de 8-10 meses se sacrifica al amanecer, se despresa ritualmente, cada parte se ensarta en varas de madera de moriche que se clavan alrededor de brasas de carbón vegetal. Se asa 6-8 horas bajo el sol implacable del Vichada mientras vaqueros sikuani y colonos comparten guarapo y cuentan historias. Se sirve con yuca, plátano, ají, guarapo fermentado. Es mamona de leyenda, la más pura, la más auténtica, la última frontera llanera.', 
          image: 'https://a.storyblok.com/f/160385/3feb9fe391/cronica-inicio_2.jpg/m/filters:quality(70)/', 
          price: '$40.000 - $65.000 COP' 
        },
        { name: 'Bagre Rayado del Meta', 
          description: 'El bagre rayado es pez gigante migratorio que sube desde el Orinoco hasta los ríos Meta, Vichada, Tomo durante la subienda. Puede pesar hasta 80 kilos. En Puerto Carreño se pesca con anzuelo fuerte en las bocas donde los ríos se encuentran. Se corta en rodajas gruesas con espina central, se adoba con sal, comino, ajo, se enharina y se fríe en paila grande de hierro con aceite hirviendo hasta dorar. La carne es blanca, jugosa, de sabor suave. Se sirve con arroz llanero amarillo, patacones, yuca, ensalada de tomate y cebolla. Es plato de celebración cuando se captura bagre grande, toda la comunidad comparte. Los indígenas sikuani lo moquean para preservar.', 
          image: 'https://www.elnuevosiglo.com.co/sites/default/files/2016-12/32ifoto.jpg', 
          price: '$35.000 - $55.000 COP' 
        },
        { name: 'Casabe con Pescado Moqueado Sikuani', 
          description: 'Las comunidades sikuani del Vichada elaboran casabe de yuca brava siguiendo técnicas ancestrales: rallan, exprimen en sebucán, tuestan en budare grande. El casabe se come con pescado moqueado (ahumado lentamente sobre parrilla de varetas durante 12 horas) que se desmenuza y se mezcla con ají de ají amazónico, cilantro de monte, cebolla silvestre. Es comida de viaje por río, de expediciones de pesca, de comunidades remotas. El casabe crujiente contrasta con el pescado ahumado salado, creando sabor complejo. Se come con las manos, quebran do el casabe y formando tacos. Es fusión visible entre tradición amazónica sikuani y vida ribereña del Orinoco.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2021/09/Pescado-Moqueado-Moquiado-o-muguiado.jpg', 
          price: '$20.000 - $35.000 COP' 
        },
        { name: 'Valentón en Caldo', 
          description: 'El valentón es pez aguerrido del Orinoco de carne roja (inusual en peces de río), firme, sabrosa. Se cocina en caldo con yuca, plátano verde, cebolla larga, tomate, ají, cilantro cimarrón. El caldo adquiere color rosado de la carne del valentón. Se sirve en plato hondo con todo el caldo, pescado, viandas, acompañado de arroz blanco y ají picante. Es plato de pescadores que salen al amanecer al Orinoco y regresan al mediodía con la pesca, que las mujeres cocinan inmediatamente. El valentón es apreciado tanto por llaneros como por indígenas, abundante en época de aguas altas cuando el Orinoco se desborda inundando las sabanas.', 
          image: 'https://i.ytimg.com/vi/mrdAnfX_tUw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAixNd2qVGcsivI23CBQm2x5s3tXw', 
          price: '$25.000 - $42.000 COP' 
        },
        { name: 'Palo a Pique Vichadense', 
          description: 'Arroz cocinado en paila de hierro sobre fogón de leña con carne desmechada de res o chigüiro, costilla salada, chorizo llanero, cebolla larga, tomate, ajo, color, revolviendo constantemente con palo de madera hasta que el arroz absorbe todo el sabor y el humo de la leña. La versión vichadense se distingue por usar leña de moriche o chaparro que aportan aroma característico del Vichada. Se sirve con plátano maduro frito, huevo frito, aguacate. Es plato de trabajo duro en hatos vichadenses, preparado en grandes cantidades para alimentar a vaqueros después de jornadas de arreo bajo el sol inclemente de la sabana oriental.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8cbEcJ3BSdARkpYtPjgVpl4955d4m4v5J3A&s', 
          price: '$22.000 - $40.000 COP' 
        },
        { name: 'Cachama del Tuparro', 
          description: 'Cachama pescada en los caños cristalinos del Parque El Tuparro tiene sabor especial por alimentarse en aguas puras de sabana virgen. Se fríe entera con sal, ajo y limón hasta quedar dorada, crujiente. La carne es blanca, suave, jugosa. Se sirve con arroz llanero, patacones gruesos, yuca, ensalada y ají. Los guardaparques y visitantes del Tuparro la comen en los campamentos ribereños mientras observan toninas (delfines rosados de río) jugueteando en los raudales. Es cachama de leyenda, pescada en uno de los lugares más remotos y prístinos de Colombia, donde la naturaleza permanece casi intacta.', 
          image: 'https://i.ytimg.com/vi/HUXVayIM3Do/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLADaHCpTNOLiwEBXfBckrQ_sJ066g', 
          price: '$28.000 - $48.000 COP' 
        },
        { name: 'Pisillo de Chigüiro Vichadense', 
          description: 'El chigüiro (capibara, el roedor más grande del mundo) abunda en las sabanas inundables del Vichada. Se caza legalmente en temporada, su carne se seca al sol cortada en tiras formando cecina, luego se desmecha finamente quedando como hilos. Se sofríe con cebolla larga, tomate, ají, color, quedando dorado, aromático. Se sirve con arroz, plátano maduro, yuca, o se usa en arepas rellenas. La carne del chigüiro es roja, magra, de sabor particular entre res y pescado (vive en el agua). Es tradición llanera vichadense, especialmente apreciada durante Semana Santa cuando se permite consumir por considerarse "pescado". Se vende seca en Puerto Carreño.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN-zLRURriMptgi0vqmzJ8dfuQiOWCRYvGGA&s', 
          price: '$30.000 - $50.000 COP' 
        }
      ],
      drinks: [
        { name: 'Guarapo de Caña Vichadense', 
          description: 'Guarapo de caña fermentado naturalmente en trapiches de Puerto Carreño. Espumoso, ligeramente alcohólico, refrescante. Bebida de los atardeceres en el Orinoco.', 
          image: 'https://www.recetaspanama.com/base/stock/Recipe/guarapo-de-cana/guarapo-de-cana_web.jpg', 
          price: '$3.500 - $7.000 COP' 
        },
        { name: 'Chicha de Maíz Llanera', 
          description: 'Chicha tradicional llanera fermentada con panela. Dulce-ácida, espumosa, bebida de fiestas y parrandos vichadenses con joropo.', 
          image: 'https://inkajungletour.com/wp-content/uploads/2018/05/vaso-tradicional-lleno-de-chicha-de-jora.jpg', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Jugo de Moriche', 
          description: 'Jugo de la fruta de la palma moriche de los morichales vichadenses. Color naranja, rico en vitamina A, sabor tropical único.', 
          image: 'https://elrinconcolombiano.com/wp-content/uploads/2020/11/Chicha-de-Moriche.jpg', 
          price: '$5.000 - $10.000 COP' 
        },
        { name: 'Masato de Yuca', 
          description: 'Masato amazónico adoptado por comunidades sikuani del Vichada. Fermentado, cremoso, nutritivo. Fusión cultural de la frontera.', 
          image: 'https://www.comida-peruana.com/base/stock/Recipe/masato/masato_web.jpg.webp', 
          price: '$4.500 - $8.500 COP' 
        },
        { name: 'Guarapo Fuerte', 
          description: 'Guarapo fermentado varios días hasta alcanzar mayor graduación alcohólica. Fuerte, ácido, espumoso. Para paladares experimentados.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnTDTWI1Q7orZCC32002077CvlWP8nL9yg8Q&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Aguapanela con Limón', 
          description: 'Agua fría o caliente con panela y limón del llano. Hidratante, energizante, consumida a toda hora en la sabana vichadense bajo sol inclemente.', 
          image: 'https://imag.bonviveur.com/aguapanela-con-limon.jpg', 
          price: '$2.500 - $5.000 COP' 
        }
      ],
      desserts: [
        { name: 'Arequipe de Leche Fresca', 
          description: 'Dulce de leche preparado con leche recién ordeñada de ganado de sabana virgen del Tuparro. Cremoso, intenso, con sabor a caramelo profundo.', 
          image: 'https://colombia.co/sites/default/files/marca-pais/media/images/Manjar-Blanco-dulce-tradicional-de-Colombia.webp', 
          price: '$8.000 - $15.000 COP' 
        },
        { name: 'Dulce de Lechosa', 
          description: 'Papaya verde cocinada en panela con canela y clavos. Transparente, melosa, dulce intenso. Tradición llanera vichadense.', 
          image: 'https://i.blogs.es/b7fb26/dulce-lechosa/840_560.jpg', 
          price: '$6.000 - $12.000 COP' 
        },
        { name: 'Frutas Silvestres de Sabana', 
          description: 'Selección de frutas de la sabana virgen: majo, moriche, seje, corozo. Frescas, naturales, recolectadas de palmas salvajes.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7jT1lcctqjtgyxgDzzTfVykzwS0DaNznXOw&s', 
          price: '$8.000 - $16.000 COP' 
        },
        { name: 'Miel de Abejas Nativas', 
          description: 'Miel silvestre de abejas sin aguijón de la sabana y selva de galería vichadense. Sabor medicinal, aromático. Recolectada por sikuanis.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEoy9Ptl3p7CXP_ajUgLrDgTDF6oom45y4dA&s', 
          price: '$15.000 - $30.000 COP' 
        },
        { name: 'Cocadas de Panela', 
          description: 'Dulce de coco rallado con panela fundida. Crujientes por fuera, melosas por dentro. Tradición llanera perfecta con café vichadense.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNY_rrXTovt9tN6jPZ0B8KzY5Ozfh8b0zklQ&s', 
          price: '$4.000 - $8.000 COP' 
        },
        { name: 'Quesillo con Melao', 
          description: 'Quesillo llanero tradicional bañado en melao de panela. Combinación perfecta dulce-cremoso, postre de celebraciones en Puerto Carreño.', 
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQthIAsd-BshG1CwR5C0oo7PGwqilB3HZdzA&s', 
          price: '$6.000 - $12.000 COP' 
        }
      ]
    },
    hotels: [
      { name: 'Hotel Orinoco Real', 
        category: 'Básico', 
        location: 'Puerto Carreño', 
        price: '$140.000 COP/noche', 
        promo: 'Vista al río', 
        description: 'Hotel sencillo en Puerto Carreño.', 
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/94214762.jpg?k=4acb20503cb238c31dc85e657088aaa794c3d799a1301c48d54aefea21619360&o=', 
        amenities: ['Ventilador', 'WiFi básico', 'Restaurante'], 
        rating: 3.8 
      },
      { name: 'Hotel Tuparro Safari', 
        category: '3 estrellas', 
        location: 'Puerto Carreño', 
        price: '$200.000 COP/noche', 
        promo: 'Tour Parque Tuparro', 
        description: 'El mejor hotel en Puerto Carreño con tours al Parque Tuparro y el Orinoco.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/03/86/12/90/getlstd-property-photo.jpg?w=600&h=400&s=1', 
        amenities: ['AC', 'WiFi', 'Restaurante', 'Tours Tuparro', 'Bar'], 
        rating: 4.1 
      },
      { name: 'Lodge Raudal Mavicure Vichada', 
        category: 'Eco-lodge', 
        location: 'Parque Tuparro', 
        price: '$420.000 COP/noche', 
        promo: 'Safari Orinoco completo', 
        description: 'Lodge dentro del Parque Tuparro con safaris en sabana y ríos vírgenes del Orinoco.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStumfP74zoKgnI2vR0M0xixxz99gFM8VZDdA&s', 
        amenities: ['Safari sabana', 'Navegación fluvial', 'Alimentación', 'Guías', 'Naturaleza virgen'], 
        rating: 4.7 
      },
      { name: 'Posada La Primavera Vichada', 
        category: 'Lodge', 
        location: 'La Primavera', 
        price: '$190.000 COP/noche', 
        promo: 'Pesca deportiva incluida', 
        description: 'Posada en La Primavera, capital histórica de Vichada con pesca deportiva en el río Meta.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/e2/d1/b4/esperamos-que-su-proxima.jpg?w=1100&h=1100&s=1', 
        amenities: ['Pesca deportiva', 'WiFi', 'Restaurante', 'Tours fauna', 'Embarcadero'], 
        rating: 4.3 
      },
      { name: 'Hotel Frontera Orinoco', 
        category: '3 estrellas', 
        location: 'Puerto Carreño', 
        price: '$160.000 COP/noche', 
        promo: 'Atardecer Orinoco gratis', 
        description: 'Hotel frente al río Orinoco con atardeceres legendarios y frontera con Venezuela.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2YGGy34UuaES1LA4BQG_veOEKkxt2hICGdw&s', 
        amenities: ['Vista Orinoco', 'WiFi', 'Restaurante', 'AC', 'Tours'], 
        rating: 4.0 
      },
      { name: 'Hostal Sikuani Vichada', 
        category: 'Hostal', 
        location: 'Puerto Carreño', 
        price: '$100.000 COP/noche', 
        promo: 'Tour comunidad Sikuani', 
        description: 'Hostal con conexión a comunidades indígenas Sikuani guardianes de los llanos del Orinoco.', 
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/fa/22/84/hotel-carreno-plaza.jpg?w=400&h=-1&s=1', 
        amenities: ['WiFi', 'Ventilador', 'Restaurante', 'Tours indígenas', 'Hamacas'], 
        rating: 4.1 
      },
    ],
    touristSites: [
      { name: 'Parque Natural El Tuparro', 
        description: 'Sabana virgen con ríos cristalinos, raudales y biodiversidad extraordinaria.', 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlDU8vEdTn6uVPuPquGJPFaxlytyDAC_CkYA&s', 
        hours: 'Tours organizados', 
        price: 'Tour $300.000 - $600.000 COP', 
        duration: '2-4 días' 
      },
      { name: 'Río Orinoco', 
        description: 'Río fronterizo inmenso con atardeceres legendarios y pesca deportiva.', 
        image: 'https://www.venciclopedia.org/images/b/bf/Rio_Orinoco.jpg', 
        hours: 'Navegación diurna', 
        price: 'Tours $80.000 - $200.000 COP', 
        duration: 'Variable' 
      }
    ]
  },
};

export function getDepartmentData(name: string) {
  return detailedDepartments[name as keyof typeof detailedDepartments] || null;
}