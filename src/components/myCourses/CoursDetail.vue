<template>
  <HeaderLayout
    secondaryButtonTitle="Go to live"
    primaryButtonTitle="Edit Course"
    :title="course.name"
    @primaryActionClick="showEditCourse = true"
    @secondaryActionClick="$router.push('/dashboard/live-feedback')"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-x-lg q-gutter-y-sm">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
          <div>Mo, 14:00-15:30 | weekly</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          20 participants
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_school" color="grey-5" class="q-mr-sm" />
          Mediendesigninformatik
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_calendar_today" color="grey-5" class="q-mr-sm" />
          WiSe 2022/23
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
      course: {
        name: "Media Programming",
      },
      evaluations: [],
    };
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) return;

    const url = `http://localhost:8080/api/courses/${this.$route.params.course_id}/all-evaluations`;
    const { data, isError, errorMessage } = await useFetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${store.user.token}`,
      },
    });

    if (isError.value) {
      console.log(errorMessage.value);
      return;
    }

    this.evaluations = data.value as [];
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
          field: (row) => row.numberParticipants, // row.numberParticipants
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
  },
};
</script>
