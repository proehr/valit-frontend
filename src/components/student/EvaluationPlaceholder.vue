<template>
  <q-card-section
    class="come-back-later flex justify-center column q-px-none q-mb-xl"
  >
    <div class="column flex-center text-center">
      <q-avatar
        :icon="icon"
        :text-color="success ? 'secondary' : 'grey-5'"
        :class="success ? 'success-icon' : 'bg-grey-1'"
        size="66px"
      />
      <div class="text-h6 text-bold q-mt-md q-mb-sm">{{ headline }}</div>
      <div class="text-grey-8">
        {{ description }}
      </div>
    </div>
    <q-btn
      v-if="evaluationUnlocked"
      no-caps
      color="primary"
      label="Start"
      class="q-mt-xl"
      @click.prevent="$emit('startEvaluation')"
    />
  </q-card-section>
</template>

<script lang="ts">
export default {
  name: "EvaluationPlaceholder",
  components: {},
  setup() {},
  data() {
    return {};
  },
  props: {
    success: {
      type: Boolean,
    },
    icon: {
      type: String,
      required: true,
    },
    headline: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    evaluationUnlocked: {
      type: Boolean,
    },
  },
  methods: {},
};
</script>

<style scoped lang="scss">
.come-back-later {
  flex: 1 1 auto;
}
.success-icon {
  background-color: #18d69d23;
}
</style>
