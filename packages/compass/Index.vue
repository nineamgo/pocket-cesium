<template>
  <div ref="compassContainer" class="mafu-porket-compass" @click="resetClick">
  </div>
</template>
<script setup lang="ts">
import * as THREE from 'three';
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import AirModel from './Cesium_Air.glb'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Viewer, Math as CMath } from 'cesium';
import { throttle } from '../util/timmer'
const compassContainer: any = ref({})

const props = defineProps({
  viewer: {
    type: Viewer,
  },
  customTouch: {
    type: Boolean,
    default: false
  }
})


const emit = defineEmits(['resetClick'])
const eventBounding = ref(false)//判断高耗时的postRender事件是否存在

let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
let planeModel: any = null
let cameraEvent: any = null
let timeMinSec = (new Date()).getTime()

onMounted(() => {
  init()
});

const init = () => {
  nextTick(() => {
    initThree()
    loadPlane()
  })
}

const initThree = () => {
  camera.position.set(0, 0, -30);
  camera.lookAt(0, 0, 0);
  // 创建渲染器
  renderer.setSize(100, 100);
  compassContainer.value.appendChild(renderer.domElement);

  // 添加环境光
  const ambientLight = new THREE.AmbientLight(0xffffff, 2);
  scene.add(ambientLight);
  animate()
}

const loadPlane = () => {
  const loader = new GLTFLoader()
  loader.load(AirModel, (model) => {
    planeModel = model.scene
    planeModel.rotation.x -= Math.PI / 2
    scene.add(planeModel); // 将模型添加到场景中
    moveCamera()
  }, (xhr) => {
    console.info('已下载：' + (xhr.loaded / xhr.total * 100) + '%');
  }, (error) => {
    console.error('模型加载错误！', error);
  });
}

const animate = () => {
  requestAnimationFrame(animate);
  // 渲染场景
  renderer.render(scene, camera);
}

/**
 * 相机变化的总函数
 */


const moveCamera = () => {

  cameraEvent = function () {
    timeMinSec = (new Date()).getTime()
    if (!eventBounding.value) {//postRender事件未注册
      eventBounding.value = true
      props.viewer?.scene.postRender.addEventListener(throttledCallback)
    }
  }

  function callback() {
    let heading = props.viewer?.camera.heading
    let pitch = props.viewer?.camera.pitch
    // let roll = props.viewer?.camera.roll
    // planeModel.rotation.z = -roll
    planeModel.rotation.y = heading
    planeModel.rotation.x = pitch
    const now = (new Date()).getTime()
    if (now - timeMinSec > 2000) {
      eventBounding.value = false
      props.viewer?.scene.postRender.removeEventListener(throttledCallback)
    }
  }

  const throttledCallback = throttle(callback, 70);//节流70毫秒


  props.viewer?.camera.changed.addEventListener(cameraEvent)
}

const resetCamera = () => {
  props.viewer?.camera.setView({
    destination: props.viewer?.camera.position,
    orientation: {
      heading: 0,
      pitch: CMath.toRadians(-90),
      roll: 0
    }
  });
}

const resetClick = () => {
  if (props.customTouch) {//用户自定义点击事件
    emit('resetClick', null)
  } else {
    resetCamera()//默认直接重置相机
  }
}

onUnmounted(() => {
  props.viewer?.camera.changed.removeEventListener(cameraEvent)
})
</script>
<style src="./index.css" scoped></style>