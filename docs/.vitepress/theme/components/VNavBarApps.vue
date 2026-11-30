<script lang="ts" setup>
import { withBase } from 'vitepress';
import { appSections, isExternalLink } from '../../../src/apps/apps';
import VIconApps from '../assets/svg/apps.svg?component';
import VNavBarDropdown from './VNavBarDropdown.vue';
</script>

<template>
  <VNavBarDropdown align="left">
    <template #trigger="{ open }">
      <button
        class="cursor-pointer rounded-full p-1 text-xl leading-none transition-all duration-300 hover:bg-primary hover:text-white dark:hover:text-black"
        :class="{ 'bg-primary text-white dark:text-black': open }"
        aria-label="我的应用"
      >
        <VIconApps />
      </button>
    </template>
    <div
      class="flex cursor-default flex-col gap-1 rounded-2xl border border-solid border-primary bg-white p-2 text-black shadow-lg dark:bg-neutral-900 dark:text-white"
    >
      <template
        v-for="(section, index) in appSections"
        :key="section.title"
      >
        <div
          class="px-3 pt-2 pb-1 text-xs opacity-60"
          :class="{ 'mt-1 border-t border-solid border-primary': index > 0 }"
        >
          {{ section.title }}
        </div>
        <a
          v-for="app in section.apps"
          :key="app.name"
          class="decoration-none flex items-center gap-3 rounded-xl px-3 py-2 whitespace-nowrap transition-all duration-300 hover:bg-primary hover:text-white dark:hover:text-black"
          :href="withBase(app.link)"
          :target="isExternalLink(app.link) ? '_blank' : undefined"
          :rel="isExternalLink(app.link) ? 'noopener noreferrer' : undefined"
        >
          <img
            v-if="app.image"
            class="size-7 leading-none"
            :src="withBase(app.image)"
            :alt="app.name"
          />
          <span
            v-else
            class="text-2xl leading-none"
          >
            {{ app.icon }}
          </span>
          <span class="flex flex-col">
            <span class="text-sm leading-tight font-bold">{{ app.name }}</span>
            <span class="text-xs leading-tight opacity-70">{{ app.desc }}</span>
          </span>
        </a>
      </template>

      <!-- 全部应用入口 -->
      <a
        class="mt-1 flex items-center justify-between gap-3 rounded-xl border-t border-solid border-primary px-3 py-2 whitespace-nowrap transition-all duration-300 hover:bg-primary hover:text-white dark:hover:text-black"
        :href="withBase('/apps/')"
      >
        <span class="text-sm leading-tight font-bold">查看全部应用</span>
        <span
          aria-hidden="true"
          class="text-sm opacity-70"
        >
          →
        </span>
      </a>
    </div>
  </VNavBarDropdown>
</template>
