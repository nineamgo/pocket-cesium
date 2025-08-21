# cesium-pocket
 这是一个基于vue3的cesium应用组件库。

 ## 1.安装方式：
` npm i pocket-cesium` 

 ## 2.依赖组件：
``` 
npm i vue //vue3版本
npm i cesium
npm i vite-plugin-cesium
```

 ## 3.导入方式：
按需导入：

` import 'cesium-pocket/index.css'`
` import { mfCompass, mfRuler, mfCoord } from 'pocket-cesium' //罗盘、比例尺、实时坐标 `  
 

 ## 4.使用方式：
```
<!--html代码  传入cesium的viewer对象-->
<mfCompass class="right-top-plugin" :viewer="viewer"></mfCompass>
<mfRuler class="right-bottom-plugin" :viewer="viewer"></mfRuler>
<mfCoord class="left-bottom-plugin" :viewer="viewer"></mfCoord>


//css代码，根据自己项目设置，以下仅供参考
<style scoped>
.right-top-plugin {
  top: 20px;
  right: 5px;
}

.right-bottom-plugin {
  position: absolute;
  right: 10px;
  bottom: 10px;
}

.left-bottom-plugin {
  position: absolute;
  left: 0;
  bottom: 0;
}
</style> 
```