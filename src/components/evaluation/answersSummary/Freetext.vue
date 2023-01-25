<template>
  <div class="q-pt-xl">
    <EvaluationBarChart/>
  </div>
   
 <div class="q-pt-xl">
  <q-card class="q-pb-lg  full-width">
    <q-card-section class="q-pt-lg q-px-lg">
      <div class="text-h6">
        2. What did you like today?
        <SecondaryButton
          v-close-popup
          label="Show all"
          class="q-mr-xs float-right"
          @Click="showAllEvaluationModal = true"
        />
      </div>
      <div class="text-body1 text-grey-6 q-mt-xs flex items-center">
        10 answers
      </div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
  </q-card>
</div>
<div class="q-pt-xl">
    <EvaluationPieChart/>
  </div>
  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
  />
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import EvaluationBarChart from "../../evaluation/EvaluationBarChart.vue";

import { ref } from "vue";
import EvaluationPieChart from "../../evaluation/EvaluationPieChart.vue";

export default {
  name: "EvalutionSummary",
  components: { SecondaryButton, ShowAllAnswerModal, EvaluationBarChart,  EvaluationPieChart },
  data() {
    return {
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
      dense: ref(false),
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
    };
  },
};
</script>

<style lang="scss" scoped></style>
