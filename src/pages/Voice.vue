<template>
  <div style="padding: 30px 20px; background-color: rgb(245, 245, 245)">
    <a-divider dashed
      ><a-typography-title :level="3" style="margin: 0; color: rgba(42, 162, 91, 1)"
        >动物声纹监测与智能识别设备</a-typography-title
      ></a-divider
    >
    <!-- <a-typography-paragraph style="margin: 0; text-align: center;" :level="5" :ellipsis="{ rows: 2 }"
            content="设备型号：HABITAT102">
        </a-typography-paragraph> -->
    <a-row style="margin-top: 15px; display: flex; flex-wrap: wrap; align-items: stretch">
      <a-col :xs="24" :sm="12" :lg="12">
        <a-flex
          vertical
          :style="{
            height: '100%',
            backgroundColor: '#fff',
            margin: '0 15px 15px 0',
            padding: '15px',
            borderRadius: '15px',
          }"
        >
          <div
            :style="{
              height: '480px',
              backgroundImage: `url(${voiceDevice1})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
            }"
          ></div>

          <a-typography-paragraph
            style="margin: 0; text-align: center"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="边缘计算版和非边缘计算版"
          >
          </a-typography-paragraph>
        </a-flex>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="12">
        <a-flex
          vertical
          style="background-color: #fff; padding: 50px; border-radius: 15px; height: 100%"
        >
          <a-typography-title
            :level="2"
            style="
              margin: 0;
              padding-bottom: 10px;
              border-bottom: 3px solid rgb(42, 162, 91);
              color: #2c3e50;
            "
            align="center"
            >声纹传感器</a-typography-title
          >
          <a-typography-paragraph
            style="margin: 0; margin-top: 10px"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="适用于鸟类、哺乳动物、两栖动物及鸣虫监测，可调查其分布和活动节律，结合相关模型估计种群密度，安装限制小，应用广泛。带4G/5G/WIFI网络模块，具备同时多路拾音功能，接入边缘设备进行采集，可以调整录音频率和时长。"
          >
          </a-typography-paragraph>
          <a-typography-title :level="3" style="margin-top: 40px; color: rgb(42, 162, 91)"
            >产品特点</a-typography-title
          >
          <ul
            class="product-list"
            style="line-height: 30px; margin: 0; padding-left: 20px"
          >
            <li>支持4G/5G/WIFI网络连接，实现远程数据传输</li>
            <li>具备多路同步拾音功能，提高监测效率</li>
            <li>可灵活调整录音频率和时长，满足不同监测需求</li>
            <li>提供边缘计算版和非边缘计算版两种选择</li>
            <li>边缘计算版：立柱安装，在边缘端进行声音识别，筛选有效声音回传</li>
            <li>非边缘计算版：小型采集设备，声控触发，实时回传，服务器端识别</li>
            <li>安装方便，适应各种野外环境</li>
            <li>可直接接入客户现有系统，实现数据整合</li>
          </ul>
        </a-flex>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped>
.ant-table-striped :deep(.table-striped) td {
  background-color: #fafafa;
}

.product-list li::marker {
  list-style: inside disc;
  color: rgb(42, 162, 91);
}
</style>

<script setup>
import { ref } from "vue";
import voiceFunction from "@/assets/images/voice-function.png";
import voiceDevice1 from "@/assets/images/voice-device.jpg";
import voiceDevice2 from "@/assets/images/voice-device2.png";
import voiceWorkflow from "@/assets/images/voice-workflow.jpg";
const columns = [
  { title: "参数", dataIndex: "name" },
  { title: "值", dataIndex: "value" },
];
const data = [
  {
    key: "1",
    name: "防护等级",
    value: "IP44",
  },
  {
    key: "2",
    name: "工作温度",
    value: "-20～50℃",
  },
  {
    key: "3",
    name: "工作电压",
    value: "12V",
  },
  {
    key: "4",
    name: "声音通道数",
    value: "2通道",
  },
  {
    key: "5",
    name: "声音数据输出格式",
    value: "wav+json",
  },
  {
    key: "6",
    name: "数据回传",
    value: "网口RJ45连接，支持配置回传地址",
  },
  {
    key: "7",
    name: "位置信息",
    value: "支持GPS位置定位",
  },
  {
    key: "8",
    name: "时间同步",
    value: "支持GPS时间同步",
  },
  {
    key: "9",
    name: "鸟类物种识别方式",
    value: "边缘端识别",
  },
  {
    key: "10",
    name: "鸟类物种识别数量",
    value: "≥1000种",
  },
  {
    key: "11",
    name: "安装方式",
    value: "螺丝",
  },
];
</script>
