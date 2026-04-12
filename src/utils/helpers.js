// Vibration patterns
export const vibrate = {
  // Short feedback (button click)
  short: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(30);
    }
  },

  // Medium feedback (action completed)
  medium: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  },

  // Success feedback (double pulse)
  success: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([50, 100, 50]);
    }
  },

  // Error feedback (long pulse)
  error: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(100);
    }
  }
};

// Notification helpers
export const notifications = {
  async requestPermission() {
    if (!('Notification' in window)) {
      return false;
    }
    
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  async send(title, options = {}) {
    if (!('Notification' in window)) {
      return;
    }

    if (Notification.permission === 'granted') {
      new Notification(title, {
        icon: '/icon-192x192.png',
        ...options
      });
    }
  },

  // Check if notifications are supported and permitted
  isSupported() {
    return 'Notification' in window;
  },

  isGranted() {
    return Notification.permission === 'granted';
  }
};

// Date utilities
export const dateUtils = {
  // Calculate days until next watering
  getDaysUntilWater(lastWatered, interval) {
    const last = new Date(lastWatered);
    const next = new Date(last);
    next.setDate(last.getDate() + interval);
    
    const now = new Date();
    const diffTime = next - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  },

  // Format date for display
  formatDate(date, lang = 'zh') {
    const localeMap = { zh: 'zh-CN', en: 'en-US' };
    return new Date(date).toLocaleDateString(localeMap[lang] || 'zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  // Format relative time
  formatRelative(days, lang = 'zh') {
    if (lang === 'en') {
      if (days < 0) return `${Math.abs(days)} days overdue`;
      if (days === 0) return 'Today';
      if (days === 1) return 'Tomorrow';
      return `In ${days} days`;
    }
    if (days < 0) return `逾期 ${Math.abs(days)} 天`;
    if (days === 0) return '今天';
    if (days === 1) return '明天';
    return `${days} 天后`;
  }
};
