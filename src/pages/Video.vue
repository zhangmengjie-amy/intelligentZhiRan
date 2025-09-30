<template>
  <div style="padding: 30px 20px; background-color: rgb(245, 245, 245)">
    <a-divider dashed
      ><a-typography-title :level="3" style="margin: 0; color: rgba(42, 162, 91, 1)"
        >动物视频监测设备</a-typography-title
      ></a-divider
    >
    <!-- <a-typography-paragraph style="margin: 0; text-align: center;" :level="5" :ellipsis="{ rows: 2 }"
            content="设备型号：HABITAT102">
        </a-typography-paragraph> -->
    <a-row style="margin-top: 15px; display: flex; flex-wrap: wrap; align-items: stretch">
      <a-col :xs="24" :sm="12" :lg="12">
        <a-flex style="height: 100%">
          <a-flex
            vertical
            :style="{
              flex: 1,
              height: '100%',
              backgroundColor: '#fff',
              margin: '0 15px 0 0',
              padding: '15px',
              borderRadius: '15px',
            }"
          >
            <div
              :style="{
                height: '480px',
                backgroundImage: `url(${lowSpeedDevice})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
                backgroundRepeat: 'no-repeat',
              }"
            ></div>
            <a-typography-paragraph
              style="margin: 0; text-align: center"
              :level="5"
              :ellipsis="{ rows: 2 }"
              content="低速云台版"
            >
            </a-typography-paragraph
          ></a-flex>
          <a-flex
            vertical
            :style="{
              flex: 1,
              height: '100%',
              backgroundColor: '#fff',
              margin: '0 15px 0 0',
              padding: '15px',
              borderRadius: '15px',
            }"
          >
            <div
              :style="{
                height: '480px',
                backgroundImage: `url(${highSpeedDevice})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
                backgroundRepeat: 'no-repeat',
              }"
            ></div>
            <a-typography-paragraph
              style="margin: 0; text-align: center"
              :level="5"
              :ellipsis="{ rows: 2 }"
              content="高速云台版"
            >
            </a-typography-paragraph
          ></a-flex>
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
            >视频传感器</a-typography-title
          >
          <a-typography-paragraph
            style="margin: 0; margin-top: 10px"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="这款视频传感器专为开阔地区生态监测设计，用于监测大型哺乳动物和鸟类，调查其分布和活动节律，并结合模型估测种群密度。它支持360度扫描、录像和拍照，具备变焦功能，可接入生态专网，并提供低速云台和高速云台两种版本，适应不同场景需求。"
          >
          </a-typography-paragraph>
          <a-typography-title :level="3" style="margin-top: 40px; color: rgb(42, 162, 91)"
            >产品特点</a-typography-title
          >
          <ul
            class="product-list"
            style="line-height: 30px; margin: 0; padding-left: 20px"
          >
            <li>
              可监测识别大型水鸟、陆禽300多类，像素（宽）256以上个体识别准确率85%以上。
            </li>
            <li>
              可预设位置，通过任务控制传感器扫描监测目标区域，自动捕捉目标物种，进行拍照或录像。
            </li>
            <li>对影像进行目标识别，统计物种及个体数量。</li>
            <li>高速云台版本可对快速飞行目标进行追踪。</li>
            <li>具备IP66野外防水防虫功能。</li>
            <li>支持太阳能或市电供电。</li>
          </ul>
        </a-flex>
      </a-col>
    </a-row>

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
              minHeight: '480px',
              backgroundImage: `url(${redDevice})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
            }"
          ></div>

          <a-typography-paragraph
            style="margin: 0; text-align: center"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="红外相机"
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
            >红外相机</a-typography-title
          >
          <a-typography-paragraph
            style="margin: 0; margin-top: 10px"
            :level="5"
            :ellipsis="{ rows: 2 }"
            content="红外相机专用于监测稀有或隐蔽活动的大中型哺乳动物和鸟类，可调查其分布与活动节律，并结合模型估测种群密度。设备配备4G/5G/WIFI模块，支持红外触发拍照和录像，能接入生态专网实时回传数据，具备智能识别、强耐用性及太阳能供电等功能，适用于野外长期监测。"
          >
          </a-typography-paragraph>
          <a-typography-title :level="3" style="margin-top: 40px; color: rgb(42, 162, 91)"
            >产品功能</a-typography-title
          >
          <ul
            class="product-list"
            style="line-height: 30px; margin: 0; padding-left: 20px"
          >
            <li>适用于监测稀有或活动隐蔽的大、中型哺乳动物和鸟类。</li>
            <li>可调查其分布和活动节律，结合相关模型估测种群密度。</li>
            <li>带有4G/5G/WIFI模块，具备红外触发拍照和录像功能。</li>
            <li>可接入生态专网实时回传数据。</li>
            <li>
              基于图像智能识别模型，可监测识别大型哺乳动物和陆禽400多类，可有效筛掉无效图片。
            </li>
            <li>
              强抗冷热冲击性能，超强稳定性，IP68防水防尘设计，可进行5米以上深水浸泡试验，由电池和太阳能供电。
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
import lowSpeedDevice from "@/assets/images/low-speed-device.jpg";
import highSpeedDevice from "@/assets/images/high-speed-device.png";
import redDevice from "@/assets/images/red-device.png";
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
