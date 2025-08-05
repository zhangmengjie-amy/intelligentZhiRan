<template>


  <div style="padding: 30px 20px; background-color:rgb(245, 245, 245);">
    <a-divider dashed><a-typography-title :level="3"
        style="margin: 0; color:rgba(42, 162, 91, 1)">动物视频监测设备</a-typography-title></a-divider>
    <a-typography-paragraph style="margin: 0; text-align: center;" :level="5" :ellipsis="{ rows: 2 }"
      content="设备型号：HABITAT201">
    </a-typography-paragraph>
    <a-row style="margin-top: 15px">
      <a-col :xs="24" :sm="8" :lg="8">
        <img :src="vedioDevice" width="100%" style="padding:0 10px">
      </a-col>
      <a-col :xs="24" :sm="16" :lg="16">
        <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px;">
          <a-typography-title :level="3" style="margin: 0">简介</a-typography-title>
          <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5" :ellipsis="{ rows: 2 }"
            content="HABITAT201动物视频监测设备的主要功能是野外环境下的视频监测、回传、分析。">
          </a-typography-paragraph>
        </a-flex>
        <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px; margin-top: 15px;">
          <a-typography-title :level="3" style="margin: 0">功能</a-typography-title>
          <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5" :ellipsis="{ rows: 2 }"
            content="设备核心部件为视频分析板SuperHabitat V1.1。该分析板读取视频流数据，对画面中的物种进行检测、跟踪、识别、计数，将结果回传至生境云或用户服务器（需配置回传地址），具体流程如图所示：">
          </a-typography-paragraph>
          <img :src="vedioWorkflow" width="100%">

        </a-flex>
        <a-flex vertical style="background-color: #fff; padding: 20px; border-radius: 15px; margin-top: 15px;">
          <a-typography-title :level="3" style="margin: 0">技术参数</a-typography-title>
          <a-table style="margin-top: 15px; width: 100%;" :pagination="false" class="ant-table-striped" size="middle"
            :columns="columns" :data-source="data"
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
import vedioDevice from '@/assets/images/video-device.jpg'
import vedioWorkflow from '@/assets/images/video-workflow.jpg'
const columns = [
  { title: '参数', dataIndex: 'name' },
  { title: '值', dataIndex: 'value' },
];
const data = [
  {
    key: '1',
    name: '防护等级',
    value: 'IP65',
  },
  {
    key: '2',
    name: '工作温度',
    value: '-20～50℃',
  },
  {
    key: '3',
    name: '工作电压',
    value: '12V Type-c',
  },
  {
    key: '4',
    name: '功耗',
    value: '静默状态功率9w，识别状态功率14w~16w',
  },
  {
    key: '5',
    name: '视频数据输出格式',
    value: 'MP4（视频文件）+json（识别结果）',
  },
  {
    key: '6',
    name: '最小识别像素',
    value: '30*30像素',
  },
  {
    key: '7',
    name: '数据回传',
    value: '有线回传，支持内网穿透，支持配置回传地址',
  },
  {
    key: '8',
    name: '数据存储',
    value: '128G（可定制拓展）',
  },
  {
    key: '9',
    name: '鸟类物种识别方式',
    value: '本地边缘识别',
  },
  {
    key: '10',
    name: '安装方式',
    value: '螺丝，旁路连接至路由器',
  },
  {
    key: '11',
    name: '识别能力',
    value: '识别常见水鸟及部分林鸟，可进行个体追踪计数，常见物种识别率达85%，识别结果符合《中国生物物种名录》',
  },
]
</script>