<script setup lang="ts">
import PageTitle from '../../components/PageTitle.vue'
import DefaultSidebar from './NoteSidebar.vue'
</script>

<template>
  <PageTitle title="Notes"/>

  <div id="leftsplit-wrap">
    <div id="leftsplit-left">
      <DefaultSidebar />
    </div>

    <div id="leftsplit-right">
      <RouterView />
    </div>
  </div>


</template>