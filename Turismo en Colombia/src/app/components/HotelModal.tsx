import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, MapPin, Star, Calendar, Wifi, Utensils, Car, Waves } from 'lucide-react';

interface HotelModalProps {
  hotel: any;
  departmentName: string;
  onClose: () => void;
  onReserve: () => void;
}

export function HotelModal({ hotel, departmentName, onClose, onReserve }: HotelModalProps) {
  return (
    <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100">
          <X className="size-6" />
        </button>

        {/* Hero Image */}
        <div className="relative h-96 rounded-t-2xl overflow-hidden">
          <ImageWithFallback src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-500 px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="size-4 text-black fill-black" />
                <span className="font-semibold text-black">{hotel.rating}</span>
              </div>
              <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                {hotel.category}
              </span>
            </div>
            <h2 className="text-4xl mb-2">{hotel.name}</h2>
            <p className="flex items-center gap-2 text-lg">
              <MapPin className="size-5" />
              {hotel.location}, {departmentName}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-2xl mb-3">Sobre este hotel</h3>
            <p className="text-gray-700 text-lg leading-relaxed">{hotel.description}</p>
          </div>

          {/* Promo Banner */}
          {hotel.promo && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-5 mb-6">
              <p className="text-green-800 font-semibold text-lg flex items-center gap-2">
                🎉 {hotel.promo}
              </p>
            </div>
          )}

          {/* Amenities */}
          {hotel.amenities && hotel.amenities.length > 0 && (
            <div className="mb-6">
              <h3 className="text-2xl mb-4">Servicios e instalaciones</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hotel.amenities.map((amenity: string, idx: number) => {
                  // Asignar iconos según el servicio
                  let icon = null;
                  if (amenity.toLowerCase().includes('wifi') || amenity.toLowerCase().includes('internet')) {
                    icon = <Wifi className="size-5 text-yellow-600" />;
                  } else if (amenity.toLowerCase().includes('restaurante') || amenity.toLowerCase().includes('desayuno') || amenity.toLowerCase().includes('comida')) {
                    icon = <Utensils className="size-5 text-yellow-600" />;
                  } else if (amenity.toLowerCase().includes('parking') || amenity.toLowerCase().includes('estacionamiento')) {
                    icon = <Car className="size-5 text-yellow-600" />;
                  } else if (amenity.toLowerCase().includes('piscina') || amenity.toLowerCase().includes('spa')) {
                    icon = <Waves className="size-5 text-yellow-600" />;
                  }

                  return (
                    <div key={idx} className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg flex items-center gap-3 transition-colors">
                      {icon}
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pricing */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-gray-600 mb-1">Precio por noche desde</p>
                <p className="text-4xl font-semibold text-yellow-600">{hotel.price}</p>
                <p className="text-gray-500 text-sm mt-1">Impuestos incluidos</p>
              </div>
              <button
                onClick={onReserve}
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full transition-colors text-lg font-semibold inline-flex items-center gap-2"
              >
                <Calendar className="size-5" />
                Reservar ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
