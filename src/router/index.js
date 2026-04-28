import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    component: () => import("../views/Home.vue")
  },
  {
    path: "/products",
    component: () => import("../views/ProductsList.vue")
  }
];

export default createRouter({
  history: createWebHistory(),
  routes
});