<template>
  <a-config-provider :theme="theme">
    <a-layout class="app-container">
      <app-header />
      <a-layout-content>
        <router-view />
      </a-layout-content>
      <app-footer />
    </a-layout>
  </a-config-provider>
</template>

<script setup>
import { ref } from 'vue';
import Home from '@/pages/Home.vue' // 手动导入
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';

// 明确的主题配置
const theme = ref({
  token: {
    colorPrimary: 'rgb(42, 162, 91)',

  },
  components: {
    Layout: {
      colorBgHeader: '#fff',
    },
  },
});
</script>

<style lang="less">
.app-container {
  min-height: 100vh;
}
</style>