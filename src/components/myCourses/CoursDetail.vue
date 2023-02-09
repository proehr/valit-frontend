<template>
  <template v-if="!isLoading">
    <HeaderLayout
      v-if="Object.keys(course).length > 0"
      :secondaryButtonTitle="$t('liveFeedbackGoToLive')"
      :primaryButtonTitle="$t('mycoursesEditCourse')"
      :title="course.name"
      @primaryActionClick="editCourse()"
      @secondaryActionClick="$router.push('/dashboard/live-feedback')"
      :goBack="true"
    >
      <template v-slot:subTitle>
        <div class="row q-gutter-x-lg q-gutter-y-sm">
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
            <div>{{ formatCourseTime(course) }}</div>
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_group" color="grey-5" class="q-mr-sm" />
            {{ course.studentCount }} {{ $t("participantNumber") }}
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_school" color="grey-5" class="q-mr-sm" />
            {{ formatProgram(course) }}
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
        v-if="
          semesterEvaluation &&
          Object.keys(semesterEvaluation).length > 0 &&
          semesterEvaluation.questions[0].answers.length > 0
        "
        class="q-my-md text-body2 cursor-pointer"
        @click="goToSemesterEvaluation"
      >
        Show details
      </div>
    </div>
    <template
      v-if="
        semesterEvaluation &&
        Object.keys(semesterEvaluation).length > 0 &&
        semesterEvaluation.questions[0].answers.length > 0
      "
    >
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
    </template>
    <div
      v-else
      class="empty-semester rounded-borders q-py-lg flex items-center column"
    >
      <div class="text-bold q-mb-sm">No semester evluation data available</div>
      <div class="text-grey-5 q-mb-sm">
        The semester evaluation did not take place yet. At the end of the
        semester, your students' answers will be visible here.
      </div>
    </div>

    <div class="q-mt-xl q-mb-md text-subtitle1">Recurrent Evaluations</div>
    <q-table
      row-key="name"
      class="evaluation-table"
      :grid="$q.screen.xs"
      :columns="columnsTable"
      :rows="recurrentEvaluations"
      @row-click="handleRowClick"
    />
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
  <EditCreateCourse
    v-model="showEditCreateCourse"
    :key="editCreateCourseKey"
    :selectCourseId="courseId"
    @forceRerender="forceRerenderDialog"
    @closeDialog="closeEditDialog"
  />
</template>

<script lang="ts">
import moment from "moment";
import type { QTableProps } from "quasar";
import HeaderLayout from "../../components/layout/HeaderLayout.vue";
import CoursRatingCard from "./semesterEvaluation/CoursRatingCard.vue";
import StudentAttendanceCard from "./semesterEvaluation/StudentAttendanceCard.vue";
import SuggestionsCard from "./semesterEvaluation/SuggestionsCard.vue";
import EditCreateCourse from "../dialogs/CourseEditModal.vue";
import { useFetch } from "../../hooks/useFetch";
import { useUserStore } from "src/stores/user";
import {
  Course,
  formatCourseTime,
  formatWeekday,
  formatProgram,
  Weekday,
} from "../../models/course";
import { Evaluation, EVALUATION_TYPE } from "src/models/evaluation";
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
      showEditCreateCourse: false,
      editCreateCourseKey: 1,
      course: {} as Course,
      recurrentEvaluations: [] as Evaluation[],
      semesterEvaluation: {} as Evaluation,
      isLoading: true,
      courseId: null as any,
    };
  },
  async mounted() {
    this.getCourse();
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
      const courseAttendanceQuestion = this.semesterEvaluation.questions[18];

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
      const courseSuggestionsQuestion = this.semesterEvaluation.questions[3];

      if (!courseSuggestionsQuestion) return;
      return courseSuggestionsQuestion.answers.slice(0, 3);
    },
    columnsTable(): QTableProps["columns"] {
      return [
        {
          name: "name",
          label: "Name",
          field: (row: Evaluation) => this.formatEvaluationTitle(row), // row.name
          align: "left",
          headerStyle: "font-weight: 700",
          style: "max-width: 300px; min-width: 300px; font-weight: 600",
        },
        {
          name: "numberParticipants",
          label: "Number of participants",
          field: (row: Evaluation) =>
            `${row.participants} / ${this.course.studentCount}`,
          align: "left",
          headerStyle: "font-weight: 700",
          style: "max-width: 100px; min-width: 100px; color: #4B5563",
        },
        {
          name: "date",
          label: "Date",
          field: (row: Evaluation) => row.date,
          align: "left",
          headerStyle: "font-weight: 700",
          style: "max-width: 150px; min-width: 150px; color: #4B5563",
        },
      ];
    },
  },
  methods: {
    editCourse() {
      this.showEditCreateCourse = true;
      this.courseId = this.course.id;
    },
    closeEditDialog() {
      this.showEditCreateCourse = false;
      this.getCourse();
    },
    forceRerenderDialog() {
      this.editCreateCourseKey += 1;
    },
    handleRowClick(_evt: Event, row: { id: any }, _index: number) {
      this.$router.push(`${this.$route.path}/evaluation/${row.id}/summary`);
    },
    goToSemesterEvaluation() {
      this.$router.push(
        `${this.$route.path}/semesterevaluation/${this.semesterEvaluation.id}`
      );
    },
    formatEvaluationTitle(row: Evaluation) {
      return row.title
        ? row.title
        : `${this.$t("evaluation.title")} ${moment(row.date).format("w")}`;
    },
    formatWeekday(weekday: string) {
      return formatWeekday(weekday as Weekday);
    },
    formatCourseTime(course: Course) {
      return formatCourseTime(course, true);
    },
    formatProgram(course: Course) {
      return formatProgram(course);
    },
    async getCourse() {
      const store = useUserStore();
      if (!store.user) {
        this.isLoading = false;
        return;
      }

      const courseUrl = `http://localhost:8080/api/courses/${this.$route.params.course_id}`;
      const {
        data: courseData,
        isError: courseIsError,
        errorMessage: courseErrorMessage,
      } = await useFetch<Course>(courseUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${store.user.token}`,
        },
      });

      if (courseIsError.value) {
        console.log(courseErrorMessage.value);
        this.isLoading = false;
        return;
      }

      this.course = courseData.value as Course;

      const evaluationsUrl = `http://localhost:8080/api/courses/${this.$route.params.course_id}/all-evaluations`;
      const {
        data: evaluationData,
        isError: evaluationIsError,
        errorMessage: evaluationErrorMessage,
      } = await useFetch<Evaluation[]>(evaluationsUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${store.user.token}`,
        },
      });

      if (evaluationIsError.value) {
        console.log(evaluationErrorMessage.value);
        this.isLoading = false;
        return;
      }

      const evaluations = evaluationData.value as Evaluation[];
      this.recurrentEvaluations = evaluations.filter(
        (evaluation: Evaluation) => evaluation.type === EVALUATION_TYPE.REGULAR
      );
      this.semesterEvaluation = evaluations.filter(
        (evaluation: Evaluation) => evaluation.type === EVALUATION_TYPE.FINAL
      )[0];

      this.isLoading = false;
    },
  },
};
</script>

<style scoped lang="scss">
.empty-semester {
  border: 1px solid $grey-3;
  background-color: #c9d1db31;
}

.evaluation-table {
  &:deep(td) {
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
