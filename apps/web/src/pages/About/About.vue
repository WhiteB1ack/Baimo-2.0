<template>
  <div id="pagetitle">
    <h1>Baimo and Collaborators</h1>
    <h2>About</h2>
  </div>  
<div class="about-container">
  <p>
    Hi, I'm <strong>Baimo</strong> (Bai-Shi-Mo), a Software Engineering undergraduate at Anhui University.
  </p>

  <p>
    My work sits at the intersection of structured software systems and visual computation. During the day, I build lightweight, type-safe web applications and backend architectures—currently exploring the TypeScript ecosystem with Vue 3, Fastify, and Prisma, with plans to dive into AI agents and Go. After hours, I treat computer graphics as my creative playground, experimenting with GLSL shaders, Three.js, Blender modeling, and pixel art.
  </p>

  <p>
    This website is an ongoing archive of how I build and think:
  </p>

  <ul class="about-list">
    <li>
      <strong><RouterLink to="/works">works.</RouterLink></strong> — Visual experiments in 3D, shaders, and generative aesthetics.
    </li>
    <li>
      <strong><RouterLink to="/systems">systems.</RouterLink></strong> — Full-stack web applications and engineering builds.
    </li>
    <li>
      <strong><RouterLink to="/notes">notes.</RouterLink></strong> — Architectural trade-offs, debugging postmortems, and coding patterns.
    </li>
    <li>
      <strong><RouterLink to="/log">log.</RouterLink></strong> — A chronological stream of small milestones and daily fragments.
    </li>
  </ul>

  <hr>
  <p><strong>Stack</strong></p>
  <ul class="about-list">
    <li><strong>Frontend:</strong> Vue 3, TypeScript, JavaScript, Vite, Vue Router</li>
    <li><strong>Backend &amp; Data:</strong> Node.js, Fastify, Express, TypeBox, Prisma, MySQL, MongoDB</li>
    <li><strong>Graphics &amp; 3D:</strong> Three.js, GLSL Shaders, Blender</li>
    <li><strong>Tools &amp; Deploy:</strong> Git, Cloudflare Pages / Workers, Wrangler, Apifox, Npm</li>
  </ul>

  <hr>

  <p><strong>Contact</strong></p>
  <ul class="about-list">
    <li>
      GitHub: <a href="https://github.com/WhiteB1ack" target="_blank" rel="noopener noreferrer">github.com/WhiteB1ack</a>
    </li>
    <li>
      Gmail: <a href="mailto:shimobai6@gmail.com">shimobai6@gmail.com</a>
    </li>
    <li>
      QQ Mail: <a href="mailto:198455719@qq.com">198455719@qq.com</a>
    </li>
  </ul>

  <hr>

  <p><strong>Colophon</strong></p>
  <p>
    Built from scratch with Vue 3 and TypeScript, deployed on Cloudflare Pages. The minimalist grid layout pays homage to new-media artist <a href="https://www.flong.com" target="_blank" rel="noopener noreferrer">Golan Levin</a>'s archive.
  </p>
</div>
</template>

<style scoped>
.about-container {
  max-width: 680px;
}

.about-list {
  list-style: none;
  padding-left: 0;
}

.about-container a {
  text-decoration: underline;
  color: inherit;
}
</style>