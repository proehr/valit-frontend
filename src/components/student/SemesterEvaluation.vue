<template>
  <q-card class="evaluation-card full-height q-px-none">
    <q-card-section class="full-height q-px-none">
      <q-stepper
        contracted
        color="primary"
        animated
        flat
        class="full-height column"
        ref="stepper"
        v-model="step"
      >
        <q-step
          v-for="index in 4"
          :name="index"
          :title="`${index} Step`"
          :prefix="index"
        >
          <div class="column q-gutter-y-lg">
            <template v-for="question in surveyQuestions" :key="question.index">
              <div v-if="question.sectionNumber + 1 == index">
                <SurveyQuestionTemplate
                  :question="question"
                  :question-amount="surveyQuestions.length"
                />
              </div>
            </template>
          </div>
        </q-step>
        <template v-slot:navigation>
          <q-space />
          <q-stepper-navigation class="row q-gutter-x-md">
            <SecondaryButton
              v-if="step > 1"
              class="col"
              label="Back"
              @click="previousStep"
            />
            <q-btn
              no-caps
              class="col"
              color="primary"
              :label="step < 4 ? 'Next' : 'Send'"
              @click="step < 4 ? nextStep() : sendEvaluation()"
            />
          </q-stepper-navigation>
        </template>
      </q-stepper>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import type { SurveyQuestion } from "../../models/surveyQuestion";
import SurveyQuestionTemplate from "../form/SurveyQuestion.vue";
import EvaluationPlaceholder from "./EvaluationPlaceholder.vue";
import SecondaryButton from "../../components/utils/SecondaryButton.vue";
import { ref } from "vue";

export default {
  name: "Semesterevaluation",
  components: {
    SurveyQuestionTemplate,
    EvaluationPlaceholder,
    SecondaryButton,
  },
  setup() {
    return {
      step: ref(1),
    };
  },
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
        sectionNumber: 1,
        question: "What did you learn today?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 4,
        sectionNumber: 2,
        question: "Do you have any suggestions for improvement?",
        type: "textarea",
        answer: null,
        isError: false,
      },
      {
        index: 5,
        sectionNumber: 3,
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
    checkForm: function () {
      let isError = false;
      this.surveyQuestions.map((question) => {
        if (question.sectionNumber + 1 == this.step) {
          question.isError = this.validate(question.answer ?? "");
          if (question.isError) isError = true;
        }
      });
      return isError;
    },
    validate: function (answer: string): boolean {
      console.log("validate", answer);
      if (answer.trim().length <= 0) return true;
      return false;
    },
    previousStep() {
      (this.$refs["stepper"] as any).previous();
      window.scrollTo(0, 0);
    },
    nextStep() {
      let isError = this.checkForm();
      if (isError) return;

      (this.$refs["stepper"] as any).next();
      window.scrollTo(0, 0);
    },
    sendEvaluation() {
      let isError = this.checkForm();
      if (isError) return;

      this.$emit("sendEvaluation");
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
