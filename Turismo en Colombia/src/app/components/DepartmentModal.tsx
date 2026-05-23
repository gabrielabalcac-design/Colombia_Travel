import { ImageWithFallback } from './figma/ImageWithFallback';
import { HotelModal } from './HotelModal';
import { TouristSiteModal } from './TouristSiteModal';
import { X, MapPin, Utensils, Hotel, Camera, Calendar, Star, Clock, DollarSign, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { useState } from 'react';
import type { DepartmentDetail } from '../data/departmentsData';

interface DepartmentModalProps {
  department: DepartmentDetail;
  onClose: () => void;
  onReserve: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
}

export function DepartmentModal({ department, onClose, onReserve, onNext, onPrevious, hasNext, hasPrevious }: DepartmentModalProps) {
  const [activeTab, setActiveTab] = useState('general');
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [selectedSite, setSelectedSite] = useState<any>(null);

  const tabs = [
    { id: 'general', label: 'General', icon: MapPin },
    { id: 'plans', label: 'Planes', icon: Calendar },
    { id: 'gastronomy', label: 'Gastronomía', icon: Utensils },
    { id: 'hotels', label: 'Hoteles', icon: Hotel },
    { id: 'sites', label: 'Sitios', icon: Camera },
  ];

  return (
    <>
      {selectedHotel && (
        <HotelModal
          hotel={selectedHotel}
          departmentName={department.name}
          onClose={() => setSelectedHotel(null)}
          onReserve={() => {
            setSelectedHotel(null);
            onReserve();
          }}
        />
      )}

      {selectedSite && (
        <TouristSiteModal
          site={selectedSite}
          departmentName={department.name}
          onClose={() => setSelectedSite(null)}
          onReserve={() => {
            setSelectedSite(null);
            onReserve();
          }}
        />
      )}

      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
        <div className="bg-white rounded-2xl max-w-6xl w-full my-8 relative max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header con navegación y cierre */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-2">
            {hasPrevious && (
              <button onClick={onPrevious} className="bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors" title="Departamento anterior">
                <ChevronLeft className="size-5" />
              </button>
            )}
            {hasNext && (
              <button onClick={onNext} className="bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors" title="Siguiente departamento">
                <ChevronRight className="size-5" />
              </button>
            )}
          </div>
          <button onClick={onClose} className="bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg border border-gray-200 transition-colors">
            <X className="size-6" />
          </button>
        </div>

        {/* Header with gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
          {department.gallery?.slice(0, 3).map((img: string, idx: number) => (
            <ImageWithFallback key={idx} src={img} alt={department.name} className="w-full h-64 object-cover rounded-xl" />
          ))}
        </div>

        {/* Title */}
        <div className="px-8 pb-4">
          <h2 className="text-4xl font-bold mb-2">{department.name}</h2>
          <p className="text-yellow-600 text-xl mb-2">{department.region}</p>
          <p className="text-gray-700 text-lg">{department.description}</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 px-8">
          <div className="flex gap-4 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-yellow-500 text-yellow-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="size-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <div className="p-8">
          {activeTab === 'general' && (
            <div className="space-y-6">
              {department.detailedInfo && (
                <div>
                  <h3 className="text-2xl font-semibold mb-4">Información General</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold mb-2">Historia</p>
                      <p className="text-gray-700">{department.detailedInfo.history}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold mb-2">Clima</p>
                      <p className="text-gray-700">{department.detailedInfo.climate}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold mb-2">Mejor época</p>
                      <p className="text-gray-700">{department.detailedInfo.bestTime}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold mb-2">Población</p>
                      <p className="text-gray-700">{department.detailedInfo.population}</p>
                    </div>
                  </div>
                </div>
              )}

              {department.highlights && (
                <div>
                  <h3 className="text-2xl font-semibold mb-4">Lugares destacados</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {department.highlights.map((highlight: string, idx: number) => (
                      <div key={idx} className="bg-yellow-50 p-4 rounded-lg flex items-center gap-2">
                        <MapPin className="size-5 text-yellow-600 flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'plans' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">Planes Turísticos</h3>
              {department.tourPlans?.length > 0 ? (
                department.tourPlans.map((plan: any, idx: number) => (
                  <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row gap-6">
                      <ImageWithFallback src={plan.image} alt={plan.name} className="w-full md:w-64 h-48 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h4 className="text-2xl font-semibold mb-2">{plan.name}</h4>
                        <div className="flex items-center gap-4 mb-3 text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="size-4" />
                            {plan.duration}
                          </span>
                          <span className="flex items-center gap-1 text-yellow-600 font-semibold">
                            <DollarSign className="size-4" />
                            {plan.price}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-4">{plan.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {plan.includes.map((item: string, i: number) => (
                            <span key={i} className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
                              ✓ {item}
                            </span>
                          ))}
                        </div>
                        <details className="cursor-pointer">
                          <summary className="font-semibold text-yellow-600 hover:text-yellow-700">
                            Ver itinerario completo
                          </summary>
                          <div className="mt-4 space-y-4">
                            {plan.itinerary.map((day: any, i: number) => (
                              <div key={i} className="border-l-4 border-yellow-500 pl-4">
                                <h5 className="font-semibold mb-2">Día {day.day}: {day.title}</h5>
                                <ul className="list-disc list-inside text-gray-700 space-y-1">
                                  {day.activities.map((activity: string, j: number) => (
                                    <li key={j}>{activity}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </details>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">Planes turísticos próximamente disponibles</p>
              )}
            </div>
          )}

          {activeTab === 'gastronomy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Gastronomía de {department.name}</h3>
                {department.gastronomy?.description && (
                  <p className="text-gray-700 mb-6">{department.gastronomy.description}</p>
                )}
              </div>

              {department.gastronomy?.typicalDishes && Array.isArray(department.gastronomy.typicalDishes) && department.gastronomy.typicalDishes.length > 0 && (
                <div>
                  <h4 className="text-xl font-semibold mb-4">Platos Típicos</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    {department.gastronomy.typicalDishes.map((dish: any, idx: number) => (
                      <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                        {dish.image && <ImageWithFallback src={dish.image} alt={dish.name || 'Plato típico'} className="w-full h-48 object-cover" />}
                        <div className="p-4">
                          <h5 className="text-xl font-semibold mb-2">{dish.name || 'Plato típico'}</h5>
                          {dish.description && <p className="text-gray-700 mb-3">{dish.description}</p>}
                          {dish.price && <p className="text-yellow-600 font-semibold">{dish.price}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {department.gastronomy?.drinks && Array.isArray(department.gastronomy.drinks) && department.gastronomy.drinks.length > 0 && (
                <div>
                  <h4 className="text-xl font-semibold mb-4">Bebidas típicas</h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {department.gastronomy.drinks.map((drink: any, idx: number) => (
                      <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                        {drink.image && <ImageWithFallback src={drink.image} alt={drink.name || 'Bebida'} className="w-full h-40 object-cover" />}
                        <div className="p-4">
                          <h5 className="font-semibold mb-2">{drink.name || 'Bebida típica'}</h5>
                          {drink.description && <p className="text-gray-700 text-sm mb-2">{drink.description}</p>}
                          {drink.price && <p className="text-blue-600 font-semibold text-sm">{drink.price}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {department.gastronomy?.desserts && Array.isArray(department.gastronomy.desserts) && department.gastronomy.desserts.length > 0 && (
                <div>
                  <h4 className="text-xl font-semibold mb-4">Postres y dulces</h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {department.gastronomy.desserts.map((dessert: any, idx: number) => (
                      <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                        {dessert.image && <ImageWithFallback src={dessert.image} alt={dessert.name || 'Postre'} className="w-full h-40 object-cover" />}
                        <div className="p-4">
                          <h5 className="font-semibold mb-2">{dessert.name || 'Postre típico'}</h5>
                          {dessert.description && <p className="text-gray-700 text-sm mb-2">{dessert.description}</p>}
                          {dessert.price && <p className="text-pink-600 font-semibold text-sm">{dessert.price}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {department.restaurants && Array.isArray(department.restaurants) && department.restaurants.length > 0 && (
                <div>
                  <h4 className="text-xl font-semibold mb-4">Restaurantes Recomendados</h4>
                  <div className="space-y-4">
                    {department.restaurants.map((restaurant: any, idx: number) => (
                      <div key={idx} className="flex gap-4 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        {restaurant.image && <ImageWithFallback src={restaurant.image} alt={restaurant.name || 'Restaurante'} className="w-32 h-32 object-cover rounded-lg" />}
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h5 className="text-lg font-semibold">{restaurant.name || 'Restaurante'}</h5>
                              {restaurant.type && <p className="text-gray-600 text-sm">{restaurant.type}</p>}
                            </div>
                            {restaurant.rating && (
                              <div className="flex items-center gap-1">
                                <Star className="size-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-semibold">{restaurant.rating}</span>
                              </div>
                            )}
                          </div>
                          {restaurant.description && <p className="text-gray-700 mt-2 text-sm">{restaurant.description}</p>}
                          {restaurant.priceRange && <p className="text-gray-600 text-sm mt-1">Precio: {restaurant.priceRange}</p>}
                          {restaurant.specialties && Array.isArray(restaurant.specialties) && restaurant.specialties.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {restaurant.specialties.slice(0, 3).map((specialty: string, i: number) => (
                                <span key={i} className="bg-orange-50 text-orange-700 px-2 py-1 rounded text-xs">
                                  {specialty}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'hotels' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">Hoteles en {department.name}</h3>
              {department.hotels?.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {department.hotels.map((hotel: any, idx: number) => (
                    <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer" onClick={() => setSelectedHotel(hotel)}>
                      <ImageWithFallback src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-xl font-semibold">{hotel.name}</h4>
                            <p className="text-gray-600">{hotel.category}</p>
                          </div>
                          <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded">
                            <Star className="size-4 text-yellow-600 fill-yellow-600" />
                            <span className="font-semibold text-yellow-700">{hotel.rating}</span>
                          </div>
                        </div>
                        <p className="flex items-center gap-1 text-gray-600 mb-3">
                          <MapPin className="size-4" />
                          {hotel.location}
                        </p>
                        <p className="text-gray-700 mb-3 line-clamp-2">{hotel.description}</p>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                          <p className="text-green-700 font-semibold text-sm">🎉 {hotel.promo}</p>
                        </div>
                        <p className="text-2xl font-semibold text-yellow-600 mb-3">{hotel.price}</p>
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedHotel(hotel); }}
                          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-full transition-colors font-semibold inline-flex items-center justify-center gap-2"
                        >
                          <Eye className="size-4" />
                          Ver detalles
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">Información de hoteles próximamente disponible</p>
              )}
            </div>
          )}

          {activeTab === 'sites' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">Sitios Turísticos</h3>
              {department.touristSites?.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {department.touristSites.map((site: any, idx: number) => (
                    <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all group cursor-pointer" onClick={() => setSelectedSite(site)}>
                      <ImageWithFallback src={site.image} alt={site.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="p-5">
                        <h4 className="text-xl font-semibold mb-3">{site.name}</h4>
                        <p className="text-gray-700 mb-4 line-clamp-2">{site.description}</p>
                        <div className="space-y-2 text-sm mb-4">
                          <p className="flex items-center gap-2">
                            <Clock className="size-4 text-gray-600" />
                            <span className="text-gray-700">{site.hours}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <DollarSign className="size-4 text-gray-600" />
                            <span className="text-gray-700">{site.price}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar className="size-4 text-gray-600" />
                            <span className="text-gray-700">Duración: {site.duration}</span>
                          </p>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedSite(site); }}
                          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-full transition-colors font-semibold inline-flex items-center justify-center gap-2"
                        >
                          <Eye className="size-4" />
                          Ver más información
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">Información de sitios turísticos próximamente disponible</p>
              )}
            </div>
          )}
        </div>

        {/* Footer with action button */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
          <button
            onClick={onReserve}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full transition-colors text-lg font-semibold"
          >
            Reservar Tour a {department.name}
          </button>
        </div>
        </div>
      </div>
    </>
  );
}
