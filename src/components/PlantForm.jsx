import { useState, useEffect } from 'react';
import { CameraCapture } from './CameraCapture';
import { vibrate } from '../utils/helpers';
import { useLanguage } from '../utils/language';
import { MapPin, Loader } from 'lucide-react';

export function PlantForm({ plant, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    waterInterval: 7,
    lastWatered: new Date().toISOString().split('T')[0],
    image: null,
    location: null
  });
  const [gettingLocation, setGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    if (plant) {
      setFormData({
        name: plant.name || '',
        species: plant.species || '',
        waterInterval: plant.waterInterval || 7,
        lastWatered: plant.lastWatered 
          ? new Date(plant.lastWatered).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
        image: plant.image || null,
        location: plant.location || null
      });
    }
  }, [plant]);

  const handleSubmit = (e) => {
    e.preventDefault();
    vibrate.success();
    onSubmit({
      ...formData,
      lastWatered: new Date(formData.lastWatered)
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'waterInterval' ? parseInt(value) || 1 : value
    }));
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(t('locationFailed'));
      return;
    }

    setGettingLocation(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          location: { lat: latitude, lng: longitude }
        }));
        setGettingLocation(false);
        vibrate.success();
      },
      () => {
        setLocationError(t('locationFailed'));
        setGettingLocation(false);
        vibrate.error();
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const clearLocation = () => {
    setFormData(prev => ({ ...prev, location: null }));
    vibrate.short();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <CameraCapture 
        onCapture={(image) => setFormData(prev => ({ ...prev, image }))}
        currentImage={formData.image}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('plantName')}
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder={t('pleaseEnterName')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('plantSpecies')}
        </label>
        <input
          type="text"
          name="species"
          value={formData.species}
          onChange={handleChange}
          placeholder={t('pleaseEnterSpecies')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('location')}
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={getLocation}
            disabled={gettingLocation}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {gettingLocation ? (
              <Loader className="animate-spin" size={18} />
            ) : (
              <MapPin size={18} />
            )}
            {gettingLocation ? t('gettingLocation') || '获取中...' : t('getLocation')}
          </button>
          {formData.location && (
            <button
              type="button"
              onClick={clearLocation}
              className="px-4 py-2 text-red-500 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
            >
              {t('clearingLocation')}
            </button>
          )}
        </div>
        {locationError && (
          <p className="text-sm text-red-500 mt-1">{locationError}</p>
        )}
        {formData.location && (
          <p className="text-sm text-green-600 mt-1">
            {t('locationAcquired')}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('waterInterval')} ({t('days')})
        </label>
        <input
          type="range"
          name="waterInterval"
          min="1"
          max="30"
          value={formData.waterInterval}
          onChange={handleChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
        />
        <div className="text-center text-sm text-gray-600 mt-1">
          {t('everyDays', { count: formData.waterInterval })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('lastWatered')}
        </label>
        <input
          type="date"
          name="lastWatered"
          value={formData.lastWatered}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            vibrate.short();
            onCancel();
          }}
          className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          {t('cancel')}
        </button>
        <button
          type="submit"
          onClick={() => vibrate.medium()}
          className="flex-1 px-4 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
        >
          {plant ? t('save') : t('addNewPlant')}
        </button>
      </div>
    </form>
  );
}
