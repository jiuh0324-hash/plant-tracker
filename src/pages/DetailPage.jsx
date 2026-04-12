import { useState, useEffect } from 'react';
import { ArrowLeft, Edit2, Trash2, Droplets, Calendar, MapPin } from 'lucide-react';
import { Countdown } from '../components/Countdown';
import { WaterButton } from '../components/WaterButton';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PlantForm } from '../components/PlantForm';
import { WaterDialog } from '../components/WaterDialog';
import { plantService } from '../db/database';
import { vibrate, notifications, dateUtils } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function DetailPage({ plantId, onNavigate, onUpdate }) {
  const [plant, setPlant] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showWaterDialog, setShowWaterDialog] = useState(false);
  const { t, lang } = useLanguage();

  useEffect(() => {
    loadPlant();
  }, [plantId]);

  const loadPlant = async () => {
    try {
      const [plantData, historyData] = await Promise.all([
        plantService.getPlant(plantId),
        plantService.getWaterHistory(plantId)
      ]);
      
      if (!plantData) {
        onNavigate('home');
        return;
      }
      
      setPlant(plantData);
      setHistory(historyData);
    } catch (error) {
      console.error('Failed to load plant:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWater = async (note = '') => {
    try {
      const updated = await plantService.waterPlant(plantId, note);
      setPlant(updated);
      
      const historyData = await plantService.getWaterHistory(plantId);
      setHistory(historyData);
      
      if (notifications.isGranted()) {
        notifications.send(t('waterComplete') || 'Watered!', {
          body: `${plant.name} ${t('wateredSuccess') || 'has been watered!'}`
        });
      }
      
      onUpdate();
    } catch (error) {
      console.error('Failed to water plant:', error);
    }
  };

  const handleEdit = async (formData) => {
    try {
      const updated = await plantService.updatePlant(plantId, formData);
      setPlant(updated);
      setIsEditing(false);
      onUpdate();
    } catch (error) {
      console.error('Failed to update plant:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await plantService.deletePlant(plantId);
      vibrate.success();
      onNavigate('home');
    } catch (error) {
      console.error('Failed to delete plant:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!plant) return null;

  if (isEditing) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
          <div className="px-4 py-4 flex items-center gap-3">
            <button
              onClick={() => {
                vibrate.short();
                setIsEditing(false);
              }}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">{t('editPlant')}</h1>
          </div>
        </header>

        <main className="px-4 py-6">
          <PlantForm
            plant={plant}
            onSubmit={handleEdit}
            onCancel={() => setIsEditing(false)}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                vibrate.short();
                onNavigate('home');
              }}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">{plant.name}</h1>
          </div>
          
          <div className="flex gap-1">
            <button
              onClick={() => {
                vibrate.short();
                setIsEditing(true);
              }}
              className="p-2 text-gray-600 hover:text-primary-500 hover:bg-primary-50 rounded-full transition-colors"
            >
              <Edit2 size={20} />
            </button>
            <button
              onClick={() => {
                vibrate.short();
                setShowDeleteConfirm(true);
              }}
              className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Plant Image */}
      <div className="w-full h-64 bg-gray-100">
        {plant.image ? (
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-50">
            <Droplets className="text-primary-300" size={64} />
          </div>
        )}
      </div>

      {/* Info */}
      <main className="px-4 py-6 space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">{t('basicInfo')}</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">{t('species')}</span>
              <span className="text-gray-800 font-medium">{plant.species || t('notSet')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{t('waterInterval')}</span>
              <span className="text-gray-800 font-medium">{t('everyDays', { count: plant.waterInterval })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{t('lastWatered')}</span>
              <span className="text-gray-800 font-medium">{dateUtils.formatDate(plant.lastWatered, lang)}</span>
            </div>
          </div>
        </div>

        {/* Location Map */}
        {plant.location && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={18} className="text-primary-500" />
              <h2 className="text-lg font-semibold text-gray-800">{t('location')}</h2>
            </div>
            <div className="rounded-xl overflow-hidden h-48">
              <iframe
                title="Plant Location"
                width="100%"
                height="100%"
                frameBorder="0"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${plant.location.lng - 0.005},${plant.location.lat - 0.005},${plant.location.lng + 0.005},${plant.location.lat + 0.005}&layer=mapnik&marker=${plant.location.lat},${plant.location.lng}`}
                style={{ border: 0 }}
              />
            </div>
          </div>
        )}

        {/* Countdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <Countdown 
            lastWatered={plant.lastWatered} 
            interval={plant.waterInterval} 
          />
        </div>

        {/* Water History */}
        {history.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={18} className="text-primary-500" />
              <h2 className="text-lg font-semibold text-gray-800">{t('wateringHistory')}</h2>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {history.slice(0, 10).map((record, index) => (
                <div key={record.id} className="text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                    <span className="text-gray-600">
                      {dateUtils.formatDate(record.wateredAt, lang)}
                    </span>
                    {index === 0 && (
                      <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
                        {t('recent')}
                      </span>
                    )}
                  </div>
                  {record.note && (
                    <p className="ml-4 mt-1 text-gray-500 text-xs bg-gray-50 px-2 py-1 rounded inline-block">
                      {record.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Water Button */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <div className="max-w-md mx-auto flex justify-center">
          <WaterButton onWater={() => setShowWaterDialog(true)} />
        </div>
      </div>

      {/* Water Dialog */}
      <WaterDialog
        isOpen={showWaterDialog}
        plantName={plant.name}
        onConfirm={(note) => {
          setShowWaterDialog(false);
          handleWater(note);
        }}
        onCancel={() => setShowWaterDialog(false)}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title={t('confirmDelete')}
        message={t('deleteMessage', { name: plant.name })}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
}
