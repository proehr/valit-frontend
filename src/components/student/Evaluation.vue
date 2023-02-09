<template>
  <q-card class="evaluation-card column q-px-lg">
    <q-card-section class="q-mt-md q-px-none">
      <div class="column q-gutter-lg">
        <div v-for="(question, index) in surveyQuestions" :key="question.id">
          <SurveyQuestionTemplate
            :question="question"
            :question-index="index"
            :question-amount="surveyQuestions.length"
            :student-answer="studentAnswers[index]"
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
import axios from "axios";
import { ShortEvaluation } from "src/models/evaluation";
import type { Question, StudentAnswers } from "src/models/question";
import { Vote } from "src/models/vote";
import { useStudentStore } from "src/stores/student";
import SurveyQuestionTemplate from "../form/SurveyQuestion.vue";
import EvaluationPlaceholder from "../student/EvaluationPlaceholder.vue";

export default {
  name: "Evaluation",
  components: { SurveyQuestionTemplate, EvaluationPlaceholder },
  setup() {
    const store = useStudentStore();
    return {
      store,
    };
  },
  data() {
    const shortCode = this.$route.params.id;
    return {
      surveyQuestions: [] as Question[],
      studentAnswers: [] as StudentAnswers[],
      shortCode,
    };
  },
  mounted() {
    if (!this.store.currentEvaluation) {
      const currentEvaluationFromLocalStorage =
        localStorage.getItem("currentEvaluation");
      if (!currentEvaluationFromLocalStorage) {
        this.$router.push("/");
        return;
      }
      this.store.currentEvaluation = JSON.parse(
        currentEvaluationFromLocalStorage
      ) as ShortEvaluation;
    }

    this.surveyQuestions = this.store.currentEvaluation.questions;
    this.studentAnswers = this.surveyQuestions.map((question) => {
      return {
        id: question.id,
        questionType: question.questionType,
        answer: { value: null },
      };
    });
  },
  methods: {
    sendFeedback: function () {
      let isError = false;
      this.surveyQuestions.map((question, index) => {
        question.isError = this.validate(
          this.studentAnswers[index].answer.value ?? ""
        );
        if (question.isError) isError = true;
      });
      if (isError) return;

      if (!this.store.token) {
        const token = localStorage.getItem("studentToken");
        if (!token) {
          this.$router.push("/");
          return;
        }
        this.store.setStudentToken(token);
      }

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.store.token}`,
        },
      };
      axios
        .post(
          `http://localhost:8080/api/evaluations/${this.shortCode}/post-answers`,
          this.studentAnswers,
          config
        )
        .then(() => {
          this.$q.notify({
            message: "Feedback sent",
            color: "green-7",
          });

          const vote: Vote = {
            hasVoted: true,
            shortCode: this.shortCode as string,
            timestamp: new Date().getTime() + 1000 * 60 * 60 * 24 * 7,
          };
          localStorage.setItem(
            `hasVoted-${this.shortCode}`,
            JSON.stringify(vote)
          );

          this.$emit("sendEvaluation");
        })
        .catch((error: { message: any }) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => this.$q.loading.hide());
    },
    validate: function (answer: string | number): boolean {
      if (answer === null) return true;
      if (typeof answer === "string" && answer.trim().length <= 0) return true;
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
