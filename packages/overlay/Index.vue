<!-- components/CesiumHtmlMarker.vue -->
<template>
  <div ref="markerElement" v-show="isVisible" class="cesium-html-marker" :style="{
    left: `${screenPosition.x}px`,
    top: `${screenPosition.y}px`,
    position: 'absolute',
    // transform: 'translate(-50%, -100%)'
  }">
    <slot></slot> <!-- 支持自定义 HTML 内容 -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { Viewer, Cartesian3, SceneTransforms, Ray, } from 'cesium';

const props = defineProps({
  // position: { // 经纬度坐标 [经度, 纬度, 高度]
  //     type: Array,
  //     required: true
  // },
  longtitude: {
    type: Number,
  },
  latitide: {
    type: Number,
  },
  height: {
    type: Number,
  },
  viewer: { // Cesium Viewer 实例
    type: Viewer,

  }
});

const markerElement = ref(null);
const isVisible = ref(true);
const screenPosition = ref({ x: 0, y: 0 });



// 检查是否在地球背面
const checkVisibility = () => {
  if (!(props.viewer && props.longtitude && props.latitide && props.height)) return false;

  const scene = props.viewer.scene;
  const cartesian = Cartesian3.fromDegrees(props.longtitude, props.latitide, props.height);

  // 1. 检查是否在视野内
  const inView = Cartesian3.angleBetween(
    scene.camera.position,
    cartesian
  ) < Math.PI / 2;

  // 2. 检查是否被地球遮挡
  const ray = new Ray(scene.camera.position, Cartesian3.subtract(cartesian, scene.camera.position, new Cartesian3()));
  const intersection = scene.globe.pick(ray, scene);

  return inView && (!intersection ||
    Cartesian3.distance(intersection, cartesian) < 10);
};

// 更新屏幕位置
const updatePosition = () => {
  if (!(props.viewer && props.longtitude && props.latitide && props.height)) return false;
  const cartesian = Cartesian3.fromDegrees(props.longtitude, props.latitide, props.height);
  const canvasPosition = SceneTransforms.worldToWindowCoordinates(
    props.viewer.scene,
    cartesian
  );
  if (canvasPosition) {
    screenPosition.value = {
      x: canvasPosition.x,
      y: canvasPosition.y
    };
    isVisible.value = checkVisibility();
  } else {
    isVisible.value = false;
  }
};

// 注册场景渲染事件监听
let sceneRender: any;
onMounted(() => {
  sceneRender = props.viewer?.scene.postRender.addEventListener(updatePosition);
});

onUnmounted(() => {
  if (sceneRender) {
    props.viewer?.scene.postRender.removeEventListener(sceneRender);
  }
});

// 监听位置变化
watch(() => props.longtitude, updatePosition, { deep: true });
</script>

<style scoped>
.cesium-html-marker {
  pointer-events: auto;
  /* 允许交互 */
  z-index: 1000;
  /* 确保在Cesium画布上方 */
}
</style>