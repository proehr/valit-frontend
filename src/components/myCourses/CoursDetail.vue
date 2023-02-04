<template>
  <template v-if="!isLoading">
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
        <CoursRatingCard :answers="mergedRatingAnswers ?? []" />
      </div>
      <div class="col-xs-12 col-sm">
        <StudentAttendanceCard :attendance="attendancePercentage" />
      </div>
      <div class="col-xs-12 col-sm-12 col-md">
        <SuggestionsCard :suggestions="suggestions" />
      </div>
    </div>
    <div class="q-mt-xl q-mb-md text-subtitle1">Recurrent Evaluations</div>
    <q-table
      row-key="name"
      :columns="columnsTable"
      :rows="recurrentEvaluations"
      @row-click="handleRowClick"
    />
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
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
import { Evaluation } from "src/models/evaluation";
import { Answer, Question } from "src/models/question";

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
      recurrentEvaluations: [] as Evaluation[],
      semesterEvaluation: {} as Evaluation,
      isLoading: true,
    };
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) return;

    const url = `http://localhost:8080/api/courses/${this.$route.params.course_id}/all-evaluations`;
    const { data, isError, errorMessage } = await useFetch<Evaluation[]>(url, {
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
    this.isLoading = false;

    const evaluations = data.value as Evaluation[];
    this.recurrentEvaluations = evaluations.filter(
      (evaluation: Evaluation) => evaluation.type === "REGULAR"
    );
    this.semesterEvaluation = evaluations.filter(
      (evaluation: Evaluation) => evaluation.type === "FINAL"
    )[0];
  },
  computed: {
    mergedRatingAnswers() {
      const courseRatingQuestion = this.semesterEvaluation.questions.filter(
        (question: Question) => question.questionPosition == 1
      )[0];

      if (!courseRatingQuestion) return;
      const mergedAnswers = [0, 0, 0, 0, 0];
      courseRatingQuestion.answers.forEach(function (element: Answer) {
        mergedAnswers[element.value as number] =
          (mergedAnswers[element.value as number] || 0) + 1;
      });
      return mergedAnswers;
    },
    attendancePercentage() {
      const courseAttendanceQuestion = this.semesterEvaluation.questions.filter(
        (question: Question) => question.questionPosition == 19
      )[0];

      if (!courseAttendanceQuestion) return;
      const visitedOften = courseAttendanceQuestion.answers.filter(
        (answer: Answer) => {
          return answer.value === 3 || answer.value === 4;
        }
      );
      return Math.round(
        (visitedOften.length / courseAttendanceQuestion.answers.length) * 100
      );
    },
    suggestions() {
      const courseSuggestionsQuestion =
        this.semesterEvaluation.questions.filter(
          (question: Question) => question.questionPosition == 4
        )[0];

      if (!courseSuggestionsQuestion) return;
      return courseSuggestionsQuestion.answers.slice(0, 3);
    },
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
    handleRowClick(_evt: Event, row: { id: any }, _index: number) {
      console.log(row);
      this.$router.push(`${this.$route.path}/evaluation/${row.id}/summary`);
    },
    goToSemesterEvaluation() {
      this.$router.push(`${this.$route.path}/semesterevaluation`);
    },
  },
};
</script>
