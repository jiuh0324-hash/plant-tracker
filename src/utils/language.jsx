import { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  zh: {
    myPlants: '我的植物',
    totalPlants: '共 {count} 株植物',
    startJourney: '开始您的植物之旅',
    addPlant: '添加植物',
    settings: '设置与测试',
    name: '名称',
    species: '种类',
    waterInterval: '浇水周期',
    lastWatered: '上次浇水',
    location: '位置',
    basicInfo: '基本信息',
    wateringHistory: '浇水记录',
    recent: '最近',
    cancel: '取消',
    save: '保存修改',
    addNewPlant: '添加植物',
    plantName: '植物名称 *',
    plantSpecies: '植物种类',
    getLocation: '获取当前位置',
    clearingLocation: '清除位置',
    locationAcquired: '已保存位置',
    locationFailed: '获取定位失败',
    days: '天',
    everyDays: '每 {count} 天',
    confirmDelete: '确认删除',
    deleteMessage: '确定要删除 "{name}" 吗？此操作无法撤销。',
    waterNow: '完成浇水',
    plantStatus: '植物状态（可选）',
    note: '备注（可选）',
    recordLater: '稍后记录',
    completeWatering: '完成浇水',
    healthy: '健康',
    normal: '一般',
    thirsty: '欠水',
    sick: '生病',
    testNotification: '测试通知',
    notificationWorking: '通知功能正常工作！',
    waterReminder: '💧 该浇水啦！',
    needsWater: '{name} 需要浇水了！',
    todayNeedsWater: '今日有 {count} 株植物需要浇水',
    todayNeedsWaterList: '分别是：{names}',
    allPlantsWatered: '所有植物都已浇水！',
    noPlantsYet: '还没有添加植物',
    addFirstPlant: '点击下方按钮添加您的第一株植物',
    editPlant: '编辑植物',
    vibration: '震动反馈',
    camera: '相机拍照',
    notification: '通知提醒',
    enabled: '可用',
    unavailable: '不支持',
    authorized: '已授权',
    unauthorized: '未授权',
    test: '测试',
    authorize: '授权',
    oneMinuteReminder: '1分钟后提醒',
    testLocalNotification: '测试本地通知功能',
    secondsLater: '{seconds}秒后发送本地通知',
    launch: '启动',
    cancelAction: '取消',
    runningMode: '运行模式',
    pwaMode: 'PWA应用模式',
    browserMode: '浏览器模式',
    addToHome: '添加到主屏幕后可获得更好的体验',
    apiTest: 'API功能测试',
    waterComplete: '浇水完成',
    wateredSuccess: '已成功浇水！',
    notSet: '未设置',
    pleaseEnterName: '例如：绿萝',
    pleaseEnterSpecies: '例如：天南星科',
    pleaseEnterNote: '记录浇水时的观察...',
    back: '返回',
    testPage: '功能测试',
    today: '今天',
    overdue: '逾期 {days} 天',
    daysLater: '{days} 天后',
    overdueDays: '逾期 {days} 天',
    recordWatering: '记录浇水',
    gettingLocation: '获取中...',
    needsWatering: '需要浇水',
    addFailed: '添加失败，请重试'
  },
  en: {
    myPlants: 'My Plants',
    totalPlants: '{count} plants',
    startJourney: 'Start your plant journey',
    addPlant: 'Add Plant',
    settings: 'Settings',
    name: 'Name',
    species: 'Species',
    waterInterval: 'Water Interval',
    lastWatered: 'Last Watered',
    location: 'Location',
    basicInfo: 'Basic Info',
    wateringHistory: 'Watering History',
    recent: 'Recent',
    cancel: 'Cancel',
    save: 'Save Changes',
    addNewPlant: 'Add New Plant',
    plantName: 'Plant Name *',
    plantSpecies: 'Species',
    getLocation: 'Get Current Location',
    clearingLocation: 'Clear Location',
    locationAcquired: 'Location saved',
    locationFailed: 'Failed to get location',
    days: 'days',
    everyDays: 'Every {count} days',
    confirmDelete: 'Confirm Delete',
    deleteMessage: 'Are you sure you want to delete "{name}"? This cannot be undone.',
    waterNow: 'Water Now',
    plantStatus: 'Plant Status (Optional)',
    note: 'Note (Optional)',
    recordLater: 'Later',
    completeWatering: 'Complete Watering',
    healthy: 'Healthy',
    normal: 'Normal',
    thirsty: 'Thirsty',
    sick: 'Sick',
    testNotification: 'Test Notification',
    notificationWorking: 'Notification is working!',
    waterReminder: '💧 Time to water!',
    needsWater: '{name} needs water!',
    todayNeedsWater: 'Today {count} plants need watering',
    todayNeedsWaterList: 'They are: {names}',
    allPlantsWatered: 'All plants are watered!',
    noPlantsYet: 'No plants yet',
    addFirstPlant: 'Tap the button below to add your first plant',
    editPlant: 'Edit Plant',
    vibration: 'Vibration',
    camera: 'Camera',
    notification: 'Notification',
    enabled: 'Available',
    unavailable: 'Not supported',
    authorized: 'Authorized',
    unauthorized: 'Not authorized',
    test: 'Test',
    authorize: 'Authorize',
    oneMinuteReminder: '1 Minute Reminder',
    testLocalNotification: 'Test local notification',
    secondsLater: 'Send after {seconds}s',
    launch: 'Launch',
    cancelAction: 'Cancel',
    runningMode: 'Running Mode',
    pwaMode: 'PWA Mode',
    browserMode: 'Browser Mode',
    addToHome: 'Add to home screen for better experience',
    apiTest: 'API Feature Test',
    notSet: 'Not set',
    pleaseEnterName: 'e.g. Snake Plant',
    pleaseEnterSpecies: 'e.g. Succulent',
    pleaseEnterNote: 'Record observations when watering...',
    back: 'Back',
    testPage: 'Feature Test',
    today: 'Today',
    overdue: '{days} days overdue',
    daysLater: 'In {days} days',
    overdueDays: '{days} days overdue',
    needsWatering: 'Needs watering',
    addFailed: 'Failed to add, please retry',
    recordWatering: 'Record Watering',
    gettingLocation: 'Getting...'
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('plantCare_lang') || 'zh';
  });

  useEffect(() => {
    localStorage.setItem('plantCare_lang', lang);
  }, [lang]);

  const t = (key, params = {}) => {
    const text = translations[lang][key] || key;
    return text.replace(/\{(\w+)\}/g, (_, k) => params[k] || '');
  };

  const toggleLang = () => {
    setLang(prev => prev === 'zh' ? 'en' : 'zh');
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
