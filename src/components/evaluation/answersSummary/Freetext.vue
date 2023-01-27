<template>
  <q-card class="q-pb-lg full-width">
    <q-card-section class="q-py-lg q-px-lg">
      <div class="text-subtitle1">
        2. What did you like today?
        <SecondaryButton
          v-close-popup
          label="Show all"
          class="q-mr-xs float-right"
          @Click="showAllEvaluationModal = true"
        />
      </div>
      <div class="text-grey-6 q-mt-xs">10 answers</div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
    <q-card-section class="q-pt-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
    </q-card-section>
  </q-card>

  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
  />
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";

import { ref } from "vue";

export default {
  name: "FreetextSummary",
  components: {
    SecondaryButton,
    ShowAllAnswerModal,
  },
  data() {
    return {
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
    };
  },
};
</script>

<style lang="scss" scoped></style>
