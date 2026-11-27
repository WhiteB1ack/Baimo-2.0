<script setup lang="ts">
import { links } from '../../data/links'
</script>

<template>
  <div id="pagetitle">
    <h1>Baimo and Collaborators</h1>
    <h2>Links</h2>
  </div>

  <p v-if="links.length > 1" class="links-index">
    Index :
    <template v-for="(group, idx) in links" :key="group.title">
      <span v-if="idx > 0"> | </span>
      <a :href="`#link-group-${idx}`">{{ group.title }}</a>
    </template>
  </p>

  <div class="links-grid">
    <section
      v-for="(group, idx) in links"
      :id="`link-group-${idx}`"
      :key="group.title"
      class="links-group"
    >
      <h3>{{ group.title }}</h3>

      <ul class="links-list">
        <li
          v-for="link in group.links"
          :key="link.url"
        >
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.title }}
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>