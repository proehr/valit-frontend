<template>
  <div v-for="evaluation in data">
    <q-card v-if="evaluation.type === 'freetext'">
      <FreeText :evaluation="evaluation" />
    </q-card>
    <q-card v-else class="row items-start justify-start q-my-xl q-pa-lg">
      <div class="col-4">
        <div class="text-h6 q-mb-sm">
          {{ evaluation.question }}
        </div>
        <div>
          {{
            (evaluation.answers as number[]).reduce(
              (partialSum, a) => partialSum + a,
              0
            )
          }}
          answers
        </div>
      </div>
      <BarChart
        :labels="evaluation.labels!"
        :data="evaluation.answers"
        class="col-6"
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
import FreeText from "../answersSummary/Freetext.vue";
import BarChart from "../answersSummary/ApexBarChart.vue";
import { ref } from "vue";

export default {
  name: "SemesterEvalutionSummary",
  components: { SecondaryButton, ShowAllAnswerModal, FreeText, BarChart },
  data() {
    const data = [
      {
        question: "1. How did you like the course today?",
        answers: [1, 4, 2, 1, 2],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "chart",
      },
      {
        question: "2.What did you like or not like?",
        answers: ["like 1", "like 2", "like 3", "like 4", "like 5"],
        type: "freetext",
      },
      {
        question: "3.What did you learn today?",
        answers: ["learn 1", "learn 2", "learn 3", "learn 4", "learn 5"],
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
        answers: [3, 7],
        labels: ["Yes", "No"],
        type: "chart",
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
