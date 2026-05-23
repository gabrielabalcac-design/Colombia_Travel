import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, MapPin, Clock, DollarSign, Calendar, Info, Camera, Star } from 'lucide-react';

interface TouristSiteModalProps {
  site: any;
  departmentName: string;
  onClose: () => void;
  onReserve: () => void;
}

export function TouristSiteModal({ site, departmentName, onClose, onReserve }: TouristSiteModalProps) {
  return (
    <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100">
          <X className="size-6" />
        </button>

        {/* Hero Image */}
        <div className="relative h-96 rounded-t-2xl overflow-hidden">
          <ImageWithFallback src={site.image} alt={site.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-yellow-500 px-3 py-1 rounded-full flex items-center gap-1">
                <Camera className="size-4 text-black" />
                <span className="font-semibold text-black">Sitio Turístico</span>
              </div>
            </div>
            <h2 className="text-4xl mb-2">{site.name}</h2>
            <p className="flex items-center gap-2 text-lg">
              <MapPin className="size-5" />
              {departmentName}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 flex items-center gap-2">
              <Info className="size-6 text-yellow-600" />
              Sobre este lugar
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">{site.description}</p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Clock className="size-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800">Horarios</h4>
              </div>
              <p className="text-gray-700">{site.hours}</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-500 p-2 rounded-lg">
                  <DollarSign className="size-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800">Precio</h4>
              </div>
              <p className="text-gray-700">{site.price}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-purple-500 p-2 rounded-lg">
                  <Calendar className="size-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800">Duración</h4>
              </div>
              <p className="text-gray-700">{site.duration}</p>
            </div>
          </div>

          {/* Highlights/Tips si existen */}
          {site.highlights && site.highlights.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl mb-4 flex items-center gap-2">
                <Star className="size-6 text-yellow-600" />
                Lo más destacado
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {site.highlights.map((highlight: string, idx: number) => (
                  <div key={idx} className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start gap-3">
                    <div className="bg-yellow-500 rounded-full p-1 mt-0.5">
                      <Star className="size-3 text-white fill-white" />
                    </div>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips/Recommendations si existen */}
          {site.tips && site.tips.length > 0 && (
            <div className="mb-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-xl mb-3 text-blue-900 font-semibold">💡 Consejos para tu visita</h3>
              <ul className="space-y-2">
                {site.tips.map((tip: string, idx: number) => (
                  <li key={idx} className="text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA Button */}
          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={onReserve}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full transition-colors text-lg font-semibold inline-flex items-center justify-center gap-2"
            >
              <Calendar className="size-5" />
              Incluir en mi tour
            </button>
            <p className="text-center text-gray-500 text-sm mt-3">
              Reserva un tour personalizado que incluya este sitio
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
