import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { DEFAULT_SETTINGS, type Settings, type SoundType, type ThemeMode } from '@/types/settings'
import { loadSetting, saveSetting, clearSettings } from '@/utils/storage'
import { applyTheme } from '@/utils/theme'

export const useSettingsStore = defineStore('settings', () => {
  const workDuration = ref<number>(DEFAULT_SETTINGS.workDuration)
  const shortBreakDuration = ref<number>(DEFAULT_SETTINGS.shortBreakDuration)
  const longBreakDuration = ref<number>(DEFAULT_SETTINGS.longBreakDuration)
  const longBreakInterval = ref<number>(DEFAULT_SETTINGS.longBreakInterval)
  const soundEnabled = ref<boolean>(DEFAULT_SETTINGS.soundEnabled)
  const soundVolume = ref<number>(DEFAULT_SETTINGS.soundVolume)
  const soundType = ref<SoundType>(DEFAULT_SETTINGS.soundType)
  const notificationEnabled = ref<boolean>(DEFAULT_SETTINGS.notificationEnabled)
  const theme = ref<ThemeMode>(DEFAULT_SETTINGS.theme)

  const loaded = ref(false)

  async function loadSettings() {
    const keys: (keyof Settings)[] = Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]
    for (const key of keys) {
      const val = await loadSetting<Settings[keyof Settings]>(key)
      if (val !== null && val !== undefined) {
        switch (key) {
          case 'workDuration': workDuration.value = val as number; break
          case 'shortBreakDuration': shortBreakDuration.value = val as number; break
          case 'longBreakDuration': longBreakDuration.value = val as number; break
          case 'longBreakInterval': longBreakInterval.value = val as number; break
          case 'soundEnabled': soundEnabled.value = val as boolean; break
          case 'soundVolume': soundVolume.value = val as number; break
          case 'soundType': soundType.value = val as SoundType; break
          case 'notificationEnabled': notificationEnabled.value = val as boolean; break
          case 'theme': theme.value = val as ThemeMode; break
        }
      }
    }
    applyTheme(theme.value)
    loaded.value = true
  }

  function saveAll() {
    saveSetting('workDuration', workDuration.value)
    saveSetting('shortBreakDuration', shortBreakDuration.value)
    saveSetting('longBreakDuration', longBreakDuration.value)
    saveSetting('longBreakInterval', longBreakInterval.value)
    saveSetting('soundEnabled', soundEnabled.value)
    saveSetting('soundVolume', soundVolume.value)
    saveSetting('soundType', soundType.value)
    saveSetting('notificationEnabled', notificationEnabled.value)
    saveSetting('theme', theme.value)
  }

  watch(theme, () => {
    applyTheme(theme.value)
    saveSetting('theme', theme.value)
  })

  async function resetToDefaults() {
    await clearSettings()
    workDuration.value = DEFAULT_SETTINGS.workDuration
    shortBreakDuration.value = DEFAULT_SETTINGS.shortBreakDuration
    longBreakDuration.value = DEFAULT_SETTINGS.longBreakDuration
    longBreakInterval.value = DEFAULT_SETTINGS.longBreakInterval
    soundEnabled.value = DEFAULT_SETTINGS.soundEnabled
    soundVolume.value = DEFAULT_SETTINGS.soundVolume
    soundType.value = DEFAULT_SETTINGS.soundType
    notificationEnabled.value = DEFAULT_SETTINGS.notificationEnabled
    theme.value = DEFAULT_SETTINGS.theme
    applyTheme(theme.value)
    saveAll()
  }

  return {
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    longBreakInterval,
    soundEnabled,
    soundVolume,
    soundType,
    notificationEnabled,
    theme,
    loaded,
    loadSettings,
    saveAll,
    resetToDefaults,
  }
})