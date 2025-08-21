<template>
  <section class="mafu-porket-coord">
    <div> 经度：{{ lontitude }}</div>
    <div> 维度：{{ latitude }}</div>
  </section>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from "vue";
import { Viewer, Cartesian2, Cartographic, Math as CMath } from "cesium"

const props = defineProps({
  viewer: {
    type: Viewer,
  },
  customStyle: {
    default: {},
    type: Object
  }
})

const lontitude = ref('')
const latitude = ref('')
// const eventBounding = ref(false)
let cameraEvent: any = null
let timeMinSec = (new Date()).getTime()
let sceneRender: any

onMounted(() => {
  nextTick(() => {
    init()
  })
});



const init = () => {
  cameraEvent = function () {
    timeMinSec = (new Date()).getTime()
    if (!sceneRender) {//postRender事件未注册
      // eventBounding.value = true
      sceneRender = props.viewer?.scene.postRender.addEventListener(startEvent)
    }
  }
  cameraEvent()
  props.viewer?.camera.changed.addEventListener(cameraEvent)
}

const startEvent = () => {
  let viewer = props.viewer
  if (viewer) {
    // 1. 获取屏幕中心点世界坐标
    const canvas: HTMLCanvasElement = viewer.scene.canvas as HTMLCanvasElement;
    const center = new Cartesian2(canvas.width / 2, canvas.height / 2);
    const centerWorldPos = viewer.scene.camera.pickEllipsoid(center);
    if (centerWorldPos) {
      let cartographic = Cartographic.fromCartesian(centerWorldPos)
      lontitude.value = CMath.toDegrees(cartographic.longitude).toFixed(4)
      latitude.value = CMath.toDegrees(cartographic.latitude).toFixed(4)
    } else {
      lontitude.value = '无法获取'
      latitude.value = '无法获取'
    }

    const now = (new Date()).getTime()
    if (now - timeMinSec > 2000) {
      console.log('----相机2秒无变化注销postRender----')
      props.viewer?.scene.postRender.removeEventListener(startEvent)
    }
  } else {
    throw new Error("没有正确获取到viewer对象");
  }
}

onUnmounted(() => {
  if (sceneRender) {
    props.viewer?.camera.changed.removeEventListener(cameraEvent)
  }

})
</script>
<style scoped src="./index.css"></style>