<template>
    <a-layout-footer class="footer">
        <a-row style="height: 100%;">
            <a-col :xs="24" :sm="12" :md="12" :lg="12">
                <a-flex vertical justify="center" style="height: 100%;">
                    <a-typography-title :level="5"
                        style="margin: 0;color: #fff; text-align: left;">联系我们</a-typography-title>
                    <a-typography-title :level="5" style="margin-top: 5px; color: #fff; text-align: left;"><img
                            width="15px" height="15px" :src="phoneIcon"
                            style="margin-right: 10px;"></img>010-53327888</a-typography-title>
                    <a-typography-paragraph
                        style="margin-top: 10px; margin-bottom: 0; color: #fff; text-align: left;">地址：中国北京市石景山区鲁谷街道银河大街
                        泰和新天地大厦</a-typography-paragraph>
                </a-flex>
            </a-col>
            <!-- <a-col :xs="24" :sm="12" :md="12" :lg="12">
                <a-flex align="center" justify="flex-end" style="height: 100%;">
                    <img :src="qrCode" style="margin-right: 10px;"></img>
                    <a-flex vertical>
                        <a-typography-paragraph
                            style="margin: 0; color: #fff; text-align: left;">扫码关注我们</a-typography-paragraph>

                        <a-typography-paragraph
                            style="margin: 0; color: #fff; text-align: left;">获取更多资讯</a-typography-paragraph>
                    </a-flex>
                </a-flex>
            </a-col> -->
        </a-row>
        <a-row style="color :#fff; border-top: 1px solid rgba(245, 245, 245, .2); margin-top: 20px">

            <a-col :xs="24"><a-flex align="center" justify="center" style="height: 100%; margin-top: 10px;">
                    <span style="margin: 0; color: #fff; text-align: center;">© 2025 智能知然版权所有</span>
                    <img :src="publicInstitution" alt="事业单位" style="height: 20px;"> </img><span
                        style="margin: 0; color: #fff; text-align: center;">
                        <a href="https://beian.miit.gov.cn" target="https://beian.miit.gov.cn"
                            style="color: rgb(42, 162, 91)">京ICP备2025149377号</a></span></a-flex> </a-col>
        </a-row>
    </a-layout-footer>
</template>

<style lang="less" scoped>
.footer {
    text-align: center;
    background: rgba(17, 24, 39);
    padding: 25px;
}
</style>

<script setup>
import phoneIcon from '@/assets/images/phone.svg'
import publicInstitution from '@/assets/images/public-institution.png'
</script>