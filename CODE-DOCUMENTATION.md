# Plant Care Tracker - 代码详细文档

## 目录

1. [入口文件](#1-入口文件-mainjsx)
2. [根组件](#2-根组件-appjsx)
3. [全局样式](#3-全局样式-indexcss)
4. [数据库层](#4-数据库层-databasejs)
5. [工具函数](#5-工具函数-helpersjs)
6. [多语言系统](#6-多语言系统-languagejsx)
7. [页面组件](#7-页面组件)
8. [UI组件](#8-ui组件)

---

## 1. 入口文件 (main.jsx)

```javascript
// 导入 React 的严格模式组件，用于在开发环境检测潜在问题
import { StrictMode } from 'react'

// 导入 React DOM 的 createRoot 方法，用于创建 React 应用的根节点
import { createRoot } from 'react-dom/client'

// 导入全局样式文件，包含了 Tailwind CSS 和自定义样式
import './index.css'

// 导入根组件 App
import App from './App.jsx'

// 创建根节点并将 App 组件渲染到 DOM 中
// document.getElementById('root') 获取 index.html 中的 <div id="root"></div>
createRoot(document.getElementById('root')).render(
  // StrictMode 启用额外的开发环境检查和警告
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**功能说明：**
- 这是 React 应用的入口点
- `createRoot` 是 React 18 引入的新 API，用于并发渲染
- `StrictMode` 会故意双重调用某些函数来检测副作用问题

---

## 2. 根组件 (App.jsx)

```javascript
// 导入 React 的 useState Hook，用于管理组件状态
import { useState } from 'react';

// 导入页面组件
import { HomePage } from './pages/HomePage';      // 首页：植物列表
import { AddPlantPage } from './pages/AddPlantPage';  // 添加植物页
import { DetailPage } from './pages/DetailPage';    // 植物详情页
import { TestPage } from './pages/TestPage';       // 功能测试页

// 导入语言上下文提供者，用于多语言支持
import { LanguageProvider } from './utils/language';

// App 是根组件，负责整体布局和路由
function App() {
  // currentPage: 当前显示的页面，可选值: 'home', 'add', 'detail', 'test'
  const [currentPage, setCurrentPage] = useState('home');
  
  // selectedPlantId: 当前选中的植物ID，用于详情页显示
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  
  // refreshTrigger: 刷新触发器，每当植物数据更新时+1，强制重新渲染列表
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // navigate 函数用于页面跳转
  // page: 目标页面类型, id: 可选的植物ID
  const navigate = (page, id = null) => {
    setCurrentPage(page);
    setSelectedPlantId(id);
  };

  // refresh 函数用于刷新植物列表数据
  const refresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // 使用 LanguageProvider 包裹应用，提供多语言上下文
  return (
    <LanguageProvider>
      <InnerApp />
    </LanguageProvider>
  );
}

// InnerApp 内部组件，负责实际的页面渲染
function InnerApp() {
  // 状态与 App 中相同
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // 导航函数
  const navigate = (page, id = null) => {
    setCurrentPage(page);
    setSelectedPlantId(id);
  };

  const refresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // 简单的路由切换，根据 currentPage 渲染不同页面
  switch (currentPage) {
    case 'home':
      // 首页：显示植物列表，key={refreshTrigger} 用于数据刷新时重新渲染
      return <HomePage key={refreshTrigger} onNavigate={navigate} />;
    
    case 'add':
      // 添加页：表单提交成功后刷新列表并返回首页
      return (
        <AddPlantPage 
          onNavigate={navigate} 
          onSuccess={() => {
            refresh();
            navigate('home');
          }} 
        />
      );
    
    case 'detail':
      // 详情页：显示特定植物的详细信息
      return (
        <DetailPage 
          plantId={selectedPlantId}
          onNavigate={navigate}
          onUpdate={refresh}
        />
      );
    
    case 'test':
      // 测试页：功能测试页面
      return <TestPage onNavigate={navigate} />;
    
    default:
      // 默认显示首页
      return <HomePage onNavigate={navigate} />;
  }
}

// 导出 App 组件作为默认导出
export default App
```

**设计说明：**
- 使用简单的状态管理实现页面路由，无需额外路由库
- `LanguageProvider` 在外层提供多语言上下文
- `refreshTrigger` 利用 React key 属性实现强制刷新

---

## 3. 全局样式 (index.css)

```css
/* Tailwind CSS 基础指令，生成基础样式 */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 自定义基础样式层 */
@layer base {
  /* body 元素的全局样式 */
  body {
    /* 
     * bg-background: 自定义背景色（在 tailwind.config.js 中定义）
     * text-gray-800: 默认文字颜色
     * antialiased: 字体抗锯齿，使文字更清晰
     */
    @apply bg-background text-gray-800 antialiased;
    
    /* 设置字体栈：优先使用 Inter，其次使用系统 UI 字体 */
    font-family: 'Inter', system-ui, sans-serif;
  }
}

/* 工具类层 */
@layer utilities {
  /* 
   * safe-area-top: iOS 刘海屏/安全区域适配
   * env(safe-area-inset-top): CSS 环境变量，获取 iOS 顶部安全区域
   */
  .safe-area-top {
    padding-top: env(safe-area-inset-top);
  }
  
  /* safe-area-bottom: iOS 底部安全区域适配（home indicator） */
  .safe-area-bottom {
    padding-bottom: env(safe-area-inset-bottom);
  }
}
```

**Tailwind CSS 概念：**
- `@tailwind` 指令在构建时替换为生成的 CSS
- `@layer` 将样式组织成层，便于自定义和覆盖
- `bg-background` 是自定义颜色，在配置文件中定义

---

## 4. 数据库层 (database.js)

```javascript
/* localStorage 的 key 名称常量 */
// 存储植物数组的 key
const PLANTS_KEY = 'plantCare_plants';
// 存储浇水历史记录的 key
const HISTORY_KEY = 'plantCare_waterHistory';
// 植物 ID 自增计数器的 key
const PLANT_COUNTER_KEY = 'plantCare_plantCounter';
// 历史记录 ID 自增计数器的 key
const HISTORY_COUNTER_KEY = 'plantCare_historyCounter';

/* 
 * getNextId - 获取下一个自增 ID
 * @param {string} key - 计数器在 localStorage 中的 key
 * @returns {number} 新的自增 ID
 */
function getNextId(key) {
  // 获取当前值，如果不存在则默认为 '0'，然后 +1
  const id = parseInt(localStorage.getItem(key) || '0') + 1;
  // 存储回 localStorage
  localStorage.setItem(key, id.toString());
  return id;
}

/* 
 * loadFromStorage - 从 localStorage 加载数据
 * @param {string} key - 数据的 key
 * @returns {Array} 解析后的数据数组，失败时返回空数组
 */
function loadFromStorage(key) {
  try {
    // 获取原始 JSON 字符串
    const data = localStorage.getItem(key);
    // 解析为 JavaScript 对象/数组，如果 data 为 null 返回空数组
    return data ? JSON.parse(data) : [];
  } catch {
    // 解析失败时返回空数组
    return [];
  }
}

/* 
 * saveToStorage - 保存数据到 localStorage
 * @param {string} key - 数据的 key
 * @param {any} data - 要存储的数据（会被 JSON.stringify）
 */
function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/* 
 * plantService - 植物数据服务对象
 * 提供所有与植物相关的数据库操作
 */
export const plantService = {
  /* 
   * addPlant - 添加新植物
   * @param {Object} plantData - 植物数据
   * @returns {Object} 添加后的植物对象（含 ID）
   */
  async addPlant(plantData) {
    // 1. 获取所有现有植物
    const plants = loadFromStorage(PLANTS_KEY);
    // 2. 生成新的自增 ID
    const id = getNextId(PLANT_COUNTER_KEY);
    // 3. 创建植物对象，合并数据
    const plant = {
      id,
      ...plantData,
      createdAt: new Date().toISOString()  // ISO 格式的时间字符串
    };
    // 4. 添加到数组并保存
    plants.push(plant);
    saveToStorage(PLANTS_KEY, plants);
    return plant;
  },

  /* 
   * getAllPlants - 获取所有植物
   * @returns {Array} 植物数组
   */
  async getAllPlants() {
    return loadFromStorage(PLANTS_KEY);
  },

  /* 
   * getPlant - 获取单个植物
   * @param {number} id - 植物 ID
   * @returns {Object|null} 植物对象或 null（不存在时）
   */
  async getPlant(id) {
    const plants = loadFromStorage(PLANTS_KEY);
    // find 返回找到的第一个匹配元素，|| null 处理未找到的情况
    return plants.find(p => p.id === id) || null;
  },

  /* 
   * updatePlant - 更新植物信息
   * @param {number} id - 植物 ID
   * @param {Object} updates - 要更新的字段
   * @returns {Object|null} 更新后的植物对象或 null
   */
  async updatePlant(id, updates) {
    const plants = loadFromStorage(PLANTS_KEY);
    // 找到植物的索引
    const index = plants.findIndex(p => p.id === id);
    if (index === -1) return null;  // 未找到
    
    // 合并更新：保留原数据 + 新数据
    plants[index] = { ...plants[index], ...updates };
    saveToStorage(PLANTS_KEY, plants);
    return plants[index];
  },

  /* 
   * deletePlant - 删除植物
   * @param {number} id - 植物 ID
   * 删除时会同时删除该植物的所有浇水历史记录
   */
  async deletePlant(id) {
    // 1. 过滤掉要删除的植物
    const plants = loadFromStorage(PLANTS_KEY);
    const filtered = plants.filter(p => p.id !== id);
    saveToStorage(PLANTS_KEY, filtered);

    // 2. 同时删除关联的浇水记录
    const history = loadFromStorage(HISTORY_KEY);
    const filteredHistory = history.filter(h => h.plantId !== id);
    saveToStorage(HISTORY_KEY, filteredHistory);
  },

  /* 
   * waterPlant - 记录浇水
   * @param {number} id - 植物 ID
   * @param {string} note - 浇水备注（可选）
   * @returns {Object|null} 更新后的植物对象
   */
  async waterPlant(id, note = '') {
    const plants = loadFromStorage(PLANTS_KEY);
    const plantIndex = plants.findIndex(p => p.id === id);
    if (plantIndex === -1) return null;

    // 1. 更新植物的上次浇水时间
    const now = new Date().toISOString();
    plants[plantIndex].lastWatered = now;
    saveToStorage(PLANTS_KEY, plants);

    // 2. 添加浇水历史记录
    const history = loadFromStorage(HISTORY_KEY);
    const historyId = getNextId(HISTORY_COUNTER_KEY);
    history.push({
      id: historyId,
      plantId: id,
      wateredAt: now,
      note: note.trim()  // 去除首尾空白
    });
    saveToStorage(HISTORY_KEY, history);

    return plants[plantIndex];
  },

  /* 
   * getWaterHistory - 获取植物的浇水历史
   * @param {number} plantId - 植物 ID
   * @returns {Array} 浇水历史数组，按时间倒序排列
   */
  async getWaterHistory(plantId) {
    const history = loadFromStorage(HISTORY_KEY);
    // 1. 过滤出该植物的记录
    // 2. 按浇水时间倒序排序（最新的在前）
    return history
      .filter(h => h.plantId === plantId)
      .sort((a, b) => new Date(b.wateredAt) - new Date(a.wateredAt));
  }
};

/* 
 * clearAllData - 清除所有数据（主要用于测试）
 */
export function clearAllData() {
  localStorage.removeItem(PLANTS_KEY);
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(PLANT_COUNTER_KEY);
  localStorage.removeItem(HISTORY_COUNTER_KEY);
}
```

**localStorage 限制：**
- 约 5MB 存储空间
- 仅存储字符串，需要 JSON 序列化/反序列化
- 同步操作，可能阻塞主线程
- 适合存储中小规模数据

---

## 5. 工具函数 (helpers.js)

### 5.1 震动反馈 (vibrate)

```javascript
/* 
 * vibrate - 震动反馈对象
 * 使用 Web Vibration API 提供触觉反馈
 * iOS Safari PWA 模式下可能不支持
 */
export const vibrate = {
  /* 
   * short - 短震动（30ms），用于按钮点击反馈
   */
  short: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(30);
    }
  },

  /* 
   * medium - 中等震动（50ms），用于操作完成反馈
   */
  medium: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  },

  /* 
   * success - 成功震动模式：50ms-100ms-50ms（双脉冲）
   */
  success: () => {
    if ('vibrate' in navigator) {
      // 数组形式表示震动-暂停-震动的模式
      navigator.vibrate([50, 100, 50]);
    }
  },

  /* 
   * error - 错误震动（100ms长震动）
   */
  error: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(100);
    }
  }
};
```

### 5.2 通知 (notifications)

```javascript
/* 
 * notifications - 通知辅助对象
 * 使用 Web Notification API 发送系统通知
 */
export const notifications = {
  /* 
   * requestPermission - 请求通知权限
   * @returns {boolean} 是否获得授权
   */
  async requestPermission() {
    // 检查浏览器是否支持通知
    if (!('Notification' in window)) {
      return false;
    }
    
    // 请求用户授权
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  /* 
   * send - 发送通知
   * @param {string} title - 通知标题
   * @param {Object} options - 通知选项（body, tag, icon 等）
   */
  async send(title, options = {}) {
    if (!('Notification' in window)) {
      return;
    }

    // 仅在已授权时发送
    if (Notification.permission === 'granted') {
      // 创建并显示通知
      new Notification(title, {
        icon: '/icon-192x192.png',  // 通知图标
        ...options  // 合并其他选项（如 body, tag）
      });
    }
  },

  /* 
   * isSupported - 检查是否支持通知
   * @returns {boolean}
   */
  isSupported() {
    return 'Notification' in window;
  },

  /* 
   * isGranted - 检查是否已授权
   * @returns {boolean}
   */
  isGranted() {
    return Notification.permission === 'granted';
  }
};
```

### 5.3 日期工具 (dateUtils)

```javascript
/* 
 * dateUtils - 日期处理工具对象
 */
export const dateUtils = {
  /* 
   * getDaysUntilWater - 计算距离下次浇水的天数
   * @param {string|Date} lastWatered - 上次浇水时间
   * @param {number} interval - 浇水周期（天）
   * @returns {number} 距离下次浇水的天数（负数表示已逾期）
   * 
   * 示例：
   * - 返回 -3 表示已逾期 3 天
   * - 返回 0 表示今天需要浇水
   * - 返回 2 表示 2 天后需要浇水
   */
  getDaysUntilWater(lastWatered, interval) {
    // 1. 解析上次浇水时间
    const last = new Date(lastWatered);
    // 2. 计算下次浇水时间 = 上次时间 + 周期天数
    const next = new Date(last);
    next.setDate(last.getDate() + interval);
    
    // 3. 计算差值
    const now = new Date();
    const diffTime = next - now;  // 毫秒差值
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));  // 转换为天数，向上取整
    
    return diffDays;
  },

  /* 
   * formatDate - 格式化日期显示
   * @param {string|Date} date - 要格式化的日期
   * @returns {string} 格式化的日期字符串，如 "2024年1月15日"
   */
  formatDate(date) {
    return new Date(date).toLocaleDateString('zh-CN', {
      year: 'numeric',  // 四位年份
      month: 'short',   // 短月份名（如 "1月"）
      day: 'numeric'    // 数字日期
    });
  },

  /* 
   * formatRelative - 格式化相对时间
   * @param {number} days - 天数（负数表示逾期）
   * @returns {string} 相对时间描述
   * 
   * 示例：
   * - -3 → "逾期 3 天"
   * - 0 → "今天"
   * - 1 → "明天"
   * - 5 → "5 天后"
   */
  formatRelative(days) {
    if (days < 0) return `逾期 ${Math.abs(days)} 天`;
    if (days === 0) return '今天';
    if (days === 1) return '明天';
    return `${days} 天后`;
  }
};
```

---

## 6. 多语言系统 (language.jsx)

```javascript
/* 
 * 导入 React 的 Context API
 * createContext: 创建 React 上下文
 * useContext: 在组件中使用上下文
 * useState: 状态管理
 * useEffect: 副作用处理
 */
import { createContext, useContext, useState, useEffect } from 'react';

/* 
 * translations - 翻译字典
 * 结构：{ 语言代码: { 键: 翻译文本 } }
 * 支持参数插值：{count}、{name} 等
 */
const translations = {
  // 中文翻译
  zh: {
    // 首页
    myPlants: '我的植物',
    totalPlants: '共 {count} 株植物',
    startJourney: '开始您的植物之旅',
    addPlant: '添加植物',
    // ... 更多翻译
  },
  
  // 英文翻译
  en: {
    myPlants: 'My Plants',
    totalPlants: '{count} plants',
    startJourney: 'Start your plant journey',
    addPlant: 'Add Plant',
    // ... 更多翻译
  }
};

/* 
 * LanguageContext - React 上下文
 * 用于在组件树中传递语言状态和翻译函数
 */
const LanguageContext = createContext();

/* 
 * LanguageProvider - 语言上下文提供者组件
 * @param {React.ReactNode} children - 子组件
 * 
 * 功能：
 * 1. 从 localStorage 读取保存的语言设置
 * 2. 提供切换语言的函数
 * 3. 提供翻译函数 t()
 */
export function LanguageProvider({ children }) {
  // lang: 当前语言，默认为 'zh'（中文）
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('plantCare_lang') || 'zh';
  });

  // 当语言改变时，保存到 localStorage
  useEffect(() => {
    localStorage.setItem('plantCare_lang', lang);
  }, [lang]);

  /* 
   * t - 翻译函数
   * @param {string} key - 翻译键
   * @param {Object} params - 替换参数，如 { count: 5 }
   * @returns {string} 翻译后的文本
   * 
   * 示例：
   * t('totalPlants', { count: 3 }) → "共 3 株植物"
   */
  const t = (key, params = {}) => {
    // 获取当前语言的翻译文本，未找到则返回键名
    const text = translations[lang][key] || key;
    // 替换 {param} 形式的占位符
    return text.replace(/\{(\w+)\}/g, (_, k) => params[k] || '');
  };

  /* 
   * toggleLang - 切换语言
   * 在中文和英文之间切换
   */
  const toggleLang = () => {
    setLang(prev => prev === 'zh' ? 'en' : 'zh');
  };

  // 提供上下文值
  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

/* 
 * useLanguage - 使用语言上下文的 Hook
 * @returns {{ lang, t, toggleLang }}
 * 
 * 用法：
 * const { t, toggleLang, lang } = useLanguage();
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
```

---

## 7. 页面组件

### 7.1 首页 (HomePage.jsx)

```javascript
import { useState, useEffect } from 'react';
import { Plus, Bell, Settings, Globe } from 'lucide-react';
import { PlantCard } from '../components/PlantCard';
import { EmptyState } from '../components/EmptyState';
import { plantService } from '../db/database';
import { notifications, vibrate, dateUtils } from '../utils/helpers';
import { useLanguage } from '../utils/language';

/* 
 * HomePage - 首页组件
 * 显示植物列表，提供添加、导航、通知权限管理等功能
 */
export function HomePage({ onNavigate }) {
  // plants: 植物数组
  const [plants, setPlants] = useState([]);
  // loading: 是否正在加载数据
  const [loading, setLoading] = useState(true);
  // notifEnabled: 通知是否已启用
  const [notifEnabled, setNotifEnabled] = useState(false);
  // 从语言上下文获取翻译函数和切换函数
  const { t, toggleLang, lang } = useLanguage();

  // 组件挂载时加载数据和检查通知状态
  useEffect(() => {
    loadPlants();
    checkNotifications();
  }, []);

  // 当植物数据加载完成且数量 > 0 时，检查是否需要发送浇水提醒
  useEffect(() => {
    if (plants.length > 0 && !loading) {
      checkAndNotify();
    }
  }, [plants, loading]);

  /* loadPlants - 从数据库加载所有植物 */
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

  /* checkNotifications - 检查通知权限状态 */
  const checkNotifications = async () => {
    if (notifications.isSupported() && notifications.isGranted()) {
      setNotifEnabled(true);
    }
  };

  /* enableNotifications - 请求通知权限 */
  const enableNotifications = async () => {
    const granted = await notifications.requestPermission();
    setNotifEnabled(granted);
    if (granted) {
      vibrate.success();
    }
  };

  /* 
   * checkAndNotify - 检查并发送浇水提醒通知
   * 遍历所有植物，计算是否需要浇水
   */
  const checkAndNotify = async () => {
    if (!notifications.isGranted()) return;

    const plantsNeedingWater = [];

    // 找出所有需要浇水的植物
    for (const plant of plants) {
      const daysUntil = dateUtils.getDaysUntilWater(plant.lastWatered, plant.waterInterval);
      if (daysUntil <= 0) {
        plantsNeedingWater.push(plant.name);
      }
    }

    // 如果有需要浇水的植物，发送通知
    if (plantsNeedingWater.length > 0) {
      const names = plantsNeedingWater.slice(0, 3).join('、');  // 最多显示3个
      const suffix = plantsNeedingWater.length > 3 
        ? `等${plantsNeedingWater.length}株植物` 
        : names;
      notifications.send(t('waterReminder'), {
        body: `${t('todayNeedsWater', { count: plantsNeedingWater.length })} - ${suffix}`,
        tag: 'daily-reminder'  // 相同 tag 的通知会被替换
      });
    }
  };

  // 渲染...
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header - 顶部导航栏 */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-gray-100 safe-area-top">
        <div className="px-4 py-4 flex items-center justify-between">
          <div>
            {/* 标题，使用翻译 */}
            <h1 className="text-2xl font-bold text-gray-800">{t('myPlants')}</h1>
            {/* 副标题，显示植物数量 */}
            <p className="text-sm text-gray-500">
              {plants.length > 0 
                ? t('totalPlants', { count: plants.length }) 
                : t('startJourney')}
            </p>
          </div>
          
          <div className="flex gap-2">
            {/* 语言切换按钮 */}
            <button
              onClick={toggleLang}
              className="p-2 text-gray-400 hover:text-primary-500 transition-colors"
              title={lang === 'zh' ? 'Switch to English' : '切换到中文'}
            >
              <Globe size={24} />
            </button>
            
            {/* 通知权限按钮（仅在未启用时显示） */}
            {notifications.isSupported() && !notifEnabled && (
              <button
                onClick={enableNotifications}
                className="p-2 text-gray-400 hover:text-primary-500 transition-colors"
                title="开启提醒"
              >
                <Bell size={24} />
              </button>
            )}
            
            {/* 设置按钮 */}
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

      {/* Content - 主内容区 */}
      <main className="px-4 pt-4">
        {loading ? (
          /* 加载中状态 - 显示旋转动画 */
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : plants.length === 0 ? (
          /* 空状态 - 无植物时显示 */
          <EmptyState onAddClick={() => {
            vibrate.medium();
            onNavigate('add');
          }} />
        ) : (
          /* 植物列表 - 网格布局 */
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

      {/* Floating Add Button - 浮动添加按钮 */}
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
```

### 7.2 详情页 (DetailPage.jsx)

```javascript
/* 
 * DetailPage - 植物详情页
 * 显示植物完整信息和操作按钮
 */
export function DetailPage({ plantId, onNavigate, onUpdate }) {
  const [plant, setPlant] = useState(null);           // 植物数据
  const [history, setHistory] = useState([]);       // 浇水历史
  const [loading, setLoading] = useState(true);      // 加载状态
  const [isEditing, setIsEditing] = useState(false); // 是否编辑模式
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);  // 显示删除确认
  const [showWaterDialog, setShowWaterDialog] = useState(false);       // 显示浇水对话框
  const { t } = useLanguage();

  // 加载植物数据和历史
  useEffect(() => {
    loadPlant();
  }, [plantId]);

  const loadPlant = async () => {
    try {
      // 并行加载植物详情和浇水历史
      const [plantData, historyData] = await Promise.all([
        plantService.getPlant(plantId),
        plantService.getWaterHistory(plantId)
      ]);
      
      if (!plantData) {
        // 植物不存在，跳转回首页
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

  /* handleWater - 处理浇水操作 */
  const handleWater = async (note = '') => {
    try {
      // 1. 更新数据库
      const updated = await plantService.waterPlant(plantId, note);
      setPlant(updated);
      
      // 2. 重新加载历史
      const historyData = await plantService.getWaterHistory(plantId);
      setHistory(historyData);
      
      // 3. 发送通知
      if (notifications.isGranted()) {
        notifications.send(t('waterComplete'), {
          body: `${plant.name} ${t('wateredSuccess')}`
        });
      }
      
      // 4. 通知父组件刷新
      onUpdate();
    } catch (error) {
      console.error('Failed to water plant:', error);
    }
  };

  /* handleEdit - 处理编辑保存 */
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

  /* handleDelete - 处理删除 */
  const handleDelete = async () => {
    try {
      await plantService.deletePlant(plantId);
      vibrate.success();
      onNavigate('home');
    } catch (error) {
      console.error('Failed to delete plant:', error);
    }
  };

  // 加载中状态
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!plant) return null;

  // 编辑模式 - 显示表单
  if (isEditing) {
    return (
      <div className="min-h-screen bg-background">
        <header>...导航栏，含返回按钮...</header>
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

  // 详情模式 - 显示信息
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header - 含返回、编辑、删除按钮 */}
      <header>...</header>

      {/* Plant Image - 植物图片 */}
      <div className="w-full h-64 bg-gray-100">
        {plant.image ? (
          <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-50">
            <Droplets className="text-primary-300" size={64} />
          </div>
        )}
      </div>

      {/* Info - 信息区域 */}
      <main className="px-4 py-6 space-y-6">
        {/* Basic Info - 基本信息 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2>{t('basicInfo')}</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">{t('species')}</span>
              <span>{plant.species || t('notSet')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{t('waterInterval')}</span>
              <span>{t('everyDays', { count: plant.waterInterval })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{t('lastWatered')}</span>
              <span>{dateUtils.formatDate(plant.lastWatered)}</span>
            </div>
          </div>
        </div>

        {/* Location Map - 位置地图（如果有） */}
        {plant.location && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h2><MapPin /> {t('location')}</h2>
            {/* OpenStreetMap iframe */}
            <iframe src={`https://www.openstreetmap.org/export/embed.html?bbox=${plant.location.lng - 0.005},${plant.location.lat - 0.005},${plant.location.lng + 0.005},${plant.location.lat + 0.005}&layer=mapnik&marker=${plant.location.lat},${plant.location.lng}`} />
          </div>
        )}

        {/* Countdown - 浇水倒计时 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <Countdown lastWatered={plant.lastWatered} interval={plant.waterInterval} />
        </div>

        {/* Water History - 浇水历史 */}
        {history.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h2><Calendar /> {t('wateringHistory')}</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {history.slice(0, 10).map((record, index) => (
                <div key={record.id}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                    <span>{dateUtils.formatDate(record.wateredAt)}</span>
                    {index === 0 && <span className="text-xs bg-primary-100">{t('recent')}</span>}
                  </div>
                  {record.note && <p className="ml-4 text-xs text-gray-500">{record.note}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Water Button - 浇水按钮（固定在底部） */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <div className="max-w-md mx-auto flex justify-center">
          <WaterButton onWater={() => setShowWaterDialog(true)} />
        </div>
      </div>

      {/* Water Dialog - 浇水对话框 */}
      <WaterDialog
        isOpen={showWaterDialog}
        plantName={plant.name}
        onConfirm={(note) => {
          setShowWaterDialog(false);
          handleWater(note);
        }}
        onCancel={() => setShowWaterDialog(false)}
      />

      {/* Delete Confirmation - 删除确认对话框 */}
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
```

---

## 8. UI组件

### 8.1 PlantCard (植物卡片)

```javascript
/* 
 * PlantCard - 植物卡片组件
 * 在列表中显示单个植物的缩略信息
 */
export function PlantCard({ plant, onClick }) {
  // 计算距离下次浇水的天数
  const daysUntil = dateUtils.getDaysUntilWater(plant.lastWatered, plant.waterInterval);
  // 是否已逾期
  const isOverdue = daysUntil < 0;
  // 是否即将到期（1天内）
  const isDueSoon = daysUntil >= 0 && daysUntil <= 1;
  const { t } = useLanguage();

  // 获取状态显示文本
  const getStatusText = () => {
    if (daysUntil < 0) return t('overdueDays', { days: Math.abs(daysUntil) });
    if (daysUntil === 0) return t('today');
    return t('daysLater', { days: daysUntil });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer transform transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Image - 图片区域 */}
      <div className="relative h-32 bg-gray-100">
        {plant.image ? (
          <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-50">
            <Droplets className="text-primary-300" size={40} />
          </div>
        )}
        
        {/* Status Badge - 状态标签（右上角） */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
          isOverdue 
            ? 'bg-red-100 text-red-700' 
            : isDueSoon 
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
        }`}>
          {getStatusText()}
        </div>
      </div>

      {/* Content - 内容区域 */}
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 truncate">{plant.name}</h3>
        <p className="text-sm text-gray-500 truncate">{plant.species || t('notSet')}</p>
        
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
          <Clock size={12} />
          <span>{t('everyDays', { count: plant.waterInterval })}</span>
        </div>
      </div>
    </div>
  );
}
```

### 8.2 Countdown (倒计时)

```javascript
/* 
 * Countdown - 浇水倒计时组件
 * 显示距离下次浇水的时间，支持自动更新
 */
export function Countdown({ lastWatered, interval }) {
  const [daysUntil, setDaysUntil] = useState(0);
  const { t } = useLanguage();

  // 计算并每秒更新一次倒计时
  useEffect(() => {
    const calculate = () => {
      const days = dateUtils.getDaysUntilWater(lastWatered, interval);
      setDaysUntil(days);
    };

    calculate();
    // 每分钟更新一次
    const timer = setInterval(calculate, 60000);

    return () => clearInterval(timer);
  }, [lastWatered, interval]);

  // 根据状态判断颜色
  const isOverdue = daysUntil < 0;
  const isDueSoon = daysUntil >= 0 && daysUntil <= 1;

  // 获取显示文本
  const getDisplayText = () => {
    if (daysUntil < 0) return t('overdueDays', { days: Math.abs(daysUntil) });
    if (daysUntil === 0) return t('today');
    return t('daysLater', { days: daysUntil });
  };

  return (
    <div className="text-center">
      {/* 倒计时数字，根据状态显示不同颜色 */}
      <div className={`text-4xl font-bold ${
        isOverdue 
          ? 'text-red-500' 
          : isDueSoon 
            ? 'text-yellow-500'
            : 'text-primary-500'
      }`}>
        {getDisplayText()}
      </div>
      {/* 副标题 */}
      <div className="text-sm text-gray-500 mt-1">
        {t('needsWatering')}
      </div>
    </div>
  );
}
```

### 8.3 WaterDialog (浇水对话框)

```javascript
/* 
 * WaterDialog - 浇水记录对话框
 * 允许用户选择植物状态和添加备注
 */
const QUICK_STATUS_KEYS = ['healthy', 'normal', 'thirsty', 'sick'];

export function WaterDialog({ isOpen, plantName, onConfirm, onCancel }) {
  const [note, setNote] = useState('');           // 备注文本
  const [selectedStatus, setSelectedStatus] = useState('');  // 选中的状态
  const { t } = useLanguage();

  if (!isOpen) return null;

  // 确认浇水
  const handleConfirm = () => {
    vibrate.success();
    // 组合备注：状态 + 用户输入
    const finalNote = selectedStatus 
      ? `${selectedStatus}${note ? ' - ' + note : ''}`
      : note;
    onConfirm(finalNote);
    // 重置表单
    setNote('');
    setSelectedStatus('');
  };

  // 取消
  const handleCancel = () => {
    vibrate.short();
    onCancel();
    setNote('');
    setSelectedStatus('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary-100 rounded-full">
            <Droplets className="text-primary-500" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{t('recordWatering')}</h3>
            <p className="text-sm text-gray-500">{plantName}</p>
          </div>
        </div>

        {/* Status Selection - 状态选择 */}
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
                className={`px-3 py-1.5 text-sm rounded-full border transition-all ${
                  selectedStatus === t(key) 
                    ? getStatusColor(key)  // 选中状态的颜色
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {t(key)}
              </button>
            ))}
          </div>
        </div>

        {/* Note Input - 备注输入 */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('note')}
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('pleaseEnterNote')}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
          />
        </div>

        {/* Action Buttons - 操作按钮 */}
        <div className="flex gap-3">
          <button onClick={handleCancel} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50">
            {t('recordLater')}
          </button>
          <button onClick={handleConfirm} className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
            <Sparkles size={18} />
            {t('completeWatering')}
          </button>
        </div>
      </div>
    </div>
  );
}

// 状态颜色映射
function getStatusColor(key) {
  const colors = {
    healthy: 'bg-green-100 text-green-700 border-green-200 border-2',
    normal: 'bg-yellow-100 text-yellow-700 border-yellow-200 border-2',
    thirsty: 'bg-orange-100 text-orange-700 border-orange-200 border-2',
    sick: 'bg-red-100 text-red-700 border-red-200 border-2'
  };
  return colors[key] || '';
}
```

### 8.4 CameraCapture (拍照组件)

```javascript
/* 
 * CameraCapture - 拍照/选择图片组件
 * 支持相机拍照和相册选择
 */
export function CameraCapture({ onCapture, currentImage }) {
  // preview: 图片预览（base64格式）
  const [preview, setPreview] = useState(currentImage || null);
  // fileInputRef: 文件输入元素的引用
  const fileInputRef = useRef(null);
  const { t } = useLanguage();

  // 处理文件选择
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setPreview(base64);
        onCapture(base64);  // 回调通知父组件
      };
      reader.readAsDataURL(file);  // 读取为 base64
    }
  };

  // 移除图片
  const handleRemove = () => {
    setPreview(null);
    onCapture(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {t('plantPhoto') || 'Plant Photo'}
      </label>
      
      {preview ? (
        /* 已上传图片 - 显示预览和删除按钮 */
        <div className="relative">
          <img src={preview} alt="Plant preview" className="w-full h-48 object-cover rounded-lg" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        /* 未上传 - 显示拍照和选择按钮 */
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50"
          >
            <Camera className="text-gray-400" size={24} />
            <span className="text-sm text-gray-600">{t('takePhoto') || 'Take Photo'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50"
          >
            <ImagePlus className="text-gray-400" size={24} />
            <span className="text-sm text-gray-600">{t('chooseFromGallery') || 'Choose from Gallery'}</span>
          </button>
        </div>
      )}
      
      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"  // 优先使用后置摄像头
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
```

---

## 附录：数据结构

### 植物对象 (Plant)

```javascript
{
  id: 1,                      // 唯一标识符（自增）
  name: "绿萝",               // 植物名称（必填）
  species: "天南星科",         // 植物种类（可选）
  waterInterval: 7,            // 浇水周期（天）
  lastWatered: "2024-01-15",  // 上次浇水时间（ISO格式）
  image: "data:image/...",    // Base64编码的图片（可选）
  location: {                 // GPS位置（可选）
    lat: 39.9042,            // 纬度
    lng: 116.4074             // 经度
  },
  createdAt: "2024-01-01"     // 创建时间（ISO格式）
}
```

### 浇水记录对象 (WaterHistory)

```javascript
{
  id: 1,                      // 唯一标识符
  plantId: 1,                 // 关联的植物ID
  wateredAt: "2024-01-15",     // 浇水时间
  note: "健康 - 叶子很绿"      // 备注（可选）
}
```
