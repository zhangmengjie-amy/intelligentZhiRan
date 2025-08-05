<template>
  <div class="home-page">
        <div class="banner-container">
            <a-carousel autoplay effect="scrollx" :autoplay-speed="3000" dots-class="enterprise-dots">
                <div v-for="(slide, index) in bannerList" :key="index" class="banner-item">
                    <img :src="slide" class="banner-image">
                </div>
            </a-carousel>
        </div>

  </div>
</template>

<style lang="less" scoped>
.home-page {
  .content-section {
    margin-top: 30px;
  }
}

.banner-container {
    position: relative;
    overflow: hidden;
}

.banner-item {
    position: relative;
    height: calc(100vh - 64px);
    display: flex;
    align-items: center;
}


.banner-image {
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    height: 100%;
}
</style>

<script setup>
import { ref } from 'vue';
import banner0 from '@/assets/images/custom-banner01.png'
import banner1 from '@/assets/images/custom-banner02.png'
import banner2 from '@/assets/images/custom-banner03.png'
import banner3 from '@/assets/images/custom-banner04.png'
const bannerList = ref([banner0, banner1, banner2, banner3])
</script>

