<template>
    <a-affix offsetTop="0">
        <a-layout-header style="box-shadow: 0 4px 8px rgba(42, 162, 91, 0.05),0 8px 16px rgba(0, 0, 0, 0.1);">
            <a-row style="margin-top: 0;">
                <a-col :xs="2" :sm="2" :md="2" :lg="2" :xl="2" style="display: flex; align-items: center;">
                    <img src="@/assets/images/logo.png" alt="logo" class="logo" />
                </a-col>
                <a-col :xs="22" :sm="22" :md="22" :lg="22" :xl="22">
                    <a-menu v-model:selectedKeys="currentMenu" mode="horizontal" theme="light" :items="menuItems"
                        style="font-size: 16px;" @click="handleMenuClick" />
                </a-col>
            </a-row>
        </a-layout-header>
    </a-affix>

</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()

const route = useRoute()
const currentMenu = ref(['home'])

const menuItems = ref([
    { key: 'home', label: '首页' },
    { key: 'voice', label: '声音设备识别' },
    { key: 'video', label: '视频设备识别' },
    { key: 'custom', label: '软件平台' },
    { key: 'contact', label: '联系我们' }
])

const updateActiveMenu = () => {
  const path = route.path
  // 去掉路径开头的斜杠
  const routeKey = path.replace(/^\//, '')
  
  // 检查路由是否在菜单项中
  const matchedItem = menuItems.value.find(item => item.key === routeKey)
  
  // 如果找到匹配项则高亮，否则高亮首页
  currentMenu.value = matchedItem ? [matchedItem.key] : ['home']
}

// 初始化时执行一次
updateActiveMenu()

// 监听路由变化
watch(
  () => route.path,
  () => {
    updateActiveMenu()
  }
)


const handleMenuClick = ({ key }) => {
    router.push(key)
}
</script>

<style lang="less" scoped>
.logo {
    width: 100%;
    max-width: 60px;
    max-height: 50px;
}
</style>