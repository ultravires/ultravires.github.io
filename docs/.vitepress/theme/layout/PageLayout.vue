<script lang="ts" setup>
import PageContainer from '@theme/components/PageContainer.vue';
import VContent from '@theme/components/VContent.vue';
</script>

<template>
  <!-- 通用文档页：用于隐私政策、使用条款等非文章页面 -->
  <PageContainer>
    <slot name="page-top" />
    <VContent />
    <slot name="page-bottom" />
  </PageContainer>
</template>
