# Plant Care Tracker - 植物养护日记

一款专为植物爱好者设计的移动端 Web 应用（PWA），帮助用户记录和管理家中植物的生长状态。

## 功能特点

| 功能 | 描述 |
|------|------|
| 🌱 植物管理 | 添加、编辑、删除植物记录 |
| 💧 浇水追踪 | 记录浇水时间，显示下次浇水倒计时 |
| 📝 状态备注 | 浇水时记录植物状态（健康/一般/欠水/生病）及备注 |
| 📍 GPS定位 | 记录植物位置，显示 OpenStreetMap 地图 |
| 📷 拍照功能 | 使用相机 API 或相册选择植物照片 |
| 📳 震动反馈 | 使用 Vibration API 提供触觉反馈 |
| 🔔 通知提醒 | 打开App时自动检测并发送浇水提醒 |
| 🌐 中英切换 | 支持简体中文和英文界面 |
| 📱 PWA 支持 | 可安装为原生应用，支持离线访问 |
| 💾 本地存储 | 使用 localStorage 存储数据 |

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 |
| 构建 | Vite 5 |
| 样式 | Tailwind CSS 3 |
| 图标 | Lucide React |
| 日期 | date-fns |
| PWA | vite-plugin-pwa |
| 存储 | localStorage |

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173`

### 生产构建

```bash
npm run build
```

### 预览构建

```bash
npm run preview
```

## 项目结构

```
src/
├── main.jsx              # 应用入口
├── App.jsx              # 根组件 + 路由
├── index.css             # 全局样式
├── db/
│   └── database.js       # localStorage 数据层
├── utils/
│   ├── helpers.js        # 工具函数（震动、通知、日期）
│   └── language.jsx      # 多语言上下文
├── pages/
│   ├── HomePage.jsx      # 首页（植物列表）
│   ├── AddPlantPage.jsx  # 添加植物页
│   ├── DetailPage.jsx   # 植物详情页
│   └── TestPage.jsx      # 功能测试页
└── components/
    ├── PlantCard.jsx     # 植物卡片组件
    ├── EmptyState.jsx    # 空状态组件
    ├── PlantForm.jsx     # 植物表单组件
    ├── WaterButton.jsx    # 浇水按钮组件
    ├── WaterDialog.jsx    # 浇水记录对话框
    ├── Countdown.jsx     # 浇水倒计时组件
    ├── ConfirmDialog.jsx  # 确认对话框
    └── CameraCapture.jsx # 拍照组件
```

## 数据存储

应用使用 localStorage 存储以下数据：

| Key | 描述 |
|-----|------|
| `plantCare_plants` | 植物数据数组 |
| `plantCare_waterHistory` | 浇水记录数组 |
| `plantCare_plantCounter` | 植物ID自增计数器 |
| `plantCare_historyCounter` | 历史记录ID计数器 |
| `plantCare_lang` | 语言设置 (zh/en) |

### 植物数据结构

```javascript
{
  id: 1,                    // 唯一ID
  name: "绿萝",             // 植物名称
  species: "天南星科",        // 植物种类（可选）
  waterInterval: 7,           // 浇水周期（天）
  lastWatered: "2024-01-15", // 上次浇水时间
  image: "data:image/...",    // Base64 图片（可选）
  location: {                // GPS 位置（可选）
    lat: 39.9042,
    lng: 116.4074
  },
  createdAt: "2024-01-01"   // 创建时间
}
```

### 浇水记录结构

```javascript
{
  id: 1,                    // 唯一ID
  plantId: 1,               // 关联的植物ID
  wateredAt: "2024-01-15",   // 浇水时间
  note: "健康 - 叶子很绿"     // 备注（可选）
}
```

## PWA 安装

1. 在浏览器中打开应用
2. Chrome: 点击地址栏右侧安装图标，或右上角菜单 → "安装"
3. Safari on iOS: 分享按钮 → "添加到主屏幕"

## 通知权限

应用使用 Web Notification API 发送浇水提醒。

- 首次使用时浏览器会请求通知权限
- 可在系统设置中管理通知权限
- 仅在打开应用时检测并发送通知

## 中英切换

- 点击首页右上角 🌍 图标切换语言
- 语言设置保存在 localStorage，刷新后保持

## 开发说明

### 添加新组件

1. 在 `src/components/` 创建组件文件
2. 使用 `useLanguage()` hook 获取翻译函数
3. 导出组件并在页面中使用

### 添加新翻译

在 `src/utils/language.jsx` 的 `translations` 对象中添加：

```javascript
zh: { myKey: '中文文本' },
en: { myKey: 'English text' }
```

## 课程信息

COMP10013 - Dynamic Web Technologies
