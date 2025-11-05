<template>
    <div class="home-page">
        <div class="banner-container">
            <a-carousel autoplay effect="scrollx" :autoplay-speed="4000" dots-class="enterprise-dots">
                <div v-for="(slide, index) in bannerList" :key="index" class="banner-item">
                    <div class="content-wrapper">
                        <a-typography-title :ellipsis="{ rows: 1 }" :content="(slide.title)" style="background: linear-gradient(
                to bottom right, 
                white 0%,      /* 从0%开始是白色 */
                white 30%,     /* 到50%仍然是白色 */
                rgb(42, 162, 91) 30%, /* 从50%开始变绿色 */
                rgb(42, 162, 91) 100% /* 到100%保持绿色 */
            );
            
            /* 关键：背景仅作用于文字 */
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent; /* 隐藏原始文字颜色 */ font-size: 56px; top: 50px"></a-typography-title>
                        <a-typography-paragraph style="color: #fff; font-size: 24px;" :ellipsis="{ rows: 1 }"
                            :content="(slide.description)"></a-typography-paragraph>
                        <!-- <a-button type="primary" style="margin-top: 80px;" size="large">立即查看</a-button> -->
                    </div>
                    <img :src="slide.image" class="banner-image">
                </div>
            </a-carousel>
        </div>
        <div style="margin-top: 30px; position: absolute; width: 100%; bottom: 30px; margin: 0 auto">

            <a-row class="content-section">
                <a-col :xs="12" :sm="12" :lg="6" v-for="item in advanceList" :key="item.value"
                    style="padding: 0; margin: 0">
                    <a-flex align="center" vertical justify="center"
                        style="background: rgba(255, 255, 255, .1); margin: 15px; padding: 20px; border-radius: 12px;">

                        <img :src="item.image" :alt="item.value" style="width: 45px;height: 45px;" />
                        <a-typography-title :level="4" :ellipsis="{ rows: 1 }" :content="(item.title)"
                            style="color: #fff"></a-typography-title>
                        <a-typography-paragraph style="margin: 0;color: #fff; font-weight: lighter; font-size: 16px;"
                            :ellipsis="{ rows: 2 }" :content="(item.description)"></a-typography-paragraph>
                    </a-flex>
                </a-col>
            </a-row>
        </div>
        <div style="margin-top: 30px; padding: 0 20px">
            <a-divider dashed><a-typography-title :level="3" style="margin: 0">我们的优势</a-typography-title></a-divider>
            <a-row class="content-section">
                <a-col :xs="24" :sm="12" :lg="6" v-for="item in advanceList" :key="item.value">
                    <a-flex align="center" vertical style="background: #fff; margin: 10px; padding: 20px; border-radius: 12px;
                    box-shadow: 0 4px 8px rgba(42, 162, 91, 0.05),0 8px 16px rgba(0, 0, 0, 0.1);">

                        <img :src="item.image" :alt="item.value" style="width: 40px;height: 40px;" />
                        <a-typography-title :level="4" :ellipsis="{ rows: 1, }" :content="(item.title)"
                            style="color: rgba(42, 162, 91, 1)"></a-typography-title>
                        <a-typography-paragraph style="margin: 0" :level="5" :ellipsis="{ rows: 2, }"
                            :content="(item.description)"></a-typography-paragraph>
                    </a-flex>
                </a-col>
            </a-row>
        </div>
        <div style="margin-top: 30px; padding: 0 20px">
            <a-divider dashed><a-typography-title :level="3" style="margin: 0">产品方案中心</a-typography-title></a-divider>
            <a-row class="content-section">
                <a-col :xs="24" :sm="8" :lg="8" v-for="item in productList" :key="item.value">
                    <a-flex align="center" vertical style="padding: 10px;">
                        <a-card hoverable style="width: 100%;box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08)">
                            <template #cover>
                                <img :alt="item.value" :src="item.image" />
                            </template>
                            <a-flex vertical align="center">
                                <img :src="item.icon" :alt="item.value" style="width: 40px;height: 40px;" />
                                <a-typography-title :level="4" :ellipsis="{ rows: 1 }" :content="(item.title)"
                                    style="color: rgba(42, 162, 91, 1)"></a-typography-title>
                                <a-typography-paragraph style="margin: 0" :ellipsis="{ rows: 2 }"
                                    :content="(item.description)"></a-typography-paragraph>
                                <a-typography-paragraph
                                    style="margin-top: 15px; color: rgba(42, 162, 91, 1); margin-bottom: 0;"
                                    @click="handleMore(item.value)">查看更多</a-typography-paragraph>
                            </a-flex>
                        </a-card>
                    </a-flex>
                </a-col>
            </a-row>
        </div>
        <!-- <div style="margin-top: 30px;margin-bottom: 20px; padding: 0 20px">
            <a-flex justify="space-between" style="padding: 0 10px"><a-typography-title :level="3"
                    style="margin: 0">最新动态</a-typography-title> <a-typography-title :level="5"
                    style="margin: 0; color:rgba(42, 162, 91, 1); font-weight: normal;">查看更多</a-typography-title></a-flex>
            <a-flex>
                <div v-for="item in newsList" :key="item.value"
                    style="flex: 1; background-color: #fff;border-radius:12px;padding: 15px; margin :10px">
                    <a-typography-paragraph style="margin: 0" :ellipsis="{ rows: 2 }" :content="(item.date)"
                        type="secondary"></a-typography-paragraph>
                    <a-typography-title :level="5" :ellipsis="{ rows: 1 }" :content="(item.title)"
                        style="font-weight: normal; margin-top: 5px;"></a-typography-title>
                    <a-typography-paragraph style="margin: 0" :ellipsis="{ rows: 2 }" :content="(item.content)"
                        type="secondary"></a-typography-paragraph>
                </div>
            </a-flex>
        </div> -->
    </div>
