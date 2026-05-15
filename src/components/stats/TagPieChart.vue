<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">标签分布</h3>
    <VChart :option="chartOption" autoresize class="w-full h-64" />
  </BaseCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import BaseCard from '@/components/ui/BaseCard.vue'
import type { TagDistribution } from '@/types/stats'

use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: TagDistribution[]
}>()

const chartOption = computed(() => ({
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    data: props.data.map(d => ({
      name: d.tagName,
      value: d.minutes,
      itemStyle: { color: d.tagColor },
    })),
    label: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
    emphasis: {
      itemStyle: {
        shadowBlur: 10,
        shadowOffsetX: 0,
        shadowColor: 'rgba(0, 0, 0, 0.5)',
      },
    },
  }],
  tooltip: {
    trigger: 'item',
    backgroundColor: '#1c1c1e',
    borderColor: '#3a3a3c',
    textStyle: { color: '#fff', fontSize: 12 },
    formatter: '{b}: {c} 分钟 ({d}%)',
  },
  legend: { bottom: 0, textStyle: { color: 'rgba(255,255,255,0.5)', fontSize: 11 } },
}))
</script>