<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import { withBase } from 'vitepress';
</script>

<template>
  <PageContainer>
    <!-- 品牌 -->
    <div class="mt-4 flex items-center gap-3">
      <img
        :src="withBase('/apps/transnative.png')"
        alt=""
        class="size-9"
      />
      <span class="text-lg font-semibold tracking-tight">TransNative</span>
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
        翻译，就在手边。
      </h1>
      <p
        class="mt-5 max-w-[52ch] text-lg leading-8 text-neutral-500 dark:text-neutral-400"
      >
        TransNative 是一款原生的 macOS 菜单栏翻译应用，使用 Swift
        与系统框架打造，零第三方依赖。划词、输入或框选截图，译文即刻出现。
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a
          :href="withBase('/app/transnative/support/')"
          class="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-black"
        >
          获取支持
        </a>
        <a
          :href="withBase('/app/transnative/privacy/')"
          class="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-normal transition-colors hover:border-primary hover:text-primary"
        >
          阅读隐私政策
        </a>
      </div>
    </section>

    <!-- 功能 -->
    <section class="border-t border-line pt-12">
      <h2 class="text-2xl font-semibold tracking-tight">多种方式，随手翻译</h2>
      <p class="mt-2 max-w-[52ch] text-neutral-500 dark:text-neutral-400">
        从划词到截图，覆盖桌面阅读与翻译的常见场景。
      </p>
      <ul class="mt-8 grid gap-5 sm:grid-cols-2">
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">划词翻译</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            选中任意文本按 ⌥D 即可翻译；无法直接读取选区时自动回退为模拟 ⌘C
            并恢复剪贴板。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">输入翻译</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            按 ⌥A 唤出悬浮面板，可预填剪贴板内容，支持输入防抖与 ⌘↩ 立即翻译。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">截图翻译</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            按 ⌥S 框选屏幕区域，本地识别文字后把译文卡片按原文位置叠加显示。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">截图 OCR</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            按 ⌥⇧S 框选区域提取文字，支持二维码检测与一键复制。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">多翻译服务</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            Apple 翻译、系统词典、ECDICT
            离线词典与多家云服务并行请求，按配置顺序展示结果。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">历史、收藏与插件</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            本地 SQLite 保存历史并支持全文搜索；.tsplugin 插件可扩展翻译、OCR 与
            TTS 服务。
          </p>
        </li>
      </ul>
    </section>

    <!-- 截图 -->
    <section class="border-t border-line pt-12">
      <h2 class="text-2xl font-semibold tracking-tight">看看它的样子</h2>
      <div class="mt-6 grid gap-5 md:grid-cols-2">
        <figure>
          <img
            :src="withBase('/apps/transnative/01-translate.jpg')"
            alt="TransNative 翻译面板"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            划词与输入翻译：悬浮面板呈现多引擎结果
          </figcaption>
        </figure>
        <figure>
          <img
            :src="withBase('/apps/transnative/02-overlay.jpg')"
            alt="TransNative 截图翻译"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            截图翻译：译文卡片按原文位置叠加
          </figcaption>
        </figure>
        <figure>
          <img
            :src="withBase('/apps/transnative/03-services.jpg')"
            alt="TransNative 服务设置"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            翻译服务：启用、排序与密钥管理
          </figcaption>
        </figure>
        <figure>
          <img
            :src="withBase('/apps/transnative/06-pro.jpg')"
            alt="TransNative 专业版"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            专业版：一次性买断，解锁 OCR、语音合成与收藏
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- 页脚导航 -->
    <div
      class="flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-6 pb-6 text-sm text-neutral-500 dark:text-neutral-400"
    >
      <a
        :href="withBase('/app/transnative/privacy/')"
        class="transition-colors hover:text-primary"
      >
        隐私政策
      </a>
      <a
        :href="withBase('/app/transnative/support/')"
        class="transition-colors hover:text-primary"
      >
        支持
      </a>
    </div>
  </PageContainer>
</template>
