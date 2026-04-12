import { AlertTriangle } from 'lucide-react';
import { vibrate } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }) {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleConfirm = () => {
    vibrate.short();
    onConfirm();
  };

  const handleCancel = () => {
    vibrate.short();
    onCancel();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl transform scale-100 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-100 rounded-full">
            <AlertTriangle className="text-red-500" size={24} />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
        
        <p className="text-gray-600 mb-6">{message}</p>
        
        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
          >
            {t('confirmDelete')}
          </button>
        </div>
      </div>
    </div>
  );
}
