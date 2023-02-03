<template>
  <HeaderLayout
    v-if="Object.keys(course).length > 0"
    secondaryButtonTitle="Go to live"
    primaryButtonTitle="Edit Course"
    :title="course.name"
    @primaryActionClick="showEditCourse = true"
    @secondaryActionClick="$router.push('/dashboard/live-feedback')"
    :goBack="true"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-x-lg q-gutter-y-sm">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
          <div>{{ courseDateFormatted }}</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          {{ course.studentCount }} participants
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_school" color="grey-5" class="q-mr-sm" />
          {{ course.degree }}
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_calendar_today" color="grey-5" class="q-mr-sm" />
          {{ course.semester?.semesterName }}
        </div>
      </div>
    </template>
  </HeaderLayout>
  <div class="row justify-between items-baseline">
    <div class="q-my-md text-subtitle1">Semesterevaluation</div>
    <div
      class="q-my-md text-body2 cursor-pointer"
      @click="goToSemesterEvaluation"
    >
      Show details
    </div>
  </div>
  <div class="row q-col-gutter-md">
    <div class="col-xs-12 col-sm">
      <CoursRatingCard />
    </div>
    <div class="col-xs-12 col-sm">
      <StudentAttendanceCard />
    </div>
    <div class="col-xs-12 col-sm-12 col-md">
      <SuggestionsCard />
    </div>
  </div>

  <div class="q-mt-xl q-mb-md text-subtitle1">Recurrent Evaluations</div>
  <q-table
    row-key="name"
    :columns="columnsTable"
    :rows="evaluations"
    @row-click="handleRowClick"
  />

  <EditCreateCourse
    v-model="showEditCourse"
    :key="editCourseKey"
    @forceRerender="forceRerenderDialog"
  />
</template>

<script lang="ts">
import type { QTableProps } from "quasar";
import HeaderLayout from "../../components/layout/HeaderLayout.vue";
import CoursRatingCard from "./semesterEvaluation/CoursRatingCard.vue";
import StudentAttendanceCard from "./semesterEvaluation/StudentAttendanceCard.vue";
import SuggestionsCard from "./semesterEvaluation/SuggestionsCard.vue";
import EditCreateCourse from "../dialogs/CourseEditModal.vue";
import { useFetch } from "../../hooks/useFetch";
import { useUserStore } from "src/stores/user";
import { Course, formatWeekday, Weekday } from "../../models/course";
import moment from "moment";

export default {
  components: {
    HeaderLayout,
    CoursRatingCard,
    StudentAttendanceCard,
    SuggestionsCard,
    EditCreateCourse,
  },
  data() {
    return {
      showEditCourse: false,
      editCourseKey: 1,
      course: {} as Course,
      evaluations: [],
      courseDateFormatted: "",
    };
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) return;

    const courseUrl = `http://localhost:8080/api/courses/${this.$route.params.course_id}`;
    const {
      data: courseData,
      isError: courseIsError,
      errorMessage: courseErrorMessage,
    } = await useFetch(courseUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${store.user.token}`,
      },
    });

    if (courseIsError.value) {
      console.log(courseErrorMessage.value);
      return;
    }

    this.course = courseData.value as Course;
    const timeStart = moment(this.course.timeStart, "HH:mm:ss").format("hh:mm");
    const timeEnd = moment(this.course.timeEnd, "HH:mm:ss").format("hh:mm");
    this.courseDateFormatted = `
    ${this.formatWeekday(this.course.weekday)}
              ${timeStart}
              -
              ${timeEnd}
               |
               ${this.course.interval.toLocaleLowerCase()}`;

    const evaluationsUrl = `http://localhost:8080/api/courses/${this.$route.params.course_id}/all-evaluations`;
    const {
      data: evaluationData,
      isError: evaluationIsError,
      errorMessage: evaluationErrorMessage,
    } = await useFetch(evaluationsUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${store.user.token}`,
      },
    });

    if (evaluationIsError.value) {
      console.log(evaluationErrorMessage.value);
      return;
    }

    this.evaluations = evaluationData.value as [];
  },
  computed: {
    columnsTable(): QTableProps["columns"] {
      return [
        {
          name: "name",
          label: "Name",
          field: (row) => row.title, // row.name
          align: "left",
          headerStyle: "font-weight: 600",
          style: "width: 400px",
        },
        {
          name: "numberParticipants",
          label: "Number of participants",
          field: (row) => `${row.questions.length}/${this.course.studentCount}`,
          // row.numberParticipants
          align: "left",
          headerStyle: "font-weight: 600",
          style: "width: 200px",
        },
        {
          name: "date",
          label: "Date",
          field: (row) => row.date,
          align: "left",
          headerStyle: "font-weight: 600",
          style: "width: 200px",
        },
      ];
    },
  },
  methods: {
    forceRerenderDialog() {
      this.editCourseKey += 1;
    },
    handleRowClick(_evt: any, row: { id: any }, _index: any) {
      this.$router.push(`${this.$route.path}/evaluation/${row.id}/summary`);
    },
    goToSemesterEvaluation() {
      this.$router.push(`${this.$route.path}/semesterevaluation`);
    },
    formatWeekday(weekday: string) {
      return formatWeekday(weekday as Weekday);
    },
  },
};
</script>
