<template>
  <q-card class="q-pa-sm">
    <!-- header -->
    <q-card-section class="row justify-between items-center">
      <div class="text-subtitle1">{{ $t('studentFeedbackTitle') }}</div>
      <q-btn icon="open_in_new" flat dense />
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
  data() {
    return {
      userAmount: 10,
      negativeSpeed: 3,
      positiveSpeed: 7,
      negativeAudio: 8,
      positiveAudio: 2,
    };
  },
};
</script>
