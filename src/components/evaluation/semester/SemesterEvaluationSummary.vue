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
            {{ evaluation.answers.length }}
            {{ $t("evaluation.answersNumber") }}
          </div>
        </q-card-section>
        <EvaluationBarChart
          :labels="choicesLabels(evaluation.choices)"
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
import { Evaluation } from "../../../models/evaluation";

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
      questions: [] as Evaluation[],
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
    mergeAnswers(answers: any[]) {
      var mergedAnswers = [0, 0, 0, 0, 0];
      answers.forEach(function (element) {
        mergedAnswers[element.value] = (mergedAnswers[element.value] || 0) + 1;
      });
      return mergedAnswers;
    },
    choicesLabels(choices: any[]) {
      return choices
        .sort((a: any, b: any) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: any) => a.choiceKey);
    },
    getSemesterEvaluation() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get("http://localhost:8080/api/evaluations/2/summary", config)
        .then((response) => {
          this.questions = response.data.questions;
          console.log(JSON.parse(JSON.stringify(this.questions)));
          let result = this.questions[0].choices.map((a: any) => a.choiceKey);
          console.log(result);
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
