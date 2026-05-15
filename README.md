# 番茄钟 - Pomodoro Timer

一个基于 Tauri + Vue 3 的桌面番茄钟应用，采用苹果风格设计。

## 功能特性

- **计时器页面**：圆形进度条计时器，支持专注/短休息/长休息三种模式
- **任务列表**：任务 CRUD、标签管理、搜索筛选、排序
- **数据统计**：今日统计、周视图柱状图、标签分布饼图、专注记录时间线
- **设置页面**：时长配置、声音通知、主题切换、数据管理

## 技术栈

### 前端
- Vue 3 + TypeScript
- Vite 5
- Tailwind CSS 3
- Pinia 状态管理
- Vue Router 4
- ECharts 5 图表
- Headless UI Vue
- Lucide 图标

### 后端/本地存储
- Tauri 2.x 桌面框架
- SQLite 本地数据库
- Tauri Store 键值存储
- Tauri Notification 系统通知

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run tauri dev

# 构建生产版本
npm run tauri build
```

## 项目结构

```
src/
├── components/         # Vue 组件
│   ├── layout/        # 布局组件
│   ├── ui/            # 基础 UI 组件
│   ├── timer/         # 计时器组件
│   ├── task/          # 任务组件
│   ├── stats/         # 统计组件
│   └── settings/      # 设置组件
├── pages/             # 页面组件
├── stores/            # Pinia 状态管理
├── database/          # SQLite 数据库操作
├── types/             # TypeScript 类型定义
├── utils/             # 工具函数
└── composables/       # 组合式函数
```

## 数据库表

- `tags`: 标签表（id, name, color, created_at）
- `tasks`: 任务表（id, title, description, tag_id, priority, due_date, completed, pomodoros）
- `pomodoro_records`: 番茄记录表（id, task_id, mode, duration, completed_at）

## 许可证

MIT