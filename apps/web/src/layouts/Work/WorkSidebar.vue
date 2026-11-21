<script setup lang="ts">
import { works } from '../../data/work'

const groups = ['GLSL', 'Three.js', 'Blender', 'ASCII']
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
      <RouterLink to="/works">
        &lt; Work thumbnails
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
          v-for="work in works.filter(
            work => work.category === group
          )"
          :key="work.path"
        >
          <RouterLink :to="work.path">
            {{ work.title }}
          </RouterLink>
        </li>

        <li v-if="index < groups.length - 1">
          &nbsp;
        </li>
      </template>
    </ul>

  </div>
</template>