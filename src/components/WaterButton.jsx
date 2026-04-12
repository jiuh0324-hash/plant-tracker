import { Droplets } from 'lucide-react';
import { vibrate } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function WaterButton({ onWater, disabled }) {
  const { t } = useLanguage();
  
  const handleClick = () => {
    vibrate.success();
    onWater();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white
        transform transition-all duration-200 active:scale-95
        ${disabled 
          ? 'bg-gray-400 cursor-not-allowed' 
          : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg shadow-primary-500/40 hover:shadow-xl hover:shadow-primary-500/50'
        }
      `}
    >
      <Droplets size={20} className={disabled ? '' : 'animate-pulse'} />
      <span>{t('waterNow')}</span>
    </button>
  );
}
