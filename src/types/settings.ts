export type SoundType = 'cheerful' | 'gentle' | 'standard'
export type ThemeMode = 'dark' | 'light'

export interface Settings {
  workDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number
  soundEnabled: boolean
  soundVolume: number
  soundType: SoundType
  notificationEnabled: boolean
  theme: ThemeMode
}

export const DEFAULT_SETTINGS: Settings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  soundEnabled: true,
  soundVolume: 70,
  soundType: 'standard',
  notificationEnabled: true,
  theme: 'dark',
}