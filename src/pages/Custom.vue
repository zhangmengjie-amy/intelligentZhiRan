<template>
  <div style="padding: 30px 20px; background-color: rgb(245, 245, 245)">
    <a-divider dashed
      ><a-typography-title :level="3" style="margin: 0; color: rgba(42, 162, 91, 1)"
        >生态大数据平台</a-typography-title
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
              minHeight: '500px',
              backgroundImage: `url(${productDevice})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
            }"
          ></div>
        </a-flex>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="12">
        <a-flex
          vertical
          style="background-color: #fff; padding: 30px; border-radius: 15px; height: 100%"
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
            >生态大数据平台</a-typography-title
          >
          <a-typography-paragraph
            style="margin: 0; margin-top: 10px"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="生态大数据平台是一个综合性的管理系统，由数据层、业务层、应用层及用户层组成。平台旨在整合多源生态数据，包括来自红外相机、影像、声音、环境传感器以及调查队、护林员和公众的观测数据，同时融合土地利用、植被图、卫星影像等基础资源数据。通过业务层实现硬件管理、权限管理和数据挖掘，应用层利用大屏和小程序等方式展示业务数据，用户可通过应用层进行数据管理。管理部门能够通过移动端设备或台式电脑访问平台，获取统计指标和决策支持，最终实现“一张图、一个库、一套数”的目标，提升生态资源监督管理水平，推动多维度、全天候、全覆盖的监管监测工作。"
          >
          </a-typography-paragraph>
          <a-typography-title :level="3" style="margin-top: 40px; color: rgb(42, 162, 91)"
            >产品功能</a-typography-title
          >
          <ul
            class="product-list"
            style="line-height: 30px; margin: 0; padding-left: 20px"
          >
            <li>
              汇聚并统一管理红外相机、传感器、人工观测、卫星影像、土地利用图等多源异构的生态数据，形成标准化的核心数据库。
            </li>
            <li>
              提供数据挖掘与分析能力，对海量生态数据进行处理、建模和趋势分析，生成关键统计指标与洞察。
            </li>
            <li>
              通过指挥中心大屏、电脑端及移动小程序等多种形式，动态、直观地展示生态数据和业务分析结果。
            </li>
            <li>
              实现对生物多样性、生态环境质量的动态监测，并基于模型进行异常预警和趋势预测，防患于未然。
            </li>
            <li>
              提供专业的综合评估报告和数据分析看板，为生态资源管理、保护成效评估提供科学的决策依据。
            </li>
            <li>
              将全部生态要素、监测数据与管理信息整合在统一的可视化地图上，实现“一图统览、一图决策”。
            </li>
            <li>
              集成硬件设备管理功能，并配备完善的用户权限管理体系，确保平台数据安全与操作合规。
            </li>
            <li>
              支撑多维度、全天候、无死角的数据采集与监控业务，实现对保护地生态资源的全面、持续监管。
            </li>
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
import productDevice from "@/assets/images/product-device.jpg";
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
