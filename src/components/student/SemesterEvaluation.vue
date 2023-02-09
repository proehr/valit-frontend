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
            <template
              v-for="(question, i) in surveyQuestions"
              :key="question.index"
            >
              <div v-if="question.sectionNumber + 1 == index">
                <SurveyQuestionTemplate
                  :question="question"
                  :question-index="i"
                  :question-amount="surveyQuestions.length"
                  :student-answer="studentAnswers[i]"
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
import SurveyQuestionTemplate from "../form/SurveyQuestion.vue";
import EvaluationPlaceholder from "./EvaluationPlaceholder.vue";
import SecondaryButton from "../../components/utils/SecondaryButton.vue";
import { ref } from "vue";
import { Question, StudentAnswers } from "src/models/question";
import { useStudentStore } from "src/stores/student";
import { ShortEvaluation } from "src/models/evaluation";
import { Vote } from "src/models/vote";
import axios from "axios";

export default {
  name: "Semesterevaluation",
  components: {
    SurveyQuestionTemplate,
    EvaluationPlaceholder,
    SecondaryButton,
  },
  setup() {
    const store = useStudentStore();
    return {
      step: ref(1),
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
    checkForm: function () {
      let isError = false;
      this.surveyQuestions.map((question, index) => {
        if (question.sectionNumber + 1 == this.step) {
          question.isError = this.validate(
            this.studentAnswers[index].answer.value ?? ""
          );
          if (question.isError) isError = true;
        }
      });
      return isError;
    },
    validate: function (answer: string | number): boolean {
      if (answer === null) return true;
      if (typeof answer === "string" && answer.trim().length <= 0) return true;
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
            timestamp: new Date().getTime() + 1000 * 60 * 60 * 24 * 30 * 6, // 6 months
          };
          localStorage.setItem(
            `hasVotedSemesterEvaluation-${this.shortCode}`,
            JSON.stringify(vote)
          );

          this.$emit("sentEvaluation");
        })
        .catch((error: { message: any }) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        });
        this.$router.push("/");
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
