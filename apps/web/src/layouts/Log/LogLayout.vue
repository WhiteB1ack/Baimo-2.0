<script setup lang="ts">
import PageTitle from '../../components/PageTitle.vue'
import LogStream from './LogSidebar.vue' // 如果不想改文件名，直接沿用原路径引入即可
</script>

<template>
  <PageTitle title="Logs"/>
  <h2></h2>
  <div class="log-container">
    <LogStream />
  </div>
</template>

<style scoped>
.log-container {
  /* 限制一个舒适的阅读最大宽度，既能铺开横线，又不会在超宽屏上拉得太散 */
  max-width: 760px;
}
</style>