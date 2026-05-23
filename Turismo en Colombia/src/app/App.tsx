import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { DepartmentModal } from './components/DepartmentModal';
import { detailedDepartments, type DepartmentDetail } from './data/departmentsData';
import { MapPin, Coffee, Palmtree, Building2, Compass, Camera, Mountain, Waves, Users, Map, Shield, TreePine, Sun, Snowflake, Fish, Search, Calendar, Facebook, Instagram, Twitter, Youtube, Mail, ArrowRight, Menu, X, ChevronUp, Eye } from 'lucide-react';
import { useState, useEffect, type FormEvent } from 'react';
import logoImage from '../imports/Gemini_Generated_Image_tmk3mqtmk3mqtmk3.png';

export default function App() {
  const [language, setLanguage] = useState('es');
  const [email, setEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentDetail | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<any>(null);
  const [selectedExperience, setSelectedExperience] = useState<any>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: Map, number: '1.142.000', label: 'Km² de territorio' },
    { icon: Users, number: '52', label: 'Millones de habitantes' },
    { icon: TreePine, number: '6', label: 'Regiones naturales' },
    { icon: Shield, number: '59', label: 'Áreas protegidas' }
  ];

  const baseDepartments = [
    { name: 'Bogotá D.C.', region: 'Distrito Capital', description: 'Capital vibrante con museos de clase mundial, gastronomía diversa e historia colonial.', price: 'Desde $450.000 COP', image: 'https://images.unsplash.com/photo-1759374427982-90b9c47534fc?w=1080', gallery: ['https://images.unsplash.com/photo-1759374427982-90b9c47534fc?w=1080', 'https://images.unsplash.com/photo-1759532177913-4abd32c39600?w=1080', 'https://images.unsplash.com/photo-1568489711036-9c94a7d5aea6?w=1080'], highlights: ['Museo del Oro', 'Monserrate', 'Candelaria', 'Zona T'] },
    { name: 'Amazonas', region: 'Amazonas', description: 'Selva virgen, biodiversidad única y culturas indígenas ancestrales.', price: 'Desde $850.000 COP', image: 'https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080', gallery: ['https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080', 'https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080'], highlights: ['Leticia', 'Río Amazonas', 'Comunidades indígenas'] },
    { name: 'Antioquia', region: 'Antioquia', description: 'Tierra paisa con Medellín, cultura cafetera y paisajes montañosos.', price: 'Desde $380.000 COP', image: 'https://images.unsplash.com/photo-1709152213008-71edae302aad?w=1080', gallery: ['https://images.unsplash.com/photo-1709152213008-71edae302aad?w=1080', 'https://images.unsplash.com/photo-1680209082064-fcbe45846ea9?w=1080'], highlights: ['Medellín', 'Guatapé', 'Santa Fe de Antioquia'] },
    { name: 'Arauca', region: 'Arauca', description: 'Llanuras orientales con cultura llanera y biodiversidad.', price: 'Desde $520.000 COP', image: 'https://images.unsplash.com/photo-1559078602-7f463522f2f5?w=1080', gallery: ['https://images.unsplash.com/photo-1559078602-7f463522f2f5?w=1080'], highlights: ['Sabanas', 'Ríos', 'Cultura llanera'] },
    { name: 'Atlántico', region: 'Atlántico', description: 'Costa caribeña con Barranquilla y el carnaval.', price: 'Desde $320.000 COP', image: 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=1080', gallery: ['https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=1080'], highlights: ['Barranquilla', 'Carnaval', 'Playas'] },
    { name: 'Bolívar', region: 'Bolívar', description: 'Cartagena colonial, playas del Caribe y patrimonio histórico.', price: 'Desde $550.000 COP', image: 'https://images.unsplash.com/photo-1777227953225-26fec3f73d34?w=1080', gallery: ['https://images.unsplash.com/photo-1777227953225-26fec3f73d34?w=1080', 'https://images.unsplash.com/photo-1535528775514-4b2e1ce44dda?w=1080'], highlights: ['Cartagena', 'Islas del Rosario', 'Mompox'] },
    { name: 'Boyacá', region: 'Boyacá', description: 'Pueblos coloniales, laguna de Tota y rica historia.', price: 'Desde $290.000 COP', image: 'https://images.unsplash.com/photo-1568489711036-9c94a7d5aea6?w=1080', gallery: ['https://images.unsplash.com/photo-1568489711036-9c94a7d5aea6?w=1080'], highlights: ['Villa de Leyva', 'Laguna de Tota', 'Tunja'] },
    { name: 'Caldas', region: 'Caldas', description: 'Parte del Eje Cafetero con paisajes verdes.', price: 'Desde $350.000 COP', image: 'https://images.unsplash.com/photo-1457414254764-c87b209f5249?w=1080', gallery: ['https://images.unsplash.com/photo-1457414254764-c87b209f5249?w=1080'], highlights: ['Manizales', 'Nevado del Ruiz', 'Café'] },
    { name: 'Caquetá', region: 'Caquetá', description: 'Puerta de la Amazonía con selva y cascadas.', price: 'Desde $620.000 COP', image: 'https://images.unsplash.com/photo-1604251886769-f4daa2b486ae?w=1080', gallery: ['https://images.unsplash.com/photo-1604251886769-f4daa2b486ae?w=1080'], highlights: ['Florencia', 'Cascadas', 'Amazonía'] },
    { name: 'Casanare', region: 'Casanare', description: 'Llanos orientales con cultura llanera.', price: 'Desde $480.000 COP', image: 'https://images.unsplash.com/photo-1618080206739-14e8ac105472?w=1080', gallery: ['https://images.unsplash.com/photo-1618080206739-14e8ac105472?w=1080'], highlights: ['Yopal', 'Llanura', 'Ganadería'] },
    { name: 'Cauca', region: 'Cauca', description: 'Cultura ancestral y arqueología de San Agustín.', price: 'Desde $420.000 COP', image: 'https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080', gallery: ['https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080'], highlights: ['Popayán', 'San Agustín', 'Tierradentro'] },
    { name: 'Cesar', region: 'Cesar', description: 'Vallenato, Sierra Nevada y Valledupar.', price: 'Desde $380.000 COP', image: 'https://images.unsplash.com/photo-1606602842475-a5852a58b399?w=1080', gallery: ['https://images.unsplash.com/photo-1606602842475-a5852a58b399?w=1080'], highlights: ['Valledupar', 'Vallenato', 'Sierra Nevada'] },
    { name: 'Chocó', region: 'Chocó', description: 'Biodiversidad del Pacífico y ballenas.', price: 'Desde $720.000 COP', image: 'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080', gallery: ['https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080'], highlights: ['Nuquí', 'Bahía Solano', 'Ballenas'] },
    { name: 'Córdoba', region: 'Córdoba', description: 'Costa Caribe con playas y parques naturales.', price: 'Desde $340.000 COP', image: 'https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080', gallery: ['https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080'], highlights: ['Montería', 'Playas', 'Parques'] },
    { name: 'Cundinamarca', region: 'Cundinamarca', description: 'Alrededores de Bogotá con lagunas y pueblos.', price: 'Desde $250.000 COP', image: 'https://images.unsplash.com/photo-1562553246-76df068c8c0c?w=1080', gallery: ['https://images.unsplash.com/photo-1562553246-76df068c8c0c?w=1080'], highlights: ['Zipaquirá', 'Guatavita', 'Catedral de Sal'] },
    { name: 'Guainía', region: 'Guainía', description: 'Amazonía con Cerros de Mavecure.', price: 'Desde $950.000 COP', image: 'https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080', gallery: ['https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080'], highlights: ['Inírida', 'Mavecure', 'Selva'] },
    { name: 'Guaviare', region: 'Guaviare', description: 'Arte rupestre y portón de la Amazonía.', price: 'Desde $680.000 COP', image: 'https://images.unsplash.com/photo-1546487858-272c3f1e10e2?w=1080', gallery: ['https://images.unsplash.com/photo-1546487858-272c3f1e10e2?w=1080'], highlights: ['San José', 'Jirijirimo', 'Arte rupestre'] },
    { name: 'Huila', region: 'Huila', description: 'Desierto de la Tatacoa y San Agustín.', price: 'Desde $390.000 COP', image: 'https://images.unsplash.com/photo-1644849823235-7d3d55172383?w=1080', gallery: ['https://images.unsplash.com/photo-1644849823235-7d3d55172383?w=1080'], highlights: ['Neiva', 'Tatacoa', 'San Agustín'] },
    { name: 'La Guajira', region: 'La Guajira', description: 'Desierto y cultura wayúu.', price: 'Desde $580.000 COP', image: 'https://images.unsplash.com/photo-1612446946706-498e6f70de77?w=1080', gallery: ['https://images.unsplash.com/photo-1612446946706-498e6f70de77?w=1080'], highlights: ['Cabo de la Vela', 'Punta Gallinas', 'Wayúu'] },
    { name: 'Magdalena', region: 'Magdalena', description: 'Parque Tayrona y Sierra Nevada.', price: 'Desde $490.000 COP', image: 'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080', gallery: ['https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080', 'https://images.unsplash.com/photo-1626837540805-c97369d83298?w=1080'], highlights: ['Santa Marta', 'Tayrona', 'Ciudad Perdida'] },
    { name: 'Meta', region: 'Meta', description: 'Caño Cristales y llanos orientales.', price: 'Desde $650.000 COP', image: 'https://images.unsplash.com/photo-1722902296925-33f1d0aa4fa9?w=1080', gallery: ['https://images.unsplash.com/photo-1722902296925-33f1d0aa4fa9?w=1080'], highlights: ['Villavicencio', 'Caño Cristales', 'Llanos'] },
    { name: 'Nariño', region: 'Nariño', description: 'Santuario de Las Lajas y volcanes.', price: 'Desde $440.000 COP', image: 'https://images.unsplash.com/photo-1568489711036-9c94a7d5aea6?w=1080', gallery: ['https://images.unsplash.com/photo-1568489711036-9c94a7d5aea6?w=1080'], highlights: ['Pasto', 'Las Lajas', 'Galeras'] },
    { name: 'Norte de Santander', region: 'Norte de Santander', description: 'Frontera con Venezuela y tradición.', price: 'Desde $360.000 COP', image: 'https://images.unsplash.com/photo-1604251886769-f4daa2b486ae?w=1080', gallery: ['https://images.unsplash.com/photo-1604251886769-f4daa2b486ae?w=1080'], highlights: ['Cúcuta', 'Pamplona', 'Historia'] },
    { name: 'Putumayo', region: 'Putumayo', description: 'Selva amazónica y culturas indígenas.', price: 'Desde $750.000 COP', image: 'https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080', gallery: ['https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080'], highlights: ['Mocoa', 'Amazonía', 'Indígenas'] },
    { name: 'Quindío', region: 'Quindío', description: 'Corazón del Eje Cafetero y Valle de Cocora.', price: 'Desde $320.000 COP', image: 'https://images.unsplash.com/photo-1457414254764-c87b209f5249?w=1080', gallery: ['https://images.unsplash.com/photo-1457414254764-c87b209f5249?w=1080', 'https://images.unsplash.com/photo-1627309031939-f6bc5ac0f88e?w=1080'], highlights: ['Armenia', 'Salento', 'Valle de Cocora'] },
    { name: 'Risaralda', region: 'Risaralda', description: 'Eje Cafetero con Pereira y termales.', price: 'Desde $310.000 COP', image: 'https://images.unsplash.com/photo-1627309031939-f6bc5ac0f88e?w=1080', gallery: ['https://images.unsplash.com/photo-1627309031939-f6bc5ac0f88e?w=1080'], highlights: ['Pereira', 'Santa Rosa', 'Termales'] },
    { name: 'San Andrés y Providencia', region: 'San Andrés y Providencia', description: 'Islas con mar de siete colores.', price: 'Desde $890.000 COP', image: 'https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080', gallery: ['https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080', 'https://images.unsplash.com/photo-1613806143235-18dd8977615c?w=1080'], highlights: ['San Andrés', 'Providencia', 'Johnny Cay'] },
    { name: 'Santander', region: 'Santander', description: 'Aventura extrema en San Gil.', price: 'Desde $370.000 COP', image: 'https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080', gallery: ['https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080'], highlights: ['Bucaramanga', 'San Gil', 'Barichara'] },
    { name: 'Sucre', region: 'Sucre', description: 'Costa Caribe con Tolú y Coveñas.', price: 'Desde $330.000 COP', image: 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=1080', gallery: ['https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=1080'], highlights: ['Sincelejo', 'Tolú', 'Coveñas'] },
    { name: 'Tolima', region: 'Tolima', description: 'Nevado del Tolima y termales naturales.', price: 'Desde $400.000 COP', image: 'https://images.unsplash.com/photo-1768168958579-a2a50949fb8c?w=1080', gallery: ['https://images.unsplash.com/photo-1768168958579-a2a50949fb8c?w=1080', 'https://images.unsplash.com/photo-1724987274624-f3d4008832a0?w=1080'], highlights: ['Ibagué', 'Nevado del Tolima', 'Termales'] },
    { name: 'Valle del Cauca', region: 'Valle del Cauca', description: 'Cali capital de la salsa.', price: 'Desde $350.000 COP', image: 'https://images.unsplash.com/photo-1728588519059-a62e06050425?w=1080', gallery: ['https://images.unsplash.com/photo-1728588519059-a62e06050425?w=1080'], highlights: ['Cali', 'Salsa', 'Farallones'] },
    { name: 'Vaupés', region: 'Vaupés', description: 'Amazonía profunda con culturas ancestrales.', price: 'Desde $980.000 COP', image: 'https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080', gallery: ['https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080'], highlights: ['Mitú', 'Amazonía', 'Indígenas'] },
    { name: 'Vichada', region: 'Vichada', description: 'Llanos orientales con sabanas extensas.', price: 'Desde $620.000 COP', image: 'https://images.unsplash.com/photo-1559078602-7f463522f2f5?w=1080', gallery: ['https://images.unsplash.com/photo-1559078602-7f463522f2f5?w=1080'], highlights: ['Puerto Carreño', 'Sabanas', 'Ríos'] }
  ];

  // Merge base departments with detailed data
  const allDepartments: DepartmentDetail[] = baseDepartments.map(dept => {
    const detailedData = detailedDepartments[dept.name as keyof typeof detailedDepartments];
    if (!detailedData) {
      throw new Error(`No detailed data found for department ${dept.name}`);
    }
    return detailedData;
  });

  const filteredDestinations = allDepartments.filter(dest =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayedDestinations = showAllDestinations ? filteredDestinations : filteredDestinations.slice(0, 6);

  const sixWorlds = [
    {
      icon: Waves,
      title: 'Caribe',
      description: 'Playas de arena blanca y aguas cristalinas del mar Caribe.',
      detailedDescription: 'La región Caribe colombiana ofrece 1.600 km de costas con playas paradisíacas, ciudades coloniales como Cartagena, y una rica cultura que mezcla influencias africanas, indígenas y españolas.',
      image: 'https://images.unsplash.com/photo-1777227953225-26fec3f73d34?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080',
        'https://images.unsplash.com/photo-1777227953225-26fec3f73d34?w=1080',
        'https://images.unsplash.com/photo-1777303457466-1dd9cc071163?w=1080'
      ],
      highlights: ['Cartagena', 'Santa Marta', 'Parque Tayrona', 'Barranquilla']
    },
    {
      icon: Fish,
      title: 'Pacífico',
      description: 'Selva, ballenas y biodiversidad única del Pacífico.',
      detailedDescription: 'El Pacífico colombiano es una de las zonas más biodiversas del planeta, con selvas tropicales, avistamiento de ballenas jorobadas y playas vírgenes rodeadas de naturaleza exuberante.',
      image: 'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1647644595953-b8b5a5a85c30?w=1080',
        'https://images.unsplash.com/photo-1626837540805-c97369d83298?w=1080'
      ],
      highlights: ['Nuquí', 'Bahía Solano', 'Avistamiento de ballenas', 'Playas vírgenes']
    },
    {
      icon: Mountain,
      title: 'Andino',
      description: 'Montañas verdes, pueblos coloniales y café de altura.',
      detailedDescription: 'La región Andina concentra la mayoría de la población colombiana, con ciudades como Bogotá y Medellín, el Eje Cafetero, páramos, nevados y pueblos coloniales llenos de historia.',
      image: 'https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1650201777831-8c5c23a2b41e?w=1080',
        'https://images.unsplash.com/photo-1773394702623-0d0024246042?w=1080',
        'https://images.unsplash.com/photo-1457414254764-c87b209f5249?w=1080'
      ],
      highlights: ['Bogotá', 'Medellín', 'Eje Cafetero', 'Villa de Leyva']
    },
    {
      icon: TreePine,
      title: 'Amazonía',
      description: 'Pulmón del mundo con culturas ancestrales y selva virgen.',
      detailedDescription: 'La Amazonía colombiana representa el 42% del territorio nacional, albergando una biodiversidad incomparable, comunidades indígenas ancestrales y el río más caudaloso del mundo.',
      image: 'https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1649346877374-64bad508ca25?w=1080',
        'https://images.unsplash.com/photo-1649346697797-a67bd13a161f?w=1080'
      ],
      highlights: ['Leticia', 'Río Amazonas', 'Comunidades indígenas', 'Selva tropical']
    },
    {
      icon: Sun,
      title: 'Orinoquía',
      description: 'Llanuras infinitas, atardeceres espectaculares y cultura llanera.',
      detailedDescription: 'Los Llanos Orientales ofrecen paisajes de sabanas interminables, ríos caudalosos, ganadería tradicional y una rica cultura llanera expresada en música, danza y tradiciones.',
      image: 'https://images.unsplash.com/photo-1668468834614-b9fd661a0433?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1668468834614-b9fd661a0433?w=1080',
        'https://images.unsplash.com/photo-1559078602-7f463522f2f5?w=1080'
      ],
      highlights: ['Villavicencio', 'Caño Cristales', 'Cultura llanera', 'Safaris']
    },
    {
      icon: Snowflake,
      title: 'Insular',
      description: 'Islas paradisíacas en dos océanos con mar de siete colores.',
      detailedDescription: 'Las islas de San Andrés, Providencia y Santa Catalina en el Caribe, junto con Malpelo y Gorgona en el Pacífico, ofrecen ecosistemas marinos únicos, playas de ensueño y cultura raizal.',
      image: 'https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1754380578548-98f82e56ecf6?w=1080',
        'https://images.unsplash.com/photo-1613806143235-18dd8977615c?w=1080'
      ],
      highlights: ['San Andrés', 'Providencia', 'Johnny Cay', 'Mar de siete colores']
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`¡Gracias por suscribirte con ${email}! Recibirás nuestras mejores ofertas.`);
    setEmail('');
  };

  return (
    <div className="size-full overflow-y-auto bg-white">
      {showReserveModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowReserveModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowReserveModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
              <X className="size-6" />
            </button>
            <h2 className="text-3xl mb-6">Reserva tu Viaje</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('¡Solicitud enviada! Te contactaremos pronto.'); setShowReserveModal(false); }}>
              <div>
                <label className="block text-sm mb-2">Nombre completo</label>
                <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500" />
              </div>
              <div>
                <label className="block text-sm mb-2">Correo electrónico</label>
                <input required type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500" />
              </div>
              <div>
                <label className="block text-sm mb-2">Destino</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500">
                  <option>Selecciona un destino</option>
                  {allDepartments.map((dest, i) => (
                    <option key={i} value={dest.name}>{dest.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Fecha de viaje</label>
                <input required type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500" />
              </div>
              <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-full transition-colors">
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedDepartment && (
        <DepartmentModal
          department={selectedDepartment}
          onClose={() => setSelectedDepartment(null)}
          onReserve={() => {
            setSelectedDepartment(null);
            setShowReserveModal(true);
          }}
          onNext={() => {
            const currentIndex = allDepartments.findIndex(d => d.name === selectedDepartment.name);
            if (currentIndex < allDepartments.length - 1) {
              setSelectedDepartment(allDepartments[currentIndex + 1]);
            }
          }}
          onPrevious={() => {
            const currentIndex = allDepartments.findIndex(d => d.name === selectedDepartment.name);
            if (currentIndex > 0) {
              setSelectedDepartment(allDepartments[currentIndex - 1]);
            }
          }}
          hasNext={allDepartments.findIndex(d => d.name === selectedDepartment.name) < allDepartments.length - 1}
          hasPrevious={allDepartments.findIndex(d => d.name === selectedDepartment.name) > 0}
        />
      )}

      {selectedRegion && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setSelectedRegion(null)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedRegion(null)} className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100">
              <X className="size-6" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
              {selectedRegion.gallery?.map((img: string, idx: number) => (
                <ImageWithFallback key={idx} src={img} alt={selectedRegion.title} className="w-full h-64 object-cover rounded-xl" />
              ))}
            </div>
            <div className="p-8">
              <h2 className="text-4xl mb-4">Región {selectedRegion.title}</h2>
              <p className="text-gray-700 text-lg mb-6">{selectedRegion.detailedDescription}</p>
              {selectedRegion.highlights && (
                <div>
                  <h3 className="text-2xl mb-4">Lugares destacados</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedRegion.highlights.map((highlight: string, idx: number) => (
                      <div key={idx} className="bg-blue-50 p-4 rounded-lg flex items-center gap-2">
                        <MapPin className="size-5 text-blue-600" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedExperience && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setSelectedExperience(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full my-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedExperience(null)} className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100">
              <X className="size-6" />
            </button>
            <ImageWithFallback src={selectedExperience.image} alt={selectedExperience.title} className="w-full h-96 object-cover rounded-t-2xl" />
            <div className="p-8">
              <h2 className="text-4xl mb-4">{selectedExperience.title}</h2>
              <p className="text-gray-700 text-lg mb-6">{selectedExperience.detailedDescription}</p>
              <h3 className="text-2xl mb-4">Actividades</h3>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {selectedExperience.activities?.map((activity: string, idx: number) => (
                  <div key={idx} className="bg-yellow-50 p-4 rounded-lg">• {activity}</div>
                ))}
              </div>
              <button onClick={() => setShowReserveModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-full transition-colors w-full">
                Reservar Experiencia
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => {
            if (selectedDepartment || selectedRegion || selectedExperience) {
              setSelectedDepartment(null);
              setSelectedRegion(null);
              setSelectedExperience(null);
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}>
            <img src={logoImage} alt="Colombia Travel Logo" className="h-12" />
            <span className="text-2xl font-semibold text-gray-800">Colombia Travel</span>
          </div>
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => scrollToSection('destinos')}
                placeholder="Buscar destinos..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-yellow-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-yellow-500 cursor-pointer">
              <option value="es">🇪🇸 Español</option>
              <option value="en">🇺🇸 English</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="pt">🇧🇷 Português</option>
            </select>
          </div>
        </div>
      </nav>

      <div className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <ImageWithFallback src="https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=1080" alt="Cartagena Colombia" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-5xl">
          <div className="text-xl md:text-2xl mb-4 text-yellow-400">El País de la Diversidad</div>
          <h1 className="text-5xl md:text-7xl mb-6">Descubre la Magia de Colombia</h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Desde las playas del Caribe hasta la selva amazónica, vive experiencias únicas en un país lleno de cultura, naturaleza y hospitalidad.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => scrollToSection('destinos')} className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2">
              <Compass className="size-5" />
              Explorar Destinos
            </button>
          </div>
        </div>
      </div>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-yellow-100 text-yellow-600 size-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="size-8" />
                  </div>
                  <div className="text-3xl md:text-4xl mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="destinos" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Lugares que te Enamorarán</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desde ciudades coloniales hasta selvas tropicales, Colombia ofrece experiencias para todos los gustos y aventuras.
          </p>
          {searchQuery && (
            <p className="text-lg text-yellow-600 mt-4">
              Mostrando {filteredDestinations.length} resultado{filteredDestinations.length !== 1 ? 's' : ''} para "{searchQuery}"
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedDestinations.map((dest, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer" onClick={() => setSelectedDepartment(dest)}>
              <ImageWithFallback src={dest.image} alt={dest.name} className="size-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl mb-1">{dest.name}</h3>
                <p className="text-sm text-yellow-400 mb-2">{dest.region}</p>
                <p className="text-sm text-gray-200 mb-2">{dest.description}</p>
                <p className="text-lg font-semibold text-yellow-300 mb-3">{dest.price}</p>
                <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-full text-sm inline-flex items-center gap-2 transition-colors" onClick={(e) => { e.stopPropagation(); setSelectedDepartment(dest); }}>
                  <Eye className="size-4" />
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>

        {!showAllDestinations && filteredDestinations.length > 6 && (
          <div className="text-center">
            <button onClick={() => setShowAllDestinations(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2">
              Ver Todos los Destinos ({filteredDestinations.length})
              <ArrowRight className="size-5" />
            </button>
          </div>
        )}

        {showAllDestinations && (
          <div className="text-center">
            <button onClick={() => { setShowAllDestinations(false); scrollToSection('destinos'); }} className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2">
              Ver Menos
            </button>
          </div>
        )}
      </section>

      <section id="regiones" className="py-20 px-4 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Seis Mundos en un Solo País</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Colombia es el único país de Sudamérica con costas en dos océanos y seis regiones naturales completamente diferentes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sixWorlds.map((world, index) => {
              const Icon = world.icon;
              return (
                <div key={index} className="bg-slate-700 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer group" onClick={() => setSelectedRegion(world)}>
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback src={world.image} alt={world.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="bg-white/20 backdrop-blur-sm size-12 rounded-full flex items-center justify-center">
                        <Icon className="size-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl mb-2">{world.title}</h3>
                    <p className="text-slate-300 mb-4">{world.description}</p>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-full transition-colors inline-flex items-center gap-2" onClick={(e) => { e.stopPropagation(); setSelectedRegion(world); }}>
                      <Eye className="size-4" />
                      Explorar Región
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      <section id="newsletter" className="py-20 px-4 bg-gradient-to-br from-sky-100 to-blue-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-800">Comienza tu Aventura Colombiana</h2>
          <p className="text-xl mb-8 text-gray-700">
            Suscríbete a nuestro boletín y recibe ofertas exclusivas, guías de viaje y las mejores recomendaciones para tu próxima visita.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu correo electrónico" required className="flex-1 px-6 py-4 rounded-full text-gray-900 border-2 border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
            <button type="submit" className="bg-sky-600 text-white px-8 py-4 rounded-full hover:bg-sky-700 transition-colors inline-flex items-center justify-center gap-2">
              <Mail className="size-5" />
              Suscribirse
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImage} alt="A Hui Hou Travel Logo" className="h-16" />
                <span className="text-2xl font-semibold">Colombia Travel</span>
              </div>
              <p className="text-gray-400 mb-6">
                Descubre la magia de Colombia, un país lleno de diversidad, cultura, naturaleza y experiencias únicas que te esperan.
              </p>
              <div className="flex gap-4">
                <button onClick={() => alert('Síguenos en Facebook: @ColombiaTravel')} className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                  <Facebook className="size-5" />
                </button>
                <button onClick={() => alert('Síguenos en Instagram: @ColombiaTravel')} className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                  <Instagram className="size-5" />
                </button>
                <button onClick={() => alert('Síguenos en Twitter: @ColombiaTravel')} className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                  <Twitter className="size-5" />
                </button>
                <button onClick={() => alert('Suscríbete a nuestro canal de YouTube: ColombiaTravel')} className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                  <Youtube className="size-5" />
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xl mb-4">Destinos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => { setSearchQuery('Cartagena'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Cartagena</button></li>
                <li><button onClick={() => { setSearchQuery('Medellín'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Medellín</button></li>
                <li><button onClick={() => { setSearchQuery('Eje Cafetero'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Eje Cafetero</button></li>
                <li><button onClick={() => { setSearchQuery('Parque Tayrona'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Parque Tayrona</button></li>
                <li><button onClick={() => { setSearchQuery('Amazonas'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Amazonas</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl mb-4">Destinos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => { setSearchQuery('Tolima'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Tolima</button></li>
                <li><button onClick={() => { setSearchQuery('Bogotá'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Bogotá</button></li>
                <li><button onClick={() => { setSearchQuery('Boyacá'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Boyacá</button></li>
                <li><button onClick={() => { setSearchQuery('Atlántico'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Atlántico</button></li>
                <li><button onClick={() => { setSearchQuery('César'); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">César</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl mb-4">Explorar</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('regiones')} className="hover:text-white transition-colors text-left">Regiones</button></li>
                <li><button onClick={() => scrollToSection('experiencias')} className="hover:text-white transition-colors text-left">Cultura</button></li>
                <li><button onClick={() => setShowReserveModal(true)} className="hover:text-white transition-colors text-left">Planifica tu Viaje</button></li>
                <li><button onClick={() => { setShowAllDestinations(true); scrollToSection('destinos'); }} className="hover:text-white transition-colors text-left">Todos los Tours</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2026 Colombia Travel. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <button onClick={() => setShowReserveModal(true)} className="fixed bottom-8 left-8 bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-4 rounded-full shadow-lg transition-all z-30 inline-flex items-center gap-2 font-semibold">
        <Calendar className="size-5" />
        Reservar Tour
      </button>

      {showBackToTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 bg-yellow-500 hover:bg-yellow-600 text-black p-4 rounded-full shadow-lg transition-all z-30">
          <ChevronUp className="size-6" />
        </button>
      )}
    </div>
  );
}
