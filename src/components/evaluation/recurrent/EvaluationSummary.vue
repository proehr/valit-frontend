<template>
  <template v-if="!isLoading">
    <div v-for="evaluation in questions">
      <div v-if="evaluation.questionType === 'TEXT'">
        <Freetext :evaluation="evaluation" />
      </div>
      <q-card
        v-else-if="evaluation.questionType === 'SCALE'"
        class="row full-width q-my-xl"
      >
        <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
          <div class="text-subtitle1">
            {{ evaluation.questionKey }}
          </div>
          <div class="text-grey-6 q-mt-xs">
            {{ $tc("evaluation.answersNumber", evaluation.answers.length) }}
          </div>
        </q-card-section>
        <EvaluationBarChart
          :labels="choicesLabels(evaluation.choices ?? {} as Choice[])"
          :data="mergeAnswers(evaluation.answers)"
        />
      </q-card>
      <q-card
        v-else-if="evaluation.questionType === 'SCALE'"
        class="row full-width"
      >
        <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
          <div class="text-subtitle1">
            {{ evaluation.questionKey }}
          </div>
          <div class="text-grey-6 q-mt-xs">
            {{ $tc("evaluation.answersNumber", evaluation.answers.length) }}
          </div>
        </q-card-section>
        <EvaluationPieChart
          :labels="choicesLabels(evaluation.choices ?? {} as Choice[])"
          :data="mergeAnswers(evaluation.answers)"
        />
      </q-card>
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
import EvaluationPieChart from "../../utils/EvaluationPieChart.vue";
import { ref } from "vue";
import { useUserStore } from "src/stores/user";
import { Answer, Choice, Question } from "src/models/question";

export default {
  name: "EvalutionSummary",
  components: {
    SecondaryButton,
    ShowAllAnswerModal,
    Freetext,
    EvaluationBarChart,
    EvaluationPieChart,
  },
  data() {
    return {
      questions: [] as Question[],
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
      isLoading: true,
    };
  },
  methods: {
    mergeAnswers(answers: Answer[]) {
      var mergedAnswers = [0, 0, 0, 0, 0];
      answers.forEach(function (element) {
        mergedAnswers[element.value as number] =
          (mergedAnswers[element.value as number] || 0) + 1;
      });
      return mergedAnswers;
    },
    choicesLabels(choices: Choice[]) {
      return choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => a.choiceKey);
    },
    getEvaluation() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      console.log(this.$route.params.evaluation_id);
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
