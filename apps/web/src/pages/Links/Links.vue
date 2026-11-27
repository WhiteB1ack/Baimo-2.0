<script setup lang="ts">
import { links } from '../../data/links'
</script>

<template>
  <div id="pagetitle">
    <h1>Baimo and Collaborators</h1>
    <h2>Links</h2>
  </div>

  <p v-if="links.length > 0" class="links-index">
    Index :
    <template v-for="(group, idx) in links" :key="group.title">
      <span v-if="idx > 0"> | </span>
      <a :href="`#link-group-${idx}`">{{ group.title }}</a>
    </template>
    <span> | </span>
    <a href="#link-exchange">Exchange</a>
  </p>

  <div class="links-grid">
    <section
      v-for="(group, idx) in links"
      :id="`link-group-${idx}`"
      :key="group.title"
      class="links-group"
    >
      <h3>{{ group.title }}</h3>

      <ul v-if="group.links.length > 0" class="links-list">
        <li
          v-for="link in group.links"
          :key="`${link.title}-${link.url}`"
        >
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.title }}
          </a>
          <span v-if="link.desc" class="link-desc"> — {{ link.desc }}</span>
        </li>
      </ul>

      <p v-else class="links-empty">
        Looking for the first neighbor....
      </p>
    </section>

    <section id="link-exchange" class="links-group links-exchange">
      <h3>Exchange</h3>
      <p class="exchange-note">
        欢迎独立博客、技术记录或图形学/创意编程同好交换友链。请通过
        <a href="mailto:your@email.com">Email</a>
        或
        <a
          href="https://github.com/WhiteB1ack/Baimo-2.0/issues"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub Issue</a>
        联系我，附上你的站点名称、链接和一句话简介。
      </p>
      <table class="site-meta">
        <tbody>
          <tr>
            <th>Name</th>
            <td>Baimo's Web</td>
          </tr>
          <tr>
            <th>URL</th>
            <td>https://baimo2.pages.dev</td>
          </tr>
          <tr>
            <th>Bio</th>
            <td>个人技术、图形学与 3D 作品档案</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<style scoped>
.link-desc {
  color: #666666;
  font-size: 12px;
}

.links-empty {
  margin: 0;
  color: #666666;
  line-height: 18px;
}

.links-exchange {
  grid-column: span 2;
}

.exchange-note {
  margin: 0 0 12px 0;
  line-height: 18px;
}

.site-meta {
  border-collapse: collapse;
  font-size: 12px;
  line-height: 18px;
}

.site-meta th {
  text-align: left;
  font-weight: normal;
  color: #666666;
  padding: 2px 16px 2px 0;
  vertical-align: top;
}

.site-meta td {
  color: #000000;
  padding: 2px 0;
}
</style>