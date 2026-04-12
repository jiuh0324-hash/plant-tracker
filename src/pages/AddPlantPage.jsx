import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PlantForm } from '../components/PlantForm';
import { plantService } from '../db/database';
import { vibrate } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function AddPlantPage({ onNavigate, onSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (formData) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await plantService.addPlant(formData);
      onSuccess();
    } catch (error) {
      console.error('Failed to add plant:', error);
      alert(t('addFailed') || 'Failed to add, please retry');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => {
              vibrate.short();
              onNavigate('home');
            }}
            className="p-2 -ml-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-800">{t('addNewPlant')}</h1>
        </div>
      </header>

      {/* Form */}
      <main className="px-4 py-6">
        <PlantForm
          onSubmit={handleSubmit}
          onCancel={() => onNavigate('home')}
        />
      </main>
    </div>
  );
}
