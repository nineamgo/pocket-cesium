<template>
  <div id="root-container" ref="rootContainer" class="root-container">
    <mfCompass class="right-top-plugin" :viewer="homeStore.viewer"></mfCompass>
    <mfRuler class="right-bottom-plugin" :viewer="homeStore.viewer"></mfRuler>
    <mfCoord class="left-bottom-plugin" :viewer="homeStore.viewer"></mfCoord>



    <overlay :viewer="homeStore.viewer" v-for="(marker, index) in markers" :key="index" :longtitude="marker.longtitude"
      :latitide="marker.latitide" :height="marker.height">
      <!-- 自定义HTML内容 -->
      <div class="custom-panel">
        <h3>{{ marker.title }}</h3>
        <p>{{ marker.description }}</p>
        <button>交互按钮</button>
      </div>
    </overlay>
  </div>
</template>


<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useHomeStore } from '@/store/home'
import { MFCesium } from '@/core/cesiumCore'
import { init as initLayers } from '@/views/layers/index.ts'

import mfCompass from '@packages/compass/Index.vue'
import mfRuler from '@packages/ruler/Index.vue'
import mfCoord from '@packages/coord/Index.vue'
import overlay from '@packages/overlay/Index.vue'

import { Cartesian3, Color } from "cesium"
// import { mfCompass, mfRuler, mfCoord } from '@packages/index'
const homeStore = useHomeStore()
const rootContainer: any = ref(null);




const markers = ref([
  {
    longtitude: 116.39,
    latitide: 39.9,
    height: 0,

    title: "北京市",
    description: "中国首都"
  },
  {
    longtitude: 121.47,
    latitide: 31.23,
    height: 0,
    title: "上海市",
    description: "经济中心"
  }
  // 添加更多标记...
]);


onMounted(() => {
  let mfCesium = new MFCesium(rootContainer.value, {})
  homeStore.viewer = mfCesium.getViewer()
  initLayers()
  initOverLay()
});


const initOverLay = () => {
  // 添加一些基础实体
  markers.value.forEach(marker => {
    homeStore.viewer?.entities.add({
      position: Cartesian3.fromDegrees(marker.longtitude, marker.latitide, marker.height),
      point: { pixelSize: 10, color: Color.RED }
    });
  });
}


</script>

<style scoped src="./index.css"></style>