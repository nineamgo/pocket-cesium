

import './compass/index.css'
import './ruler/index.css'
import './coord/index.css'

import mfCompass from './compass/Index.vue'
import mfRuler from './ruler/Index.vue'
import mfCoord from './coord/Index.vue'

import type { App } from 'vue'
// 全量导出
export default {
  mfCompass, mfRuler, mfCoord
}

// 单独导出（支持按需引入）
export { mfCompass, mfRuler, mfCoord }


const components = [mfCompass, mfRuler, mfCoord]


const install = (app: App) => {
  components.map((component: any) => {
    app.use(component);
  });
  return app
};

console.info(install);
