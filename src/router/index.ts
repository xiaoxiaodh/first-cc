import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/timer'
  },
  {
    path: '/timer',
    name: 'Timer',
    component: () => import('@/pages/TimerPage.vue'),
    meta: { title: '番茄计时', icon: 'Timer' }
  },
  {
    path: '/tasks',
    name: 'Tasks',
    component: () => import('@/pages/TaskListPage.vue'),
    meta: { title: '任务列表', icon: 'ListTodo' }
  },
  {
    path: '/stats',
    name: 'Statistics',
    component: () => import('@/pages/StatisticsPage.vue'),
    meta: { title: '数据统计', icon: 'BarChart3' }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/pages/SettingsPage.vue'),
    meta: { title: '设置', icon: 'Settings' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router