<template>
  <div class="mafu-porket-ruler">
    {{ ruler }}
    <div class="mafu-porket-ruler-line"></div>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { Viewer, Cartesian2, Cartesian3 } from "cesium"
const ruler = ref('>10000公里')


const props = defineProps({
  viewer: {
    type: Viewer,
  },
})

const eventBounding = ref(false)
let cameraEvent: any = null
let timeMinSec = (new Date()).getTime()

onMounted(() => {
  nextTick(() => {
    init()
  })
});

const init = () => {
  cameraEvent = function () {
    timeMinSec = (new Date()).getTime()
    if (!eventBounding.value) {//postRender事件未注册
      eventBounding.value = true
      props.viewer?.scene.postRender.addEventListener(startEvent)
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

    if (!centerWorldPos) return;

    // 2. 计算100像素对应的实际距离
    const left = new Cartesian2(center.x - 50, center.y);
    const leftWorldPos = viewer.scene.camera.pickEllipsoid(left);

    const right = new Cartesian2(center.x + 50, center.y);
    const rightWorldPos = viewer.scene.camera.pickEllipsoid(right);

    let distance = 0
    if (leftWorldPos && rightWorldPos) {
      distance = Cartesian3.distance(leftWorldPos, rightWorldPos);
      if (distance > 1000) {
        ruler.value = (distance / 1000).toFixed(1) + '公里'
      } else {
        ruler.value = distance.toFixed(1) + '米'
      }
      const now = (new Date()).getTime()
      if (now - timeMinSec > 2000) {
        eventBounding.value = false
        props.viewer?.scene.postRender.removeEventListener(startEvent)
      }
    } else {
      ruler.value = '无法获取'
    }

  } else {
    throw new Error("没有正确的获取到viewer对象");
  }
}

onUnmounted(() => {
  props.viewer?.camera.changed.removeEventListener(cameraEvent)
})

</script>
<style scoped src="./index.css"></style>