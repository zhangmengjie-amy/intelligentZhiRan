<template>
  <div class="contact-page">
    <div class="title"><img :src="smile" alt="smile" width="35px" height="35px"> 联系我们</div>
  <div class="content">
    <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5">
      地址: 北京市朝阳区科技园区
    </a-typography-paragraph>
    <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5">
      邮政编码: 100020
    </a-typography-paragraph>
    <a-typography-paragraph style="margin: 0; margin-top: 10px" :level="5">
      电话: 400-888-8888
    </a-typography-paragraph>
  </div>
  </div>
  
</template>

<style lang="less" scoped>


.content {
  border: 2px solid rgba(42, 162, 91, 1);
    padding: 20px;
      border-radius: 12px;
}

.contact-page {
  position: relative;
  margin-top: 50px;
  margin-left: 20px;
  margin-right: 20px;
  
  background-color: rgb(245, 245, 245);

.title {
  width: 200px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  top: -20px;
  left: 30px;
  padding: 0 20px;
  font-size: 28px;
  background-color: rgb(245, 245, 245);
  color: rgba(42, 162, 91, 1);
}
}
</style>

<script setup>
import smile from '@/assets/images/smile.svg'
</script>