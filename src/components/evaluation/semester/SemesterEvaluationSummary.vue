<template>
  <template v-if="!isLoading">
    <div class="text-h6">{{ sectionHeadline }}</div>
    <div v-for="evaluation in questions">
      <div
        v-if="
          evaluation.questionType === 'TEXT' &&
          evaluation.sectionNumber == currentPage
        "
      >
        <Freetext :evaluation="evaluation" />
      </div>
      <q-card
        v-else-if="
          evaluation.questionType === 'SCALE' &&
          evaluation.sectionNumber == currentPage
        "
        class="row full-width q-my-xl"
      >
        <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
          <div class="text-subtitle1">
            {{ evaluation.questionKey }}
          </div>
          <div class="text-grey-6 q-mt-xs">
            {{ $t("evaluation.answersNumber") }}
          </div>
        </q-card-section>
        <EvaluationBarChart
          :labels="choicesLabels(evaluation.choices ?? {} as Choice[])"
          :data="mergeAnswers(evaluation.answers)"
        />
      </q-card>
    </div>
    <div class="flex flex-center">
      <q-pagination v-model="currentPage" :max="4" />
    </div>
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
    :evaluation="questions"
  />
</template>

<script lang="ts">
import axios from "axios";
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import Freetext from "../../utils/Freetext.vue";
import EvaluationBarChart from "../../utils/EvaluationBarChart.vue";
import { ref } from "vue";

import { useUserStore } from "src/stores/user";
import { Answer, Choice, Question } from "../../../models/question";

export default {
  name: "SemesterEvalutionSummary",
  components: {
    SecondaryButton,
    ShowAllAnswerModal,
    Freetext,
    EvaluationBarChart,
  },
  data() {
    return {
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
      questions: [] as Question[],
      currentPage: 1,
      isLoading: true,
    };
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
    choicesLabels(choices: Choice[]): string[] {
      return choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => a.choiceKey);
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
