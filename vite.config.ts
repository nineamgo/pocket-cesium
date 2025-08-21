import vue from '@vitejs/plugin-vue'
import path from 'path'
import dts from 'vite-plugin-dts'
import cesium from 'vite-plugin-cesium'
import { visualizer } from 'rollup-plugin-visualizer'

// const resolvePath = (p: string) => path.resolve(__dirname, './packages', p)

// https://vite.dev/config/
const webConfig = {
  plugins: [vue(), cesium()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@packages': path.resolve(__dirname, 'packages')
    },
  },
  assetsInclude: ["**/*.glb"],
  base: "/",
  server: {
    hmr: true, //热更新
    open: true,
    port: 10000,
    host: "0.0.0.0",
    headers: {},
  },
  build: {
  }
}


const libConfig = {
  plugins: [vue(), dts(), visualizer({
    open: true, // 注意这里要设置为true，否则无效，如果存在本地服务端口，将在打包后自动展示
    gzipSize: true,
    brotliSize: true
  }),],
  assetsInclude: ["**/*.glb"],
  publicDir: "./packages/static",
  build: {
    // cssMinify: true,
    // cssCodeSplit: true,//启用或禁用 CSS 代码拆分
    outDir: "packages-dist",
    // sourcemap: false,
    lib: {
      entry: path.resolve(__dirname, 'packages/index.ts'),
      name: "cesium-pocket",
      fileName: "cesium-pocket",
      formats: ['es'],
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      external: ["vue", "cesium"],
      output: {
        assetFileNames: (assetInfo: any) => {
          // 对于其他类型的文件，使用默认的命名规则
          if (assetInfo.name.endsWith(".css")) {
            return "index.css"; // 你想要的新文件名
          }
          return `[name].[hash][extname]`;
        },
        chunkFileNames: '[name]-[hash].js',
      },
    },
  }
}

export default (commandLineArgs: any) => {
  if (commandLineArgs.mode === "lib") {
    return libConfig;
  } else {
    return webConfig;
  }
};

