<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
  }>(),
  {
    title: 'Works'
  }
)
</script>

<template>
  <div id="printheader"> 
    <img src="/images/baim_print.png" width="109" height="22" alt="Baimo" border="0">
    <br>
    <br>
    " Printed from baimo2.pages.dev "
    <br>
    " Contents © 2026 Baimo and Collaborators "
    <br>
    <hr>
  </div>

  <div id="pagetitle">
    <h1>Baimo and Collaborators</h1>
    <h2>{{ title }}</h2>
  </div>
</template>