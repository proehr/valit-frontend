import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import MyCourses from "../components/MyCourses.vue"

const routes = [
  {
    path: "/",
    component: Login,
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
    component:MyCourses,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
