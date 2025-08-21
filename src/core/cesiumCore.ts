
import { Viewer, Entity, Math as CMath, Cartesian3, HeadingPitchRange } from "cesium"



export class MFCesium {
  myOptions = {
    imageryProvider: false,
    geocoder: false, //是否显示地名查找控件
    homeButton: false,
    sceneModePicker: false, //是否显示投影方式控件    二三维
    baseLayerPicker: false, //是否显示图层选择控件   底图
    navigationHelpButton: false, //是否显示帮助信息控件
    animation: false, //是否显示动画控件
    timeline: false, //是否显示时间线控件
    fullscreenButton: false,
    vrButton: false,
    shadows: false, //影子
    selectionIndicator: false, //双击选中实体跟随
    infoBox: false,
  };
  viewer: Viewer | null = null
  constructor(dom: HTMLElement, options: any) {
    let resultOptions = Object.assign(this.myOptions, options)
    this.viewer = new Viewer(dom, resultOptions);
    //Element类型强制转换成HTMLElement类型
    let creditContainer: HTMLElement = this.viewer.cesiumWidget.creditContainer as HTMLElement
    creditContainer.style.display = 'none';//隐藏ceisum标识
  }

  public getViewer(): Viewer {
    if (this.viewer) {
      return this.viewer
    } else {
      throw new Error("viewer没有被正确的初始化");
    }
  }



  /**
   * 飞行动画
   * @param lon 
   * @param lat 
   * @param height 
   * @param duration 
   * @param headingDegree 
   * @param pitchDegree 
   */
  public flyTo(lon: number, lat: number, height: number, duration = 1500, headingDegree: 0, pitchDegree: -90): void {
    let position = Cartesian3.fromDegrees(lon, lat, height)
    this.viewer?.camera.flyTo({
      destination: position,
      orientation: {
        heading: CMath.toRadians(headingDegree),
        pitch: CMath.toRadians(pitchDegree),
        roll: 0.0
      },
      duration: duration
    });
  }

  /**
   * 
   * @param lon 快速定位
   * @param lat 
   * @param height 
   * @param headingDegree 
   * @param pitchDegree 
   */
  public setView(lon: number, lat: number, height: number, headingDegree: 0, pitchDegree: -90): void {
    let position = Cartesian3.fromDegrees(lon, lat, height)
    this.viewer?.camera.setView({
      destination: position,
      orientation: {
        heading: CMath.toRadians(headingDegree),
        pitch: CMath.toRadians(pitchDegree),
        roll: 0.0
      }
    });
  }

  /**
   * 旋转查看
   * @param lon 
   * @param lat 
   * @param height 
   * @param offsetX 
   * @param offsetY 
   * @param offsetZ 
   */
  public lookAt(lon: number, lat: number, height: number, offsetX: 1000, offsetY: 1000, offsetZ: 1000): void {
    let position = Cartesian3.fromDegrees(lon, lat, height)
    this.viewer?.camera.lookAt(
      position,                     // 目标点
      new Cartesian3(offsetX, offsetY, offsetZ) // 相机相对于目标点的偏移量（x, y, z）
    );
  }


  /**
   * 快速定位实体
   * @param entity 
   * @param headingDegree 
   * @param pitchDegree 
   * @param roll 
   */
  public zoomTo(entity: Entity, headingDegree: 0, pitchDegree: -90, roll: 0): void {
    this.viewer?.zoomTo(entity, new HeadingPitchRange(
      CMath.toRadians(headingDegree),
      CMath.toRadians(pitchDegree),
      CMath.toRadians(roll)));
  }
}

