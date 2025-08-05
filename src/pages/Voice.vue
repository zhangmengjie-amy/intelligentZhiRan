<template>


    <div style="padding: 30px 20px; background-color: rgb(245, 245, 245);">
        <a-divider dashed><a-typography-title :level="3"
                style="margin: 0; color:rgba(42, 162, 91, 1)">动物声纹监测与智能识别设备</a-typography-title></a-divider>
        <a-typography-paragraph style="margin: 0; text-align: center;" :level="5" :ellipsis="{ rows: 2 }"
            content="设备型号：HABITAT102">
        </a-typography-paragraph>
        <a-row style="margin-top: 15px">
            <a-col :xs="24" :sm="8" :lg="8">
                <img :src="voiceDevice" width="100%">
            </a-col>
            <a-col :xs="24" :sm="16" :lg="16">
                <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px;">
                    <a-typography-title :level="3" style="margin: 0">简介</a-typography-title>
                    <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5" :ellipsis="{ rows: 2 }"
                        content="HABITAT002动物声纹监测设备的主要功能是野外环境下的监测、分析、回传。">
                    </a-typography-paragraph>
                </a-flex>
                <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px; margin-top: 15px;">
                    <a-typography-title :level="3" style="margin: 0">功能</a-typography-title>
                    <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5" :ellipsis="{ rows: 2 }"
                        content="设备包括拾音器、音频分析板Habitat V1.4；音频分析板按照既定频率进行启动、声音采集、声音分析，将有效音频回传至数据中心或客户数据中心（需配置回传地址）。具体流程如图所示：">
                    </a-typography-paragraph>
                    <img :src="voiceWorkflow" width="100%">
                </a-flex>
                <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px; margin-top: 15px;">
                    <a-typography-title :level="3" style="margin: 0">技术参数</a-typography-title>
                    <a-table style="margin-top: 15px; width: 100%;" :pagination="false" class="ant-table-striped"
                        size="middle" :columns="columns" :data-source="data"
                        :row-class-name="(_record, index) => (index % 2 === 1 ? 'table-striped' : null)" />
                </a-flex>
            </a-col>
        </a-row>
    </div>

</template>

<style scoped>
.ant-table-striped :deep(.table-striped) td {
    background-color: #fafafa;
}
</style>

<script setup>
import { ref } from 'vue';
import voiceFunction from '@/assets/images/voice-function.png'
import voiceDevice from '@/assets/images/voice-device.png'
import voiceWorkflow from '@/assets/images/voice-workflow.jpg'
const columns = [
    { title: '参数', dataIndex: 'name' },
    { title: '值', dataIndex: 'value' },
];
const data = [
    {
        key: '1',
        name: '防护等级',
        value: 'IP44',
    },
    {
        key: '2',
        name: '工作温度',
        value: '-20～50℃',
    },
    {
        key: '3',
        name: '工作电压',
        value: '12V',
    },
    {
        key: '4',
        name: '声音通道数',
        value: '2通道',
    },
    {
        key: '5',
        name: '声音数据输出格式',
        value: 'wav+json',
    },
    {
        key: '6',
        name: '数据回传',
        value: '网口RJ45连接，支持配置回传地址',
    },
    {
        key: '7',
        name: '位置信息',
        value: '支持GPS位置定位',
    },
    {
        key: '8',
        name: '时间同步',
        value: '支持GPS时间同步',
    },
    {
        key: '9',
        name: '鸟类物种识别方式',
        value: '边缘端识别',
    },
    {
        key: '10',
        name: '鸟类物种识别数量',
        value: '≥1000种',
    },
    {
        key: '11',
        name: '安装方式',
        value: '螺丝',
    },
]
</script>