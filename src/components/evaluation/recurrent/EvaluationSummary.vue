<template>
  <div v-for="evaluation in data">
    <div v-if="evaluation.type === 'freetext'">
      <Freetext :evaluation="evaluation" />
    </div>
    <q-card
      v-else-if="evaluation.type === 'bar-chart'"
      class="row items-start justify-start q-my-xl q-pa-lg"
    >
      <div class="col-4">
        <div class="text-subtitle1">
          {{ evaluation.question }}
        </div>
        <div class="text-grey-6 q-mt-xs">
          {{
            (evaluation.answers as number[]).reduce(
              (partialSum, a) => partialSum + a,
              0
            )
          }}
          answers
        </div>
      </div>
      <EvaluationBarChart
        :labels="evaluation.labels!"
        :data="evaluation.answers"
        class="col-6"
      />
    </q-card>
    <q-card v-else-if="evaluation.type === 'pie-chart'" class="row full-width">
      <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
        <div class="text-subtitle1">
          {{ evaluation.question }}
        </div>
        <div class="text-grey-6 q-mt-xs">
          {{
            (evaluation.answers as number[]).reduce(
              (partialSum, a) => partialSum + a,
              0
            )
          }}
          answers
        </div>
      </q-card-section>
      <EvaluationPieChart
        :labels="evaluation.labels!"
        :data="evaluation.answers"
      />
    </q-card>
  </div>

  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
    :evaluation="data"
  />
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import { ref } from "vue";
import Freetext from "../../utils/Freetext.vue";
import EvaluationBarChart from "../../utils/EvaluationBarChart.vue";
import EvaluationPieChart from "../../utils/EvaluationPieChart.vue";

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
    const data = [
      {
        question: "1. How did you like the course today?",
        answers: [1, 2, 2, 4, 2],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "bar-chart",
      },
      {
        question: "2.What did you like or not like?",
        answers: ["like 1", "like 2", "like 3", "like 4", "like 5", "like 6"],
        type: "freetext",
      },
      {
        question: "3.What did you learn today?",
        answers: ["learn 1", "learn 2", "learn 3", "learn 4"],
        type: "freetext",
      },
      {
        question: "4. Do you have any suggestions for improvements?",
        answers: [
          "improvement 1",
          "improvement 2",
          "improvement 3",
          "improvement 4",
          "improvement 5",
        ],
        type: "freetext",
      },
      {
        question:
          "5. Are you motivated to spend your free time on todays topic?",
        answers: [8, 1],
        labels: ["Yes", "No"],
        type: "pie-chart",
      },
    ];
    return {
      data,
      dense: false,
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
    };
  },
};
</script>

<style lang="scss" scoped></style>
