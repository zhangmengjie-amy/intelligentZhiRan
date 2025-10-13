import { createApp } from 'vue'
import Antd from 'ant-design-vue'
import '@/assets/styles/global.less'
import App from './App.vue'
import router from './router'


const app = createApp(App)
app.use(Antd)
app.use(router) // 确保这行存在
app.mount('#app')
