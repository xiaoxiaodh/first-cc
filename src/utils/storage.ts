import { Store } from '@tauri-apps/plugin-store'
import type { Settings } from '@/types/settings'

let store: Store | null = null

async function getStore(): Promise<Store> {
  if (!store) {
    store = await Store.load('settings.json')
  }
  return store
}

export async function loadSetting<T>(key: string): Promise<T | null> {
  const s = await getStore()
  const val = await s.get<T>(key)
  return val ?? null
}

export async function saveSetting<T>(key: string, value: T): Promise<void> {
  const s = await getStore()
  await s.set(key, value)
  await s.save()
}

export async function clearSettings(): Promise<void> {
  const s = await getStore()
  await s.clear()
  await s.save()
}

export async function exportAllSettings(): Promise<Settings | null> {
  const s = await getStore()
  return (await s.values()) as unknown as Settings | null
}