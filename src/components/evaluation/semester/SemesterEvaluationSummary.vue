<template>
  <div v-for="evaluation in data">
    <div v-if="evaluation.type === 'freetext'">
      <FreeText :evaluation="evaluation" />
    </div>
    <q-card
      v-else
      class="row items-start justify-start q-my-xl q-pa-lg"
    >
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
        question: "1. How would you rate the course overall?",
        answers: [4, 1, 5, 8, 2],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "chart",
      },
      {
        question: "2. Was the work for this class easy or hard?",
        answers: [2, 7, 5, 1, 1],
        labels: ["Very hard", "Hard", "Neutral", "Easy", "Very easy"],
        type: "chart",
      },
      {
        question: "3. How do you assess your learning progress?",
        answers: [1, 1, 5, 8, 4],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "chart",
      },
      {
        question: "4. What improvements would you make to this course?",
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
        question: "5. What did you like about this course?",
        answers: ["like 1", "like 2", "like 3", "like 4", "like 5"],
        type: "freetext",
      },
      {
        question:
          "6. How useful were the course materials (readings, lectures, assignments)?",
        answers: [1, 12, 3, 0, 3],
        labels: ["Very useless", "Useless", "Neutral", "Useful", "Very Useful"],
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
