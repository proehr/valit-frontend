import { RouteRecordRaw } from 'vue-router';
import BasisLayout from "../components/layout/BasisLayout.vue";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import LoginStudent from "../views/student/Login.vue";
import MyCourses from "../components/myCourses/MyCourses.vue";
import LiveFeedback from "../components/dashboard/LiveFeedback.vue";
import Overview from "../components/dashboard/Overview.vue";
import CoursDetail from "../components/myCourses/CoursDetail.vue";
import EvaluationDetail from "../components/Evaluation/EvaluationDetail.vue";
import EvaluationSummary from "../components/Evaluation/EvaluationSummary.vue";
import Profile from "../views/Profile.vue";
import LiveFeedbackStudent from "../views/student/LiveFeedback.vue";
import EvaluationStudent from "../views/student/Evaluation.vue";
import Register from "../views/Register.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: LoginStudent,
  },
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/register",
    component: Register,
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
            name: "overview",
          },
          {
            path: "live-feedback",
            component: LiveFeedback,
          },
          {
            path: "",
            redirect: { name: "overview" },
          },
        ],
      },
      {
        path: "courses/:coursid",
        component: CoursDetail,
      },
      {
        path: "courses",
        component: MyCourses,
      },
      {
        path: "/evaluation/:evaluationid",
        component: EvaluationDetail,
        children: [
          {
            path: "summary",
            component: EvaluationSummary,
            name: "summary",
          },
          {
            path: "participant",
            component: EvaluationSummary,
          },
          {
            path: "question",
            component: EvaluationSummary,
          },
          {
            path: "",
            redirect: { name: "summary" },
          },
        ],
      },
      {
        path: "/profile",
        component: Profile,
      },
    ],
  },
  {
    path: "/live/:id",
    children: [
      {
        path: "feedback",
        component: LiveFeedbackStudent,
      },
      {
        path: "evaluation",
        component: EvaluationStudent,
      },
    ],
  },
];

export default routes;
