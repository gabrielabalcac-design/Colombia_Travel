import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Utensils, Hotel, Camera } from 'lucide-react';

interface TourPlanCardProps {
  plan: {
    name: string;
    duration: string;
    price: string;
    description: string;
    image: string;
    includes: string[];
    itinerary: Array<{ day: number; title: string; activities: string[] }>;
  };
  onClick: () => void;
}

export function TourPlanCard({ plan, onClick }: TourPlanCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer group" onClick={onClick}>
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={plan.image}
          alt={plan.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold">
          {plan.price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <Calendar className="size-5" />
          <span>{plan.duration}</span>
        </div>
        <p className="text-gray-700 mb-4">{plan.description}</p>
        <div className="flex flex-wrap gap-2">
          {plan.includes.slice(0, 3).map((item, idx) => (
            <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
