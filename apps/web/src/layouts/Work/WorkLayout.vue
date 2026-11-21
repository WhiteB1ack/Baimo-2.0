<script setup lang="ts">
import PageTitle from '../../components/PageTitle.vue'
import DefaultSidebar from './WorkSidebar.vue'
</script>

<template>
  <PageTitle title="Works"/>

  <div id="leftsplit-wrap">
    <div id="leftsplit-left">
      <DefaultSidebar />
    </div>

    <div id="leftsplit-right">
      <RouterView />
    </div>
  </div>


</template>