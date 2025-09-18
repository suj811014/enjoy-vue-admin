<template>
  <div class="w-full h-[300px]">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const chartData = {
  labels: ['Lens', 'Spacer', 'IR Filter', 'Soma', 'Retainer', 'Connector', '電容/電阻'],
  datasets: [
    {
      label: 'Purchase Volume (Hundreds of Pieces)',
      data: [120, 90, 150, 80, 78, 100, 200],
      backgroundColor: [
        '#3b82f6',
        '#f59e0b',
        '#10b981',
        '#8b5cf6',
        '#ef4444',
        '#14b8a6',
        '#f97316'
      ],
      borderRadius: 4
    }
  ]
}

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    // title: {
    //   display: true,
    //   text: '各品項購買量統計'
    // }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 20
      }
    }
  }
}
</script>
