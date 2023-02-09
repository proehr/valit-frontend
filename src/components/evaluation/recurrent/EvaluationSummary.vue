<template>
  <template v-if="!isLoading">
    <template v-if="questions && questions[0].answers.length">
      <div v-for="question in questions">
        <div v-if="question.questionType === 'TEXT'">
          <Freetext
            :question="question"
            :position="questions.indexOf(question) + 1"
          />
        </div>
        <template v-else-if="question.questionType === 'CHOICE'">
          <q-card
            v-if="question.visualizationType === 'SCALE'"
            class="row full-width q-my-xl"
          >
            <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
              <div class="text-subtitle1">
                {{ question.questionPosition + 1 }}.
                {{ $t(question.questionKey) }}
              </div>
              <div class="text-grey-6 q-mt-xs">
                {{ $t("evaluation.answersNumbers", question.answers.length) }}
              </div>
            </q-card-section>
            <EvaluationColumnChart
              :choices="(question.choices as Choice[])"
              :data="mergeAnswers(question.answers)"
            />
          </q-card>
          <q-card
            v-else-if="question.visualizationType === 'PIE'"
            class="row full-width"
          >
            <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
              <div class="text-subtitle1">
                {{ question.questionPosition + 1 }}.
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
        </template>
      </div>
    </template>
    <div
      v-else
      class="q-py-lg flex items-center column"
    >
      <q-avatar
        icon="edit_document"
        text-color="grey-5"
        class="bg-grey-2"
        size="90px"
      />
      <div class="text-h6 text-bold q-mt-md q-mb-sm">
        No students participated in this evaluation.
      </div>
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
import { Answer, Choice, Question } from "src/models/question";

export default {
  name: "EvalutionSummary",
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
      questions: [] as Question[],
      evaluationAllAnswerModalKey: 0,
      isLoading: true,
    };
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
    getEvaluation() {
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
    this.getEvaluation();
  },
};
</script>

<style lang="scss" scoped></style>
