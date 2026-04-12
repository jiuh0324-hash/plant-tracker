import { useState, useEffect } from 'react';
import { Plus, Bell, Settings, Globe } from 'lucide-react';
import { PlantCard } from '../components/PlantCard';
import { EmptyState } from '../components/EmptyState';
import { plantService } from '../db/database';
import { notifications, vibrate, dateUtils } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function HomePage({ onNavigate }) {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifEnabled, setNotifEnabled] = useState(false);
  const { t, toggleLang, lang } = useLanguage();

  useEffect(() => {
    loadPlants();
    checkNotifications();
  }, []);

  useEffect(() => {
    if (plants.length > 0 && !loading) {
      checkAndNotify();
    }
  }, [plants, loading]);

  const loadPlants = async () => {
    try {
      const data = await plantService.getAllPlants();
      setPlants(data);
    } catch (error) {
      console.error('Failed to load plants:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkNotifications = async () => {
    if (notifications.isSupported() && notifications.isGranted()) {
      setNotifEnabled(true);
    }
  };

  const enableNotifications = async () => {
    const granted = await notifications.requestPermission();
    setNotifEnabled(granted);
    if (granted) {
      vibrate.success();
    }
  };

  const checkAndNotify = async () => {
    if (!notifications.isGranted()) return;

    const today = new Date();
    const plantsNeedingWater = [];

    for (const plant of plants) {
      const daysUntil = dateUtils.getDaysUntilWater(plant.lastWatered, plant.waterInterval);
      if (daysUntil <= 0) {
        plantsNeedingWater.push(plant.name);
      }
    }

    if (plantsNeedingWater.length > 0) {
      const names = plantsNeedingWater.slice(0, 3).join('、');
      const suffix = plantsNeedingWater.length > 3 ? `等${plantsNeedingWater.length}株植物` : names;
      notifications.send(t('waterReminder'), {
        body: `${t('todayNeedsWater', { count: plantsNeedingWater.length })} - ${suffix}`,
        tag: 'daily-reminder'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
        <div className="px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{t('myPlants')}</h1>
            <p className="text-sm text-gray-500">
              {plants.length > 0 
                ? t('totalPlants', { count: plants.length }) 
                : t('startJourney')}
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={toggleLang}
              className="p-2 text-gray-400 hover:text-primary-500 transition-colors"
              title={lang === 'zh' ? 'Switch to English' : '切换到中文'}
            >
              <Globe size={24} />
            </button>
            {notifications.isSupported() && !notifEnabled && (
              <button
                onClick={enableNotifications}
                className="p-2 text-gray-400 hover:text-primary-500 transition-colors"
                title="开启提醒"
              >
                <Bell size={24} />
              </button>
            )}
            <button
              onClick={() => {
                vibrate.short();
                onNavigate('test');
              }}
              className="p-2 text-gray-400 hover:text-primary-500 transition-colors"
              title={t('settings')}
            >
              <Settings size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 pt-4">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : plants.length === 0 ? (
          <EmptyState onAddClick={() => {
            vibrate.medium();
            onNavigate('add');
          }} />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {plants.map(plant => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onClick={() => {
                  vibrate.short();
                  onNavigate('detail', plant.id);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Add Button */}
      {plants.length > 0 && (
        <button
          onClick={() => {
            vibrate.medium();
            onNavigate('add');
          }}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary-500 text-white rounded-full shadow-lg shadow-primary-500/40 flex items-center justify-center hover:bg-primary-600 hover:scale-110 active:scale-95 transition-all z-20 safe-area-bottom"
        >
          <Plus size={28} />
        </button>
      )}
    </div>
  );
}
