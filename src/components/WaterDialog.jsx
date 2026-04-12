import { useState } from 'react';
import { Droplets, Sparkles } from 'lucide-react';
import { vibrate } from '../utils/helpers';
import { useLanguage } from '../utils/language';

const QUICK_STATUS_KEYS = ['healthy', 'normal', 'thirsty', 'sick'];

export function WaterDialog({ isOpen, plantName, onConfirm, onCancel }) {
  const [note, setNote] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleConfirm = () => {
    vibrate.success();
    const finalNote = selectedStatus 
      ? `${selectedStatus}${note ? ' - ' + note : ''}`
      : note;
    onConfirm(finalNote);
    setNote('');
    setSelectedStatus('');
  };

  const handleCancel = () => {
    vibrate.short();
    onCancel();
    setNote('');
    setSelectedStatus('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl p-6 max-w-sm w-full shadow-2xl transform animate-in slide-in-from-bottom sm:fade-in zoom-in duration-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary-100 rounded-full">
            <Droplets className="text-primary-500" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{t('recordWatering') || 'Record Watering'}</h3>
            <p className="text-sm text-gray-500">{plantName}</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('plantStatus')}
          </label>
          <div className="flex flex-wrap gap-2">
            {QUICK_STATUS_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  vibrate.short();
                  setSelectedStatus(selectedStatus === t(key) ? '' : t(key));
                }}
                className={`
                  px-3 py-1.5 text-sm rounded-full border transition-all
                  ${selectedStatus === t(key) 
                    ? getStatusColor(key) 
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }
                `}
              >
                {t(key)}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('note')}
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('pleaseEnterNote')}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none transition-all"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            {t('recordLater')}
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            {t('completeWatering')}
          </button>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(key) {
  const colors = {
    healthy: 'bg-green-100 text-green-700 border-green-200 border-2',
    normal: 'bg-yellow-100 text-yellow-700 border-yellow-200 border-2',
    thirsty: 'bg-orange-100 text-orange-700 border-orange-200 border-2',
    sick: 'bg-red-100 text-red-700 border-red-200 border-2'
  };
  return colors[key] || '';
}
