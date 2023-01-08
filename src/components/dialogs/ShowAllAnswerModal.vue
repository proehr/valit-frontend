<template>
  <q-dialog :value="value">
    <q-card class="q-pt-sm q-pb-lg">
      <q-card-section class="q-px-lg">
        <div class="text-h6">
          2.What did you like ?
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
          10 answers
        </div>
      </q-card-section>

      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md rounded-borders">{{ text }}</div>
      </q-card-section>
      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md rounded-borders">{{ text }}</div>
      </q-card-section>
      <q-card-section class="q-px-lg">
        <div class="bg-grey-1 q-pa-md rounded-borders">{{ text }}</div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";

export default {
  components: { SecondaryButton },
  data() {
    return {
      name: "ShowAllAnswerModal",
      title: "Evaluation Kw45",
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
    };
  },
  props: {
    value: {
      type: Boolean,
    },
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
  max-width: 90%;

  @media (min-width: $breakpoint-xs) {
    max-width: 75%;
  }
  @media (min-width: $breakpoint-sm) {
    max-width: 60%;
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
