<template>
  <HeaderLayout
    :secondaryButtonTitle="$t('liveFeedbackGoToLive')"
    :primaryButtonTitle="$t('mycoursesEditCourse')"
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
          20 {{ $t('liveFeedbackParticipants') }}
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
      {{ $t('liveFeedbackShowDetails') }}
    </div>
  </div>
  <div class="row q-gutter-md">
    <CoursRatingCard class="col-xs-12 col-sm" />
    <StudentAttendanceCard class="col-xs-12 col-sm" />
    <SuggestionsCard class="col-xs-12 col-sm-12 col-md" />
  </div>

  <div class="q-mt-xl q-mb-md text-subtitle1">{{ $t('courseDetailRecurrent') }}</div>
  <q-table
    row-key="name"
    :columns="columnsTable"
    :rows="evaluations"
    @row-click="handleRowClick"
  >
    <template v-slot:body-cell-rating="props">
      <q-td :props="props">
        <q-icon
          size="lg"
          class="rating-icon q-mr-xs"
          :name="props.row.rating > 0 ? 'r_arrow_drop_up' : 'r_arrow_drop_down'"
          :color="props.row.rating > 0 ? 'green' : 'red'"
        />
        {{
          props.row.rating > 0
            ? `+${props.row.rating}%`
            : `${props.row.rating}%`
        }}
      </q-td>
    </template>
  </q-table>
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
      evaluations: [
        {
          id: "1",
          name: "Evaluation KW 45",
          numberParticipants: "11/20",
          date: "07/11/2022",
          rating: -30,
        },
        {
          id: "2",
          name: "Evaluation KW 44",
          numberParticipants: "10/20",
          date: "31/10/2022",
          rating: 10,
        },
        {
          id: "3",
          name: "Evaluation KW 43",
          numberParticipants: "8/20",
          date: "24/10/2022",
          rating: -30,
        },
      ],
    };
  },
  computed: {
    columnsTable(): QTableProps["columns"] {
      return [
        {
          name: "name",
          label: this.$t("liveFeedbackTableName"),
          field: (row) => row.name,
          align: "left",
          headerStyle: "font-weight: 600",
        },
        {
          name: "numberParticipants",
          label: this.$t("liveFeedbackTableNr"),
          field: (row) => row.numberParticipants,
          align: "left",
          headerStyle: "font-weight: 600",
        },
        {
          name: "date",
          label: this.$t("liveFeedbackTableDate"),
          field: (row) => row.date,
          align: "left",
          headerStyle: "font-weight: 600",
        },
        {
          name: "rating",
          label: this.$t("liveFeedbackTableRating"),
          field: (row) => row.rating,
          align: "left",
          headerStyle: "font-weight: 600",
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
