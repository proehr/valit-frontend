<template>
  <template v-if="!isLoading">
    <div class="text-h6 q-mb-lg">{{ sectionHeadline }}</div>
    <div v-for="question in questions">
      <div
        v-if="
          question.questionType === 'TEXT' &&
          question.sectionNumber + 1 == currentPage
        "
      >
        <Freetext
          :question="question"
          :position="questions.indexOf(question) + 1"
        />
      </div>
      <template v-else-if="question.questionType === 'CHOICE'">
        <q-card
          v-if="
            question.visualizationType === 'SCALE' &&
            question.sectionNumber + 1 == currentPage
          "
          class="row full-width q-mb-xl"
        >
          <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
            <div class="text-subtitle1">
              {{ questions.indexOf(question) + 1 }}.
              {{ $t(question.questionKey) }}
            </div>
            <div class="text-grey-6 q-mt-xs">
              {{ $t("evaluation.answersNumbers", question.answers.length) }}
            </div>
          </q-card-section>
          <EvaluationColumnChart
            :bothSidesNegative="questions.indexOf(question) == 16"
            :choices="(question.choices as Choice[])"
            :data="mergeAnswers(question.answers)"
          />
        </q-card>
        <q-card
          v-else-if="
            question.visualizationType === 'PIE' &&
            question.sectionNumber + 1 == currentPage
          "
          class="row full-width"
        >
          <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
            <div class="text-subtitle1">
              {{ questions.indexOf(question) + 1 }}.
              {{ $t(question.questionKey) }}
            </div>
            <div class="text-grey-6 q-mt-xs">
              {{ $t("evaluation.answersNumbers", question.answers.length) }}
            </div>
          </q-card-section>
          <EvaluationPieChart
            :choices="(question.choices as Choice[])"
            :data="mergeAnswers(question.answers)"
          />
        </q-card>
        <q-card
          v-else-if="
            question.visualizationType === 'BAR' &&
            question.sectionNumber + 1 == currentPage
          "
          class="row full-width q-my-xl"
        >
          <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
            <div class="text-subtitle1">
              {{ questions.indexOf(question) + 1 }}.
              {{ $t(question.questionKey) }}
            </div>
            <div class="text-grey-6 q-mt-xs">
              {{ $t("evaluation.answersNumbers", question.answers.length) }}
            </div>
          </q-card-section>
          <EvaluationBarChart
            :choices="(question.choices as Choice[])"
            :data="mergeAnswers(question.answers)"
          />
        </q-card>
      </template>
    </div>
    <div class="flex flex-center q-mt-xl">
      <q-pagination v-model="currentPage" :max="4" />
    </div>
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
</template>

<script lang="ts">
import axios from "axios";
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import Freetext from "../../utils/Freetext.vue";
import EvaluationColumnChart from "../../utils/EvaluationColumnChart.vue";
import EvaluationBarChart from "../../utils/EvaliationBarChart.vue";
import EvaluationPieChart from "../../utils/EvaluationPieChart.vue";

import { useUserStore } from "src/stores/user";
import { Answer, Choice, Question } from "../../../models/question";

export default {
  name: "SemesterEvalutionSummary",
  components: {
    SecondaryButton,
    ShowAllAnswerModal,
    Freetext,
    EvaluationColumnChart,
    EvaluationBarChart,
    EvaluationPieChart,
  },
  data() {
    return {
      evaluationAllAnswerModalKey: 0,
      questions: [] as Question[],
      currentPage: 1,
      isLoading: true,
    };
  },
  watch: {
    currentPage(newPage, oldPage) {
      if (newPage != oldPage) window.scrollTo(0, 0);
    },
  },
  computed: {
    sectionHeadline() {
      return this.currentPage == 1
        ? this.$t("evaluation.headlines.generalCourseQuestions")
        : this.currentPage == 2
        ? this.$t("evaluation.headlines.courseTopics")
        : this.currentPage == 3
        ? this.$t("evaluation.headlines.teacherFeedback")
        : this.$t("evaluation.headlines.studentProfile");
    },
  },
  methods: {
    mergeAnswers(answers: Answer[]): number[] {
      var mergedAnswers = [0, 0, 0, 0, 0];
      answers.forEach(function (element) {
        mergedAnswers[element.value as number] =
          (mergedAnswers[element.value as number] || 0) + 1;
      });
      return mergedAnswers;
    },
    getSemesterEvaluation() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get(
          `http://localhost:8080/api/evaluations/${this.$route.params.evaluation_id}/summary`,
          config
        )
        .then((response) => {
          this.questions = response.data.questions;
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
  },
  mounted() {
    this.getSemesterEvaluation();
  },
};
</script>

<style lang="scss" scoped></style>
