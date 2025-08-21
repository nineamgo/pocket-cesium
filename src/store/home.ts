import { Viewer } from 'cesium'
import { defineStore } from 'pinia'
interface HomeState {
  viewer: Viewer | undefined;

}

export const useHomeStore = defineStore('home', {
  state: (): HomeState => ({
    viewer: undefined
  }),
  getters: {

  },
  actions: {

  }
})



