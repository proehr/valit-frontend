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
import Freetext from "../../utils/Freetext.vue";
import EvaluationBarChart from "../../utils/EvaluationBarChart.vue";
import { ref } from "vue";

export default {
  name: "SemesterEvalutionSummary",
  components: {
    SecondaryButton,
    ShowAllAnswerModal,
    Freetext,
    EvaluationBarChart,
  },
  data() {
    const data = [
      {
        question: "1. How would you rate the course overall?",
        answers: [4, 1, 5, 8, 2],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "bar-chart",
      },
      {
        question: "2. Was the work for this class easy or hard?",
        answers: [2, 7, 5, 1, 1],
        labels: ["Very hard", "Hard", "Neutral", "Easy", "Very easy"],
        type: "bar-chart",
      },
      {
        question: "3. How do you assess your learning progress?",
        answers: [1, 1, 5, 8, 4],
        labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
        type: "bar-chart",
      },
      {
        question: "4. What improvements would you make to this course?",
        answers: [
          "improvement 1",
          "improvement 2",
          "improvement 3",
          "improvement 4",
          "improvement 5",
          "improvement 6",
        ],
        type: "freetext",
      },
      {
        question: "5. What did you like about this course?",
        answers: ["like 1", "like 2", "like 3", "like 4"],
        type: "freetext",
      },
      {
        question:
          "6. How useful were the course materials (readings, lectures, assignments)?",
        answers: [1, 12, 3, 0, 3],
        labels: ["Very useless", "Useless", "Neutral", "Useful", "Very Useful"],
        type: "bar-chart",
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
