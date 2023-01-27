<template>
  <q-card class="q-my-xl q-pa-lg">
    <q-card-section>
      <div class="text-h6">
        {{ evaluation.question }}
        <SecondaryButton
          v-close-popup
          label="Show all"
          class="q-mr-xs float-right"
          @Click="showAllEvaluationModal = true"
        />
      </div>
      <div class="text-body1 text-grey-6 q-mt-xs flex items-center">
        {{ evaluation.answers.length }} answers
      </div>
    </q-card-section>

    <q-card-section
      v-for="answer in evaluation.answers.slice(0, 3)"
      class="q-py-sm q-px-lg"
    >
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">{{ answer }}</div>
    </q-card-section>
  </q-card>

  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
    :evaluation="evaluation"
  />
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import { ref } from "vue";

export default {
  name: "FreeText",
  props: {
    evaluation: {
      type: Object,
      required: true,
    },
  },
  components: { SecondaryButton, ShowAllAnswerModal },
  data() {
    return {
      dense: false,
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
    };
  },
};
</script>

<style lang="scss" scoped></style>
