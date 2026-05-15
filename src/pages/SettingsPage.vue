<template>
  <div class="space-y-6 max-w-2xl">
    <DurationSetting />
    <SoundSetting />
    <NotificationSetting />
    <ThemeSetting />
    <DataManagement />
  </div>
</template>

<script setup lang="ts">
import DurationSetting from '@/components/settings/DurationSetting.vue'
import SoundSetting from '@/components/settings/SoundSetting.vue'
import NotificationSetting from '@/components/settings/NotificationSetting.vue'
import ThemeSetting from '@/components/settings/ThemeSetting.vue'
import DataManagement from '@/components/settings/DataManagement.vue'
</script>