<template>
  <q-card class="q-pa-sm" id="capture-feedback">
    <!-- header -->
    <q-card-section class="row justify-between items-center">
      <div class="text-subtitle1">Student Feedback</div>
    </q-card-section>

    <!-- Speed -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">Speed of lecture</div>
      <BarChart
        :userAmount="userAmount"
        :negative="negativeSpeed"
        :positive="positiveSpeed"
      />
      <q-separator class="q-mt-lg" />
    </q-card-section>

    <!-- Audio -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">Audible comprehensibility</div>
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

<style scoped lang="scss">
#capture-feedback {
  box-shadow: none;
}
</style>
