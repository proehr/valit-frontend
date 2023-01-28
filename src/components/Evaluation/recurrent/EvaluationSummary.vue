<template>
  <div class="flex q-gutter-y-lg">
    <EvaluationBarChart />
    <Freetext />
    <EvaluationPieChart />
  </div>
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import EvaluationBarChart from "../../evaluation/EvaluationBarChart.vue";

import { ref } from "vue";
import EvaluationPieChart from "../../evaluation/EvaluationPieChart.vue";
import Freetext from "../answersSummary/Freetext.vue";

export default {
  name: "EvalutionSummary",
  components: {
    EvaluationBarChart,
    EvaluationPieChart,
    Freetext,
  },
  data() {
    return {};
  },
};
</script>

<style lang="scss" scoped></style>
