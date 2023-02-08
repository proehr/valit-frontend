<template>
  <q-dialog :value="value">
    <q-card class="q-pt-sm q-pb-lg">
      <q-card-section class="q-px-lg">
        <div class="row no-wrap items-start">
          <div class="text-h6 col-10">
            {{ question.questionPosition + 1 }}. {{ $t(question.questionKey) }}
          </div>
          <q-space />
          <q-btn
            icon="close"
            class="q-mr-xs float-right"
            v-close-popup
            dense
            round
            flat
          />
        </div>
        <div class="text-body1 text-grey-6 q-mt-xs flex items-center">
          {{ question.answers.length }} {{ $t("evaluation.answersNumber") }}
        </div>
      </q-card-section>

      <q-card-section
        v-for="answer in question.answers"
        class="q-py-sm q-px-lg"
      >
        <div class="bg-grey-1 q-pa-md rounded-borders">
          {{ answer.value }}
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
export default {
  props: {
    question: {
      type: Object,
      required: true,
    },
    value: {
      type: Boolean,
    },
  },
  methods: {
    closeDialog() {
      this.$emit("forceRerender");
      this.$emit("input", false);
    },
  },
};
</script>

<style scoped lang="scss">
.q-card {
  width: 96%;

  @media (min-width: $breakpoint-sm) {
    max-width: 60%;
    min-width: 60%;
  }
  .courseName {
    :deep(.q-field__native) {
      font-size: 1.5rem;
    }
  }
}
</style>
