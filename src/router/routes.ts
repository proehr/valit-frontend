import { RouteRecordRaw } from "vue-router";
import BasisLayout from "../components/layout/BasisLayout.vue";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import LoginStudent from "../views/student/Login.vue";
import MyCourses from "../components/myCourses/MyCourses.vue";
import LiveFeedback from "../components/dashboard/LiveFeedback.vue";
import Overview from "../components/dashboard/Overview.vue";
import CoursDetail from "../components/myCourses/CoursDetail.vue";
import EvaluationDetail from "../components/evaluation/recurrent/EvaluationDetail.vue";
import EvaluationSummary from "../components/evaluation/answersSummary/Freetext.vue";
import Profile from "../views/Profile.vue";
import LiveFeedbackStudent from "../views/student/LiveFeedback.vue";
import EvaluationStudent from "../views/student/Evaluation.vue";
import Register from "../views/Register.vue";
import SemesterEvaluationDetail from "../components/evaluation/semester/SemesterEvaluationDetail.vue";
import SemesterEvaluationSummary from "../components/evaluation/semester/SemesterEvaluationSummary.vue";
import SemesterEvaluationParticipant from "../components/evaluation/semester/SemesterEvaluationParticipant.vue";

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
        path: "courses",
        component: MyCourses,
      },
      {
        path: "courses/:course_id",
        component: CoursDetail,
      },
      {
        path: "courses/:course_id/semesterevaluation",
        name: "SemesterEvalutionDetail",
        component: SemesterEvaluationDetail,
        children: [
          {
            path: "summary",
            component: SemesterEvaluationSummary,
            name: "SemesterEvalutionSummary",
          },
          {
            path: "participant",
            component: SemesterEvaluationParticipant,
            name: "SemesterEvalutionParticipant",
          },
          {
            path: "",
            redirect: { name: "SemesterEvalutionSummary" },
          },
        ],
      },
      {
        path: "courses/:course_id/evaluation/:evaluation_id",
        component: EvaluationDetail,
        children: [
          {
            path: "summary",
            component: EvaluationSummary,
            name: "EvaluationSummary",
          },
          {
            path: "participant",
            component: EvaluationSummary,
            name: "EvaluationParticipant",
          },
          {
            path: "question",
            component: EvaluationSummary,
            name: "EvaluationQuestion",
          },
          {
            path: "",
            redirect: { name: "EvaluationSummary" },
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
