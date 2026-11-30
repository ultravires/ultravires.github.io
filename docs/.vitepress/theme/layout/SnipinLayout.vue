<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import { withBase } from 'vitepress';
</script>

<template>
  <PageContainer>
    <!-- 品牌 -->
    <div class="mt-4 flex items-center gap-3">
      <img
        :src="withBase('/apps/snipin.png')"
        alt=""
        class="size-9 rounded-xl"
      />
      <span class="text-lg font-semibold tracking-tight">Snipin</span>
    </div>

    <!-- Hero -->
    <section class="py-14 max-md:py-10">
      <span
        class="inline-flex items-center rounded-full border border-line px-3 py-1 text-xs tracking-wide text-neutral-500 dark:text-neutral-400"
      >
        macOS
      </span>
      <h1
        class="mt-6 max-w-[16ch] text-[clamp(2.25rem,1.2rem+4vw,3.75rem)] leading-[1.08] font-bold tracking-tight"
      >
        截图，快得没有感觉。
      </h1>
      <p
        class="mt-5 max-w-[52ch] text-lg leading-8 text-neutral-500 dark:text-neutral-400"
      >
        Snipin 用 Swift 与 macOS 原生 API
        打造。选区在松开鼠标的瞬间完成裁剪，随后可标注、识别文字、取色、钉图或保存。
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a
          :href="withBase('/app/snipin/support/')"
          class="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-black"
        >
          获取支持
        </a>
        <a
          :href="withBase('/app/snipin/privacy/')"
          class="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-normal transition-colors hover:border-primary hover:text-primary"
        >
          阅读隐私政策
        </a>
      </div>
    </section>

    <!-- 页脚导航 -->
    <div
      class="flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-6 pb-6 text-sm text-neutral-500 dark:text-neutral-400"
    >
      <a
        :href="withBase('/app/snipin/privacy/')"
        class="transition-colors hover:text-primary"
      >
        隐私政策
      </a>
      <a
        :href="withBase('/app/snipin/support/')"
        class="transition-colors hover:text-primary"
      >
        支持
      </a>
    </div>
  </PageContainer>
</template>
