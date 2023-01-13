<template>
  <HeaderLayout>
    <Evaluation v-if="isEvaluationStarted" />
    <EvaluationPlaceholder
      icon="edit_document"
      headline="Please come back later"
      description="The evaluation starts 10 minutes before the class ends."
      v-else
    />
  </HeaderLayout>
</template>

<script lang="ts">
import HeaderLayout from "../../components/student/layout/HeaderLayout.vue";
import EvaluationPlaceholder from "../../components/student/EvaluationPlaceholder.vue";
import Evaluation from "../../components/student/Evaluation.vue";

export default {
  name: "EvaluationView",
  components: { HeaderLayout, EvaluationPlaceholder, Evaluation },
  setup() {},
  data() {
    return {
      isEvaluationStarted: false,
    };
  },
  mounted() {
    this.isEvaluationStarted = true;
  },
  methods: {},
};
</script>

<style scoped lang="scss"></style>