</template>

<style lang="less" scoped>
.home-page {
    padding: 0;
    width: 100%;
    overflow: hidden;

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
    background: rgba(0, 0, 0, 1);
}

.content-wrapper {
    position: relative;
    z-index: 2;
    font-size: 36px;
    padding: 20px 60px;
    color: #fff;
}

.banner-image {
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>

<script setup>
import { ref } from 'vue';
import dataIcon from '@/assets/images/data.svg'
import serviceIcon from '@/assets/images/service.svg'
import algorithmIcon from '@/assets/images/algorithm.svg'
import approveIcon from '@/assets/images/approve.svg'
import banner0 from '@/assets/images/home-banner0.png'
import banner1 from '@/assets/images/home-banner1.png'
import banner2 from '@/assets/images/home-banner2.png'
import voiceProductImg from '@/assets/images/voice-product.png'
import videoProductImg from '@/assets/images/video-product.png'
import customProductImg from '@/assets/images/custom-product.png'

import voiceProductIcon from '@/assets/images/voice-product.svg'
import videoProductIcon from '@/assets/images/video-product.svg'
import customProductIcon from '@/assets/images/custom-product.svg'
import { useRouter } from 'vue-router'

const router = useRouter();

const handleMore = (value) => {
    router.push(value);
}

const advanceList = ref([
    {
        value: "data",
        title: '数据来源',
        description: '基于全国范围内多年积累的物种声纹数据库',
        image: dataIcon
    },
    {
        value: "algorithm",
        title: '识别算法',
        description: '自主研发的深度学习算法，准确率高达99%',
        image: algorithmIcon
    },
    {
        value: "algorithm",
        title: '国家部委大批量使用',
        description: '获得生态环境部等部委的认可与推广',
        image: approveIcon
    },
    {
        value: "approve",
        title: '质量与服务',
        description: '专业团队提供全方位技术支持与售后服务',
        image: serviceIcon
    }
]);

const productList = ref([
    {
        value: "voice",
        title: '物种声纹识别产品',
        description: '高精度声纹识别技术，准确捕捉物种叫声特征',
        icon: voiceProductIcon,
        image: voiceProductImg
    },
    {
        value: "video",
        title: '物种视频识别产品',
        description: '基于AI的视频分析技术，实现物种精准识别与行为监测',
        icon: videoProductIcon,
        image: videoProductImg
    },
    {
        value: "custom",
        title: '软件平台自定义开发',
        description: '根据用户需求，提供智慧监测平台的定制化开发服务',
        icon: customProductIcon,
        image: customProductImg
    }
]);

const bannerList = ref([
    {
        title: '智能生态监测解决方案',
        description: '领先的物种声纹识别与视频监测技术，助力生态环境保护',
        image: banner0
    },
    {
        title: '智能生态监测解决方案',
        description: '领先的物种声纹识别与视频监测技术，助力生态环境保护',
        image: banner1
    },
    {
        title: '智能生态监测解决方案',
        description: '领先的物种声纹识别与视频监测技术，助力生态环境保护',
        image: banner2
    }
]);

const newsList = ref([{
    date: "2024-01-15",
    title: "密云监测到丹顶鹤迁徙",
    content: "智能监测系统成功捕捉到丹顶鹤迁徙路线"
}, {
    date: "2024-01-16",
    title: "北京发现四声杜鹃最早叫声",
    content: "声纹识别技术助力鸟类研究"
}, {
    date: "2024-01-17",
    title: "加入生态环境部五基建设",
    content: "成为生态环境监测体系重要组成部分"
}, {
    date: "2024-01-18",
    title: "物种多样性监测新突破",
    content: "智能识别系统准确率再创新高"
}, {
    date: "2024-01-19",
    title: "智慧监测平台升级",
    content: "新增多项生态监测功能"
}])
</script>