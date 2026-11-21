<script setup lang="ts">
import { notes } from '../../data/note'

const groups = ['Patterns', 'Postmortems', 'Decisions', 'Questions']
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
      <RouterLink to="/notes">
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
          v-for="note in notes.filter(
            note => note.category === group
          )"
          :key="note.path"
        >
          <RouterLink :to="note.path">
            {{ note.title }}
          </RouterLink>
        </li>

        <li v-if="index < groups.length - 1">
          &nbsp;
        </li>
      </template>
    </ul>

  </div>
</template>