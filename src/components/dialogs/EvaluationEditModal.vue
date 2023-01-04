<template>
  <q-dialog :value="value" @hide="closeDialog">
    <q-card>
      <q-card-section class="courseName q-px-lg">
        <q-input v-model="name" />
        <!-- <div class="text-h6">Evaluation Kw 45</div> -->
      </q-card-section>

      <q-card-actions
        align="right"
        class="bg-grey-2 text-white q-pa-md q-mt-xl"
      >
        <SecondaryButton v-close-popup label="Cancel" class="q-mr-xs" />
        <q-btn no-caps label="Save changes" color="primary" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";

export default {
  components: { SecondaryButton },
  data() {
    return {
      name: "Evalutaion Kw 45",
    };
  },
  props: {
    value: {
      type: Boolean,
    },
    courseId: {
      type: Boolean,
    },
  },
  computed: {
    isCreateMode() {
      return this.courseId === undefined;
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
  @media (min-width: $breakpoint-xs) {
    min-width: 60%;
  }
  @media (min-width: $breakpoint-sm) {
    min-width: 50%;
  }
  @media (min-width: $breakpoint-md) {
    min-width: 40%;
  }
  @media (min-width: $breakpoint-lg) {
    min-width: 30%;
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
