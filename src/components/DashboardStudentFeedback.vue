<script setup lang="ts">
import BarChart from "./BarChart.vue";
const userAmount = 10;
const negativeSpeed = 3;
const positiveSpeed = 7;

const negativeAudio = 8;
const positiveAudio = 2;
</script>

<template>
  <div class="bg-white q-pa-md shadow-3 rounded-borders inline-block">
    <!-- header -->
    <div class="row justify-between items-center q-mb-md">
      <div class="text-subtitle1">Student Feedback</div>
      <q-icon name="open_in_new"></q-icon>
    </div>

    <!-- Speed -->
    <div class="text-body1 q-my-sm">Speed of lecture</div>
    <BarChart
      :userAmount="userAmount"
      :negative="negativeSpeed"
      :positive="positiveSpeed"
    />

    <!-- divider -->
    <div class="bg-grey-3 q-my-sm" style="height: 2px"></div>

    <!-- Audio -->
    <div class="text-body1 q-my-sm">Audible comprehensibility</div>
    <BarChart
      :userAmount="userAmount"
      :negative="negativeAudio"
      :positive="positiveAudio"
    />
  </div>
</template>
