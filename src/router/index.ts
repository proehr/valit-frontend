import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";

const routes = [
  {
    path: "/",
    component: Dashboard,
  },
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/dashboard",
    component: Dashboard,
    children: [
      {
        path: "test",
        component: Login,
      },
    ],
  },
  {
    path: "/my-courses",
    component: Dashboard,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
