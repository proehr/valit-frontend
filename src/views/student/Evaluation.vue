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
import type { ShortEvaluation } from "../../models/evaluation";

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
    return {
      showEvaluationQuestionaire: false,
      evaluationUnlocked: false,
      evaluationSent: false,
      recurrentEvaluation: false,
      currentEvaluation: {} as ShortEvaluation,
    };
  },
  mounted() {
    if (!this.store) return;
    console.log(this.store.currentEvaluation);
    this.currentEvaluation =
      this.store.currentEvaluation ?? ({} as ShortEvaluation);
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
