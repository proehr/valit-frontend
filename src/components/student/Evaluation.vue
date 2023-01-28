<template>
  <q-card-section class="q-px-none" v-if="!isEvaluationCompleted">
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
  <EvaluationPlaceholder
    success
    icon="task"
    headline="Evaluation sent"
    description="Thanks for your feedback. It will help to improve the lecture."
    v-else
  />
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
        question: "How did you like the lecture today?",
        type: "radio",
        options: ["Good", "Neutral", "Bad"],
        answer: null,
        isError: false,
      },
      {
        index: 2,
        question: "What did you like or not like?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 3,
        question: "What did you learn today?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 4,
        question: "Do you have any suggestions for improvement?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 5,
        question: "Are you motivated to spend your free time on todays topic?",
        type: "radio",
        options: ["Yes", "No"],
        answer: null,
        isError: false,
      },
    ];
    return {
      surveyQuestions,
      isEvaluationCompleted: false,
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

      this.isEvaluationCompleted = true;
    },
    validate: function (answer: string): boolean {
      console.log("validate", answer);
      if (answer.trim().length <= 0) return true;
      return false;
    },
  },
};
</script>

<style scoped lang="scss"></style>
