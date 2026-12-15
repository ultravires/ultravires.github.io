<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import { useData, withBase } from 'vitepress';
import { isExternalLink, labs } from '../../../src/lab/labs';

const { frontmatter } = useData();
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
          共 {{ labs.length }} 个实验
        </span>
      </div>
      <p
        v-if="frontmatter.description"
        class="mt-2 max-w-[60ch] text-neutral-500 dark:text-neutral-400"
      >
        {{ frontmatter.description }}
      </p>
    </header>

    <!-- 实验卡片 -->
    <ul class="mt-8 grid gap-6 md:grid-cols-2">
      <li
        v-for="lab in labs"
        :key="lab.name"
      >
        <a
          :href="isExternalLink(lab.link) ? lab.link : withBase(lab.link)"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none dark:border-neutral-700 dark:hover:shadow-black/40"
        >
          <div
            class="relative aspect-[16/10] overflow-hidden bg-slate-50 dark:bg-neutral-700/40"
          >
            <img
              :src="withBase(lab.cover)"
              :alt="lab.name"
              loading="lazy"
              class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              class="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/45 text-sm text-white backdrop-blur-sm transition-colors group-hover:bg-primary"
            >
              ↗
            </span>
          </div>
          <div class="flex flex-1 flex-col p-5 max-md:p-4">
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-lg font-semibold">{{ lab.name }}</h2>
              <div
                v-if="lab.tags?.length"
                class="flex shrink-0 flex-wrap justify-end gap-1.5"
              >
                <span
                  v-for="tag in lab.tags"
                  :key="tag"
                  class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <p
              class="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
            >
              {{ lab.desc }}
            </p>
          </div>
        </a>
      </li>
    </ul>
  </PageContainer>
</template>
