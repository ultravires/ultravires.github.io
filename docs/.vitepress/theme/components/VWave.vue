<script setup lang="ts">
import { useData } from 'vitepress';

const { frontmatter } = useData();
</script>

<template>
  <svg
    v-show="frontmatter?.banner?.wave"
    class="waves-svg max-md:hidden"
    xmlns="http://www.w3.org/2000/svg"
    xlink="http://www.w3.org/1999/xlink"
    viewBox="0 24 150 28"
    preserveAspectRatio="none"
    shape-rendering="auto"
  >
    <defs>
      <path
        id="gentle-wave"
        d="M -160 44 c 30 0 58 -18 88 -18 s 58 18 88 18 s 58 -18 88 -18 s 58 18 88 18 v 44 h -352 Z"
      ></path>
    </defs>
    <g class="parallax">
      <use
        href="#gentle-wave"
        x="48"
        y="0"
      ></use>
      <use
        href="#gentle-wave"
        x="48"
        y="3"
      ></use>
      <use
        href="#gentle-wave"
        x="48"
        y="5"
      ></use>
      <use
        href="#gentle-wave"
        x="48"
        y="7"
      ></use>
    </g>
  </svg>
  <div
    v-show="!frontmatter?.banner?.wave"
    class="decoration max-md:hidden"
  ></div>
</template>

<style scoped>
.decoration {
  background: var(--color-muted);
  position: absolute;
  bottom: -10px;
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
  width: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
}
.waves-svg {
  --wave-background: var(--color-muted);
  position: absolute;
  bottom: -10px;
  width: 100%;
  height: 60px;
  overflow: hidden;
  pointer-events: none;
}

.parallax > use {
  animation: move-forever 30s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.parallax > use:nth-child(1) {
  animation-delay: -2s;
  animation-duration: 7s;
  fill: var(--wave-background);
  opacity: 0.5;
}

.parallax > use:nth-child(2) {
  animation-delay: -3s;
  animation-duration: 10s;
  fill: var(--wave-background);
  opacity: 0.6;
}

.parallax > use:nth-child(3) {
  animation-delay: -4s;
  animation-duration: 13s;
  fill: var(--wave-background);
  opacity: 0.7;
}

.parallax > use:nth-child(4) {
  animation-delay: -5s;
  animation-duration: 20s;
  fill: var(--wave-background);
}

@keyframes move-forever {
  from {
    transform: translate3d(-90px, 0, 0);
  }
  to {
    transform: translate3d(85px, 0, 0);
  }
}
</style>
