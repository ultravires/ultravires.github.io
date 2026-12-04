<script lang="ts" setup>
import { useData } from 'vitepress';
import { isActive } from '../support/utils';
import VLink from './VLink.vue';
import VNavBarDropdown from './VNavBarDropdown.vue';

/** 导航项：既可能是普通链接，也可能是带有子项的下拉分组 */
interface NavBarItem {
  text: string;
  link?: string;
  activeMatch?: string;
  items?: NavBarItem[];
}

defineProps<{
  item: NavBarItem;
}>();

const { page } = useData();

const triggerClass =
  'text-md tracking-8 decoration-none hover:bg-primary whitespace-nowrap rounded-full leading-none hover:text-white dark:hover:text-black';
const activeClass =
  'after:bg-primary active relative after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-3 after:-translate-x-1/2 after:rounded-full';
</script>

<template>
  <VNavBarDropdown v-if="item.items && item.items.length > 0">
    <template #trigger="{ open }">
      <VLink
        class="flex h-8 items-center px-3 lg:px-4"
        :class="[
          triggerClass,
          {
            [activeClass]: isActive(
              page.relativePath,
              item.activeMatch || item.link,
              !!item.activeMatch
            ),
            'bg-primary text-white dark:text-black': open
          }
        ]"
        :href="item.link"
      >
        {{ item.text }}
      </VLink>
    </template>
    <div
      class="flex h-[50px] cursor-default items-center gap-2 rounded-full border border-solid border-primary bg-white p-2 tracking-wide text-black text-normal shadow-lg dark:bg-neutral-900 dark:text-white"
    >
      <VLink
        v-for="item in item.items"
        class="decoration-none relative flex h-8 items-center rounded-full px-4 whitespace-nowrap text-normal transition-all duration-300 hover:bg-primary hover:px-5 hover:text-white dark:hover:text-black"
        :class="{
          [activeClass]: isActive(
            page.relativePath,
            item.activeMatch || item.link,
            !!item.activeMatch
          )
        }"
        :href="item.link || 'javascript:void(0)'"
      >
        {{ item.text }}
      </VLink>
    </div>
  </VNavBarDropdown>
  <VLink
    v-else
    class="flex h-8 items-center px-3 lg:px-4"
    :class="[
      triggerClass,
      {
        [activeClass]: isActive(
          page.relativePath,
          item.activeMatch || item.link,
          !!item.activeMatch
        )
      }
    ]"
    :href="item.link"
  >
    {{ item.text }}
  </VLink>
</template>
