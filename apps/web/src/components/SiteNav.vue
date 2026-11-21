<script setup lang="ts">



const navItems = [
  {
    label: 'notes.',
    to: '/notes'
  },
  {
    label: 'works.',
    to: '/works'
  },
  {
    label: 'systems.',
    to: '/systems'
  },
  {
    label: 'about.',
    to: '/about'
  },
  {
    label: 'log.',
    to: '/log'
  },  
  {
    label: 'links.',
    to: '/links'
  }  
]
</script>

<template>
  <nav id="nav">
    <RouterLink
      v-for="item in navItems"
      :key = "item.to"
      :to = "item.to"
    >
      {{ item.label }}
    </RouterLink>
  </nav>
</template>