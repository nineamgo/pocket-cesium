import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  routes: [
    {
      path: "/",
      redirect: "/index",
      //组件名称
    }, {
      path: "/index",
      name: "index",
      component: () => import("@/views/home.vue"),
    },
  ],
  history: createWebHistory(import.meta.env.BASE_URL),
});

// router.beforeEach((to, from, next) => {
//   console.log("路由守卫：", to, from);
//   next();
// });
