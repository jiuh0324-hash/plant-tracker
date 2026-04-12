import { useEffect, useState } from 'react';
import { dateUtils } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function Countdown({ lastWatered, interval }) {
  const [daysUntil, setDaysUntil] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const calculate = () => {
      const days = dateUtils.getDaysUntilWater(lastWatered, interval);
      setDaysUntil(days);
    };

    calculate();
    const timer = setInterval(calculate, 60000);

    return () => clearInterval(timer);
  }, [lastWatered, interval]);

  const isOverdue = daysUntil < 0;
  const isDueSoon = daysUntil >= 0 && daysUntil <= 1;

  const getDisplayText = () => {
    if (daysUntil < 0) {
      return t('overdueDays', { days: Math.abs(daysUntil) });
    }
    if (daysUntil === 0) {
      return t('today');
    }
    return t('daysLater', { days: daysUntil });
  };

  return (
    <div className="text-center">
      <div className={`text-4xl font-bold ${
        isOverdue 
          ? 'text-red-500' 
          : isDueSoon 
            ? 'text-yellow-500'
            : 'text-primary-500'
      }`}>
        {getDisplayText()}
      </div>
      <div className="text-sm text-gray-500 mt-1">
        {t('needsWatering') || 'Needs watering'}
      </div>
    </div>
  );
}
