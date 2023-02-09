<template>
  <BackgroundLayout v-if="showEvaluationQuestionaire">
    <Evaluation v-if="recurrentEvaluation" @sendEvaluation="sendEvaluation" />
    <SemesterEvaluation v-else @sendEvaluation="sendEvaluation" />
  </BackgroundLayout>
  <HeaderLayout v-else>
    <EvaluationPlaceholder
      v-if="!evaluationUnlocked"
      icon="edit_document"
      headline="Please come back later"
      description="The evaluation starts 10 minutes before the class ends."
    />
    <EvaluationPlaceholder
      v-else-if="evaluationSent"
      success
      icon="task"
      headline="Evaluation sent"
      description="Thanks for your feedback. It will help to improve the lecture."
    />
    <EvaluationPlaceholder
      v-else
      evaluationUnlocked
      icon="description"
      headline="Evaluation unlocked"
      :description="`Click below to start the evaluation containing   ${currentEvaluation.questions.length} questions.`"
      @startEvaluation="startEvaluation"
    />
  </HeaderLayout>
</template>

<script lang="ts">
import HeaderLayout from "../../components/student/layout/HeaderLayout.vue";
import BackgroundLayout from "../../components/student/layout/BackgroundLayout.vue";
import EvaluationPlaceholder from "../../components/student/EvaluationPlaceholder.vue";
import Evaluation from "../../components/student/Evaluation.vue";
import SemesterEvaluation from "../../components/student/SemesterEvaluation.vue";
import { useStudentStore } from "src/stores/student";
import { EVALUATION_TYPE, ShortEvaluation } from "../../models/evaluation";
import { Vote } from "src/models/vote";

export default {
  name: "EvaluationView",
  components: {
    HeaderLayout,
    BackgroundLayout,
    EvaluationPlaceholder,
    Evaluation,
    SemesterEvaluation,
  },
  setup() {
    const store = useStudentStore();
    return {
      store,
    };
  },
  data() {
    const shortCode = this.$route.params.id;
    return {
      shortCode,
      showEvaluationQuestionaire: false,
      evaluationUnlocked: false,
      evaluationSent: false,
      recurrentEvaluation: false,
      currentEvaluation: {} as ShortEvaluation,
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

    this.currentEvaluation = this.store.currentEvaluation;
    this.recurrentEvaluation =
      this.currentEvaluation.evaluationType === EVALUATION_TYPE.REGULAR;

    if (this.recurrentEvaluation) {
      const vote = localStorage.getItem(`hasVoted-${this.shortCode}`);
      if (vote) {
        const parsedVote: Vote = JSON.parse(vote);
        console.log(parsedVote);
        if (
          parsedVote.timestamp > Date.now() &&
          parsedVote.shortCode === this.shortCode
        ) {
          this.evaluationUnlocked = true;
          this.evaluationSent = true;
        } else {
          this.evaluationUnlocked = false;
          this.evaluationSent = false;
          localStorage.removeItem("hasVoted");
        }
      }
    } else {
      const vote = localStorage.getItem(
        `hasVotedSemesterEvaluation-${this.shortCode}`
      );
      if (vote) {
        const parsedVote: Vote = JSON.parse(vote);
        console.log(parsedVote);
        if (
          parsedVote.timestamp > Date.now() &&
          parsedVote.shortCode === this.shortCode
        ) {
          this.evaluationUnlocked = true;
          this.evaluationSent = true;
        } else {
          this.evaluationUnlocked = false;
          this.evaluationSent = false;
          localStorage.removeItem("hasVotedSemesterEvaluation");
        }
      }
    }

    // TODO: check if evaluation is unlocked
    this.evaluationUnlocked = true;
  },
  methods: {
    startEvaluation() {
      this.showEvaluationQuestionaire = true;
    },
    sendEvaluation() {
      this.showEvaluationQuestionaire = false;
      this.evaluationSent = true;
    },
  },
};
</script>

<style scoped lang="scss"></style>
