<template>
  <q-card class="full-height q-pa-xs">
    <!-- header -->
    <q-card-section>
      <div class="text-subtitle1">{{ $t('studentFeedbackTitle') }}</div>
    </q-card-section>

    <!-- Speed -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">{{ $t('studentFeedbackSpeed') }}</div>
      <BarChart
        :userAmount="userAmount"
        :negative="negativeSpeed"
        :positive="positiveSpeed"
      />
      <q-separator class="q-mt-lg" />
    </q-card-section>

    <!-- Audio -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">{{ $t('studentFeedbackAudible') }}</div>
      <BarChart
        :userAmount="userAmount"
        :negative="negativeAudio"
        :positive="positiveAudio"
      />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import BarChart from "./BarChart.vue";

export default {
  components: {
    BarChart,
  },
  props: {
    userAmount: {
      type: Number,
      required: true,
    },
    negativeSpeed: {
      type: Number,
      required: true,
    },
    positiveSpeed: {
      type: Number,
      required: true,
    },
    negativeAudio: {
      type: Number,
      required: true,
    },
    positiveAudio: {
      type: Number,
      required: true,
    },
  },
};
</script>

<style scoped lang="scss"></style>
