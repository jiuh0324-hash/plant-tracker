import { useState, useEffect } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle, Smartphone, Bell, Camera, Vibrate } from 'lucide-react';
import { vibrate, notifications } from '../utils/helpers';
import { useLanguage } from '../utils/language';

export function TestPage({ onNavigate }) {
  const [testResults, setTestResults] = useState({
    vibration: false,
    camera: false,
    notification: false,
    pwa: false
  });
  const [notifPermission, setNotifPermission] = useState('default');
  const { t } = useLanguage();

  useEffect(() => {
    checkFeatures();
  }, []);

  const checkFeatures = () => {
    setTestResults({
      vibration: 'vibrate' in navigator,
      camera: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
      notification: 'Notification' in window,
      pwa: window.matchMedia('(display-mode: standalone)').matches || 
            window.navigator.standalone === true
    });
    
    if ('Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  };

  const testVibration = () => {
    vibrate.success();
  };

  const testNotification = async () => {
    if (notifPermission !== 'granted') {
      const granted = await notifications.requestPermission();
      setNotifPermission(granted ? 'granted' : 'denied');
      if (granted) {
        setTimeout(() => {
          notifications.send(t('testNotification'), { body: t('notificationWorking') });
        }, 500);
      }
    } else {
      notifications.send(t('testNotification'), { body: t('notificationWorking') });
    }
  };

  const testCamera = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.click();
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-800">{t('testPage')}</h1>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* PWA Status */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <Smartphone className="text-primary-500" size={24} />
            <h2 className="text-lg font-semibold text-gray-800">{t('runningMode')}</h2>
          </div>
          <div className={`p-3 rounded-xl ${testResults.pwa ? 'bg-green-50' : 'bg-yellow-50'}`}>
            <div className="flex items-center gap-2">
              {testResults.pwa ? (
                <CheckCircle className="text-green-500" size={20} />
              ) : (
                <AlertCircle className="text-yellow-500" size={20} />
              )}
              <span className={testResults.pwa ? 'text-green-700' : 'text-yellow-700'}>
                {testResults.pwa ? t('pwaMode') : t('browserMode')}
              </span>
            </div>
            {!testResults.pwa && (
              <p className="text-sm text-yellow-600 mt-1">
                {t('addToHome')}
              </p>
            )}
          </div>
        </div>

        {/* API Tests */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('apiTest')}</h2>
          
          <div className="space-y-3">
            {/* Vibration */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Vibrate className={testResults.vibration ? 'text-green-500' : 'text-red-500'} size={20} />
                <div>
                  <p className="font-medium text-gray-800">{t('vibration')}</p>
                  <p className="text-xs text-gray-500">
                    {testResults.vibration 
                      ? (testResults.pwa ? `${t('enabled')} - iOS PWA may not work` : t('enabled')) 
                      : t('unavailable')}
                  </p>
                </div>
              </div>
              <button
                onClick={testVibration}
                disabled={!testResults.vibration}
                className="px-3 py-1.5 bg-primary-500 text-white text-sm rounded-lg disabled:bg-gray-300"
              >
                {t('test')}
              </button>
            </div>

            {/* Notification */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Bell className={testResults.notification ? 'text-green-500' : 'text-red-500'} size={20} />
                <div>
                  <p className="font-medium text-gray-800">{t('notification')}</p>
                  <p className="text-xs text-gray-500">
                    {testResults.notification 
                      ? `${t('notification')}: ${notifPermission === 'granted' ? t('authorized') : t('unauthorized')}` 
                      : t('unavailable')}
                  </p>
                </div>
              </div>
              <button
                onClick={testNotification}
                disabled={!testResults.notification}
                className="px-3 py-1.5 bg-primary-500 text-white text-sm rounded-lg disabled:bg-gray-300"
              >
                {notifPermission === 'granted' ? t('test') : t('authorize')}
              </button>
            </div>

            {/* Camera */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Camera className={testResults.camera ? 'text-green-500' : 'text-red-500'} size={20} />
                <div>
                  <p className="font-medium text-gray-800">{t('camera')}</p>
                  <p className="text-xs text-gray-500">
                    {testResults.camera ? t('enabled') : t('unavailable')}
                  </p>
                </div>
              </div>
              <button
                onClick={testCamera}
                disabled={!testResults.camera}
                className="px-3 py-1.5 bg-primary-500 text-white text-sm rounded-lg disabled:bg-gray-300"
              >
                {t('test')}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
