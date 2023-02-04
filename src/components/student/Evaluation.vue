<template>
  <q-card class="evaluation-card column q-px-lg">
    <q-card-section class="q-mt-md q-px-none">
      <div class="column q-gutter-lg">
        <div v-for="question in surveyQuestions" :key="question.index">
          <SurveyQuestionTemplate
            :question="question"
            :question-amount="surveyQuestions.length"
          />
        </div>
      </div>
      <q-btn
        no-caps
        color="primary"
        label="Send feedback"
        class="full-width q-mt-xl q-mb-sm"
        @submit.prevent="sendFeedback"
        @click="sendFeedback"
      />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import type { SurveyQuestion } from "../../models/surveyQuestion";
import SurveyQuestionTemplate from "../form/SurveyQuestion.vue";
import EvaluationPlaceholder from "../student/EvaluationPlaceholder.vue";

export default {
  name: "Evaluation",
  components: { SurveyQuestionTemplate, EvaluationPlaceholder },
  setup() {},
  data() {
    const surveyQuestions: SurveyQuestion[] = [
      {
        index: 1,
        sectionNumber: 0,
        question: "How did you like the lecture today?",
        type: "radio",
        options: ["Good", "Neutral", "Bad"],
        answer: null,
        isError: false,
      },
      {
        index: 2,
        sectionNumber: 0,
        question: "What did you like or not like?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 3,
        sectionNumber: 0,
        question: "What did you learn today?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 4,
        sectionNumber: 0,
        question: "Do you have any suggestions for improvement?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 5,
        sectionNumber: 0,
        question: "Are you motivated to spend your free time on todays topic?",
        type: "radio",
        options: ["Yes", "No"],
        answer: null,
        isError: false,
      },
    ];
    return {
      surveyQuestions,
    };
  },
  methods: {
    sendFeedback: function () {
      console.log("Feedback:", this.surveyQuestions);
      let isError = false;
      this.surveyQuestions.map((question) => {
        question.isError = this.validate(question.answer ?? "");
        if (question.isError) isError = true;
      });
      if (isError) return;

      this.$emit("sendEvaluation");
    },
    validate: function (answer: string): boolean {
      console.log("validate", answer);
      if (answer.trim().length <= 0) return true;
      return false;
    },
  },
};
</script>

<style scoped lang="scss">
.evaluation-card {
  width: 96%;
  min-width: 300px;
  max-width: 1024px;
  min-height: 85vh;
}

.evaluation-card {
  @media (min-width: $breakpoint-md) {
    max-width: 1024px;
  }
}
</style>
