import { Droplets, Clock } from 'lucide-react';
import { dateUtils } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function PlantCard({ plant, onClick }) {
  const daysUntil = dateUtils.getDaysUntilWater(plant.lastWatered, plant.waterInterval);
  const isOverdue = daysUntil < 0;
  const isDueSoon = daysUntil >= 0 && daysUntil <= 1;
  const { t } = useLanguage();

  const getStatusText = () => {
    if (daysUntil < 0) {
      return t('overdueDays', { days: Math.abs(daysUntil) });
    }
    if (daysUntil === 0) {
      return t('today');
    }
    return t('daysLater', { days: daysUntil });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer transform transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Image */}
      <div className="relative h-32 bg-gray-100">
        {plant.image ? (
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-50">
            <Droplets className="text-primary-300" size={40} />
          </div>
        )}
        
        {/* Status badge */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
          isOverdue 
            ? 'bg-red-100 text-red-700' 
            : isDueSoon 
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
        }`}>
          {getStatusText()}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 truncate">{plant.name}</h3>
        <p className="text-sm text-gray-500 truncate">{plant.species || t('notSet')}</p>
        
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
          <Clock size={12} />
          <span>{t('everyDays', { count: plant.waterInterval })}</span>
        </div>
      </div>
    </div>
  );
}
