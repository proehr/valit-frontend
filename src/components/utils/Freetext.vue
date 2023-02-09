<template>
  <q-card class="q-pb-lg full-width q-my-xl">
    <q-card-section class="q-pa-lg">
      <div class="row no-wrap items-center q-col-gutter-sm">
        <div class="text-subtitle1 col">
          {{ position }}. {{ $t(question.questionKey) }}
        </div>
      </div>
      <div class="text-grey-6 q-mt-xs">
        {{ $t("evaluation.answersNumbers", question.answers.length) }}
      </div>
    </q-card-section>

    <q-card-section
      v-for="answer in question.answers.slice(0, 3)"
      class="q-py-sm q-px-lg"
    >
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">
        {{ answer.value }}
      </div>
    </q-card-section>
    <q-card-section class="flex-center flex q-mt-xs q-pb-sm">
      <SecondaryButton
        v-close-popup
        :label="$t('evaluation.showAll')"
        class="q-mr-xs"
        @Click="showAllEvaluationModal = true"
      />
    </q-card-section>
  </q-card>

  <ShowAllAnswerModal
    v-model="showAllEvaluationModal"
    :key="evaluationAllAnswerModalKey"
    :question="question"
  />
</template>

<script lang="ts">
import SecondaryButton from "./SecondaryButton.vue";
import ShowAllAnswerModal from "../dialogs/ShowAllAnswerModal.vue";

import { ref } from "vue";
import { Question } from "src/models/question";

export default {
  name: "FreeText", // FreetextSummary
  props: {
    question: {
      type: Object as () => Question,
      required: true,
    },
    position: {
      type: Number,
      required: true,
    },
  },
  components: { SecondaryButton, ShowAllAnswerModal },
  data() {
    return {
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
    };
  },
};
</script>

<style lang="scss" scoped></style>
