<script setup lang="ts">
import { systems } from '../../data/system'

const groups = ['Full-Stack', 'Backend / API', 'Frontend / UI', 'AI / Agents']
</script>

<template>
  <div id="leftsplit-left">

    <p>
      Sort by :
      <a href="#">Author</a> |
      <a href="#">Date</a> |
      <a href="#">Name</a> |
      <a href="#">Type</a>
    </p>

    <p>
      <RouterLink to="/systems">
        &lt; Systems thumbnails
      </RouterLink>
    </p>

    <hr>

    <ul class="leftnav">
      <template
        v-for="(group, index) in groups"
        :key="group"
      >
        <li>
          <strong>{{ group }}</strong>
        </li>

        <li
          v-for="system in systems.filter(
            system => system.category === group
          )"
          :key="system.path"
        >
          <RouterLink :to="system.path">
            {{ system.title }}
          </RouterLink>
        </li>

        <li v-if="index < groups.length - 1">
          &nbsp;
        </li>
      </template>
    </ul>

  </div>
</template>