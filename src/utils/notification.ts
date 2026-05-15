import { getName } from '@tauri-apps/api/app'
import { sendNotification, requestPermission } from '@tauri-apps/plugin-notification'
import type { TimerMode } from '@/types/timer'

export async function notifyPomodoroComplete(mode: TimerMode): Promise<void> {
  try {
    const permission = await requestPermission()
    if (permission !== 'granted') return

    const appName = await getName()

    if (mode === 'work') {
      await sendNotification({
        title: '番茄完成！',
        body: '专注时段结束，休息一下吧',
      })
    } else {
      await sendNotification({
        title: `${appName} - 休息结束！`,
        body: '休息结束，继续专注',
      })
    }
  } catch (e) {
    console.error('Notification failed:', e)
  }
}