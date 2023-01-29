<template>
  <q-dialog :value="value">
    <q-card class="q-pt-sm q-pb-lg">
      <q-card-section class="q-px-lg">
        <div class="row no-wrap items-start">
          <div class="text-h6 col-10">
            {{ evaluation.question }}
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
          {{ evaluation.answers.length }} answers
        </div>
      </q-card-section>

      <q-card-section
        v-for="answer in evaluation.answers"
        class="q-py-sm q-px-lg"
      >
        <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">
          {{ answer }}
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";

export default {
  props: {
    evaluation: {
      type: Object,
      required: true,
    },
    value: {
      type: Boolean,
    },
  },
  components: { SecondaryButton },
  data() {
    return {
      name: "ShowAllAnswerModal",
      title: "Evaluation Kw45",
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
    };
  },
  computed: {},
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

.secondary-button {
  border: none;
}
</style>
