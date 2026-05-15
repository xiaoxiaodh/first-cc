<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">本周番茄</h3>
    <VChart :option="chartOption" autoresize class="w-full h-64" />
  </BaseCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import BaseCard from '@/components/ui/BaseCard.vue'
import type { WeeklyData } from '@/types/stats'

use([BarChart, GridComponent, TooltipComponent, CanvasRenderer])

const props = defineProps<{
  data: WeeklyData[]
}>()

const chartOption = computed(() => ({
  xAxis: {
    type: 'category',
    data: props.data.map(d => d.day),
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    axisLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 11 },
    axisTick: { show: false },
  },
  yAxis: {
    type: 'value',
    axisLine: { show: false },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    axisLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10 },
  },
  series: [{
    type: 'bar',
    data: props.data.map((d, i) => ({
      value: d.count,
      itemStyle: {
        color: i === props.data.length - 1 ? '#e74c3c' : 'rgba(231,76,60,0.4)',
        borderRadius: [4, 4, 0, 0],
      },
    })),
    barWidth: '40%',
  }],
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#1c1c1e',
    borderColor: '#3a3a3c',
    textStyle: { color: '#fff', fontSize: 12 },
    formatter: '{b}: {c} 个',
  },
  grid: { left: '10%', right: '5%', top: '5%', bottom: '15%' },
}))
</script>