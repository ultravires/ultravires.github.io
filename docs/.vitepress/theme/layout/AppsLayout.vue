<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import { useData, withBase } from 'vitepress';
import { appSections, isExternalLink } from '../../../src/apps/apps';

const { frontmatter } = useData();

const total = appSections.reduce(
  (sum, section) => sum + section.apps.length,
  0
);
</script>

<template>
  <PageContainer>
    <!-- 刊头：标题 + 标语 + 计数 -->
    <header class="mt-4">
      <div class="flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 class="text-3xl font-bold max-md:text-2xl">
          {{ frontmatter.title }}
          <span
            v-if="frontmatter.title"
            class="text-primary"
          >
            。
          </span>
        </h1>
        <span
          class="shrink-0 text-sm text-neutral-400 tabular-nums dark:text-neutral-500"
        >
          共 {{ total }} 款
        </span>
      </div>
      <p
        v-if="frontmatter.description"
        class="mt-2 max-w-[60ch] text-neutral-500 dark:text-neutral-400"
      >
        {{ frontmatter.description }}
      </p>
    </header>

    <!-- 按分组展示应用 -->
    <section
      v-for="section in appSections"
      :key="section.title"
      class="mt-10"
    >
      <h2 class="text-xl font-semibold">{{ section.title }}</h2>
      <ul class="mt-4 grid gap-5 md:grid-cols-2">
        <li
          v-for="app in section.apps"
          :key="app.name"
          class="flex flex-col rounded-xl border border-slate-200 p-5 transition-shadow hover:shadow-lg dark:border-neutral-700 dark:hover:shadow-black/40"
        >
          <div class="flex items-start gap-4">
            <img
              v-if="app.image"
              :src="withBase(app.image)"
              :alt="app.name"
              loading="lazy"
              class="size-12 shrink-0 rounded-xl bg-slate-50 object-contain dark:bg-neutral-700/40"
            />
            <span
              v-else
              class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl"
            >
              {{ app.icon }}
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <h3 class="truncate font-semibold">{{ app.name }}</h3>
                <span
                  class="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary"
                >
                  {{ app.platform }}
                </span>
              </div>
              <p class="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
                {{ app.desc }}
              </p>
            </div>
          </div>

          <div
            v-if="app.links.length > 0"
            class="mt-4 flex flex-wrap gap-2"
          >
            <a
              v-for="entry in app.links"
              :key="entry.text + entry.link"
              :href="withBase(entry.link)"
              :target="isExternalLink(entry.link) ? '_blank' : undefined"
              :rel="
                isExternalLink(entry.link) ? 'noopener noreferrer' : undefined
              "
              class="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs text-neutral-500 transition-colors hover:border-primary hover:text-primary dark:text-neutral-400"
            >
              {{ entry.text }}
              <span
                v-if="isExternalLink(entry.link)"
                aria-hidden="true"
                class="text-[0.9em] opacity-60"
              >
                ↗
              </span>
            </a>
          </div>
        </li>
      </ul>
    </section>
  </PageContainer>
</template>
