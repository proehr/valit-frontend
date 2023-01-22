<template>
    <q-card class="q-pb-lg full-width">
      <q-card-section class="row justify-start q-pt-lg q-px-lg">
        <div class="text-h6 col-4">
          5. Are you motivated to send your free time on todays topic ?
        </div>
      </q-card-section>
      <q-card-section>
        <div class="text-grey-6 flex items-center">10 answers</div>
      </q-card-section>
      <q-card-section class="row flex justify-center q-py-sm">
        <div class="col-3">
          <apexchart
            type="donut"
            :options="chartOptions"
            :series="series"
          ></apexchart>
        </div>
      </q-card-section>
    </q-card>
  </template>
  
  <script lang="ts">
  import { ref } from "vue";
  
  export default {
    name: "EvaluationPieChart.vue",
    components: {},
    data() {
      return {
        series: [80, 20],
        chartOptions: {
          labels: ["Yes", "NO"],
          chart: {
            type: "donut",
           
          },
  
          colors: ["rgba(13, 193, 139, 1)", "rgba(231, 55, 55, 1)"],
          responsive: [
            {
              breakpoint:480,
              options: {
                chart: {
                  width: 400,
                },
                legend: {
                  position: "bottom",
                },
              },
            },
          ],
        },
      };
    },
  };
  </script>
  
  <style lang="scss" scoped></style>
  