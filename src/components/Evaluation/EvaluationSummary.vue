<template>
  <div class="q-pa-md row items-start q-gutter-md">
    <q-card flat bordered class="full-width">
      <q-card-section class="q-pt-lg q-px-lg">
        <div class="text-subtitle1">
          2.What did you like ?
          <SecondaryButton
            v-close-popup
            label="Show all"
            class="q-mr-xs float-right"
            @Click="showAllEvaluationModal = true"
          />
        </div>
        <div class="text-grey-6 flex items-center">
          <div>10 answers</div>
        </div>
      </q-card-section>

      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
      </q-card-section>
      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
      </q-card-section>
      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ text }}</div>
      </q-card-section>
    </q-card>
  </div>

  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
  />
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../dialogs/ShowAllAnswerModal.vue";
import { ref } from "vue";

export default {
  name: "EvalutionAnswer.vue",
  components: { SecondaryButton, ShowAllAnswerModal },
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
