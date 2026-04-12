import { Sprout } from 'lucide-react';
import { useLanguage } from '../utils/language';

export function EmptyState({ onAddClick }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mb-6">
        <Sprout className="text-primary-500" size={48} />
      </div>
      
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {t('noPlantsYet')}
      </h3>
      
      <p className="text-gray-500 mb-6 max-w-xs">
        {t('addFirstPlant')}
      </p>
      
      <button
        onClick={onAddClick}
        className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
      >
        {t('addPlant')}
      </button>
    </div>
  );
}
