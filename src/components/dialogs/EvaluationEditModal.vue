<template>
  <q-dialog :value="value" @hide="closeDialog">
    <q-card>
      <q-card-section class="courseName q-px-lg">
        <q-input v-model="evaluationTitle" />
      </q-card-section>
      <q-card-actions
        align="right"
        class="bg-grey-2 text-white q-pa-md q-mt-xl q-px-lg"
      >
        <SecondaryButton v-close-popup label="Cancel" class="q-mr-xs" />
        <q-btn
          no-caps
          label="Save changes"
          color="primary"
          @click.prevent="updateEvaluationTitle()"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import axios from "axios";
import { useUserStore } from "src/stores/user";
import SecondaryButton from "../utils/SecondaryButton.vue";

export default {
  components: { SecondaryButton },
  data() {
    return {
      evaluationTitle: this.title,
    };
  },
  props: {
    value: {
      type: Boolean,
    },
    title: {
      type: String,
      require: true,
    },
    id: {
      type: Number,
      require: true,
    },
  },
  methods: {
    closeDialog() {
      this.$emit("forceRerender");
      this.$emit("input", false);
    },
    updateEvaluationTitle() {
      const store = useUserStore();

      const config = {
        method: "POST",
        url: `http://localhost:8080/api/evaluations/${this.id}/update-title`,
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
          "Content-Type": "text/plain",
        },
        data: this.evaluationTitle,
      };
      axios.request(config).then((response) => {
        this.closeDialog();
        this.$emit("reloadEvaluationHeader");
      });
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
