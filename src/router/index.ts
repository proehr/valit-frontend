import { createRouter, createWebHistory } from "vue-router";
import BasisLayout from "@/components/layout/BasisLayout.vue";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import MyCourses from "../components/myCourses/MyCourses.vue";
import LiveFeedback from "../components/dashboard/LiveFeedback.vue";
import Overview from "../components/dashboard/Overview.vue";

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
    path: "/",
    component: BasisLayout,
    children: [
      {
        path: "/dashboard",
        component: Dashboard,
        children: [
          {
            path: "overview",
            component: Overview,
          },
          {
            path: "live-feedback",
            component: LiveFeedback,
          },
        ],
      },
      {
        path: "/my-courses",
        component: MyCourses,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
