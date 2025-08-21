
import { WebMapTileServiceImageryProvider, Credit, ImageryLayer } from "cesium";
import { useHomeStore } from '@/store/home'
const homeStore = useHomeStore()


export const initTianMap = () => {
  const token = '5009401cc4e5a152feed77f742fe4481'

  const TDL_YX = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/img_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=img&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'img',
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: 'w',
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图影像'),
    maximumLevel: 18
  })

  const TDL_YXBJ = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/cia_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cia&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'cia',
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: 'w',
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图影像注记'),
    maximumLevel: 18
  })

  const TDL_SL = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/vec_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=vec&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'vec', //wmts请求的层名称
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: 'w',//用于WMTS请求的TileMatrixSet的标识符。
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图矢量'),
    maximumLevel: 18
  })

  const TDL_SLBJ = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/cva_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cva&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'vec', //wmts请求的层名称
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: 'w',//用于WMTS请求的TileMatrixSet的标识符。
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图矢量注记'),
    maximumLevel: 18
  })

  const TDL_DX = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/ter_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=ter&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'ter',
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: '11',
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图影像'),
    maximumLevel: 18
  })

  const TDL_DXBJ = new WebMapTileServiceImageryProvider({
    url: 'http://{s}.tianditu.gov.cn/cta_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cta&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=' + token,
    layer: 'cta',
    style: 'default',
    format: 'image/jpeg',
    tileMatrixSetID: 'w',
    subdomains: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
    credit: new Credit('天地图影像'),
    maximumLevel: 18
  })


  homeStore.viewer?.imageryLayers.addImageryProvider(TDL_YX) as ImageryLayer
  homeStore.viewer?.imageryLayers.addImageryProvider(TDL_YXBJ) as ImageryLayer
  let layer2 = homeStore.viewer?.imageryLayers.addImageryProvider(TDL_SL) as ImageryLayer
  let layer3 = homeStore.viewer?.imageryLayers.addImageryProvider(TDL_SLBJ) as ImageryLayer
  let layer4 = homeStore.viewer?.imageryLayers.addImageryProvider(TDL_DX) as ImageryLayer
  let layer5 = homeStore.viewer?.imageryLayers.addImageryProvider(TDL_DXBJ) as ImageryLayer

  layer2.show = false
  layer3.show = false
  layer4.show = false
  layer5.show = false
}