<script setup lang="ts">
import { computed, ref } from 'vue'
import { logs } from '../../data/log'

const isDesc = ref(true)

const years = computed(() => {
  const uniqueYears = Array.from(new Set(logs.map(item => item.year)))
  return uniqueYears.sort((a, b) => (isDesc.value ? b - a : a - b))
})

const getLogsByYear = (year: number) => {
  return logs
    .filter(item => item.year === year)
    .sort((a, b) => (isDesc.value ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))
}
</script>

<template>
  <div class="log-stream">
    <p>
      Order :
      <a href="#" @click.prevent="isDesc = true" :style="{ fontWeight: isDesc ? 'bold' : 'normal' }">Newest</a> |
      <a href="#" @click.prevent="isDesc = false" :style="{ fontWeight: !isDesc ? 'bold' : 'normal' }">Oldest</a>
    </p>

    <hr>

    <ul class="leftnav">
      <template
        v-for="(year, index) in years"
        :key="year"
      >
        <li>
          <strong>{{ year }}</strong>
        </li>

        <li
          v-for="item in getLogsByYear(year)"
          :key="`${item.year}-${item.date}-${item.diary}`"
        >
          <span class="log-date">{{ item.date }}</span> — {{ item.diary }}
        </li>

        <li v-if="index < years.length - 1">
          &nbsp;
        </li>
      </template>
    </ul>
  </div>
</template>

<style scoped>
.log-stream li {
  line-height: 1.8;
  margin-bottom: 4px;
}

.log-date {
  font-family: monospace;
}
</style>