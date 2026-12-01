<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import { withBase } from 'vitepress';
</script>

<template>
  <PageContainer>
    <!-- 品牌 -->
    <div class="mt-4 flex items-center gap-3">
      <img
        src="https://files.seeusercontent.com/2026/12/01/7dYn/snipin.webp"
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

    <!-- 功能 -->
    <section class="border-t border-line pt-12">
      <h2 class="text-2xl font-semibold tracking-tight">截图之后，顺手完成</h2>
      <p class="mt-2 max-w-[52ch] text-neutral-500 dark:text-neutral-400">
        从框选到标注、取字与钉图，都在同一个工具栏里。
      </p>
      <ul class="mt-8 grid gap-5 sm:grid-cols-2">
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">区域与窗口截图</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            拖拽即截，轻点窗口可单独抓取，保留圆角、阴影与透明度。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">延时截图</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            按 ⌥⇧D 启动 1–60 秒倒计时，摆好画面再自动进入框选。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">步骤标注</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            点击生成编号气泡并填写说明，导出时自动附上右侧步骤面板。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">文字识别</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            系统 Vision 本地识别中文、英文与繁体，结果可缩放查看、一键复制。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">光标取色</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            15×15 像素放大矩阵跟随光标，HEX / RGB / HSL 按 S 切换、按 C 复制。
          </p>
        </li>
        <li class="rounded-xl border border-line p-5">
          <h3 class="text-base font-medium">钉图与保存</h3>
          <p
            class="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400"
          >
            把截图钉在所有窗口最前；支持 PNG / JPEG / HEIC 与自定义命名规则。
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
            src="https://files.seeusercontent.com/2026/12/01/T2ne/01-ocr.webp"
            alt="Snipin 文字识别窗口"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            文字识别：左侧看原图，右侧结果一键复制
          </figcaption>
        </figure>
        <figure>
          <img
            src="https://files.seeusercontent.com/2026/12/01/xgF6/02-steps.webp"
            alt="Snipin 步骤标注"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            步骤标注：编号气泡与右侧说明面板
          </figcaption>
        </figure>
        <figure>
          <img
            src="https://files.seeusercontent.com/2026/12/01/hy4T/03-delay.webp"
            alt="Snipin 延时截图倒计时"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            延时截图：倒计时结束后自动进入框选
          </figcaption>
        </figure>
        <figure>
          <img
            src="https://files.seeusercontent.com/2026/12/01/k1Yz/04-magnifier.webp"
            alt="Snipin 光标取色"
            class="w-full rounded-xl border border-line"
          />
          <figcaption
            class="mt-2 text-sm text-neutral-500 dark:text-neutral-400"
          >
            光标取色：像素矩阵与色值实时显示
          </figcaption>
        </figure>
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
