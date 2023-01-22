<template>
    <q-card class="q-pb-lg full-width">
      <q-card-section class="q-pt-lg q-px-lg">
        <div class="text-h6">1. How did you like the course today?</div>
        <div class="text-grey-6 q-mt-xs flex items-center">10 answers</div>
      </q-card-section>
  
      <q-card-section class="row justify-center q-py-sm q-px-lg">
        <div class="col-4">
          <apexchart
            type="bar"
            height="200"
            width="600"
            :options="chartOptions"
            :series="series"
          />
        </div>
      </q-card-section>
    </q-card>
  </template>
  
  <script lang="ts">
  export default {
    name: "EvalutionBarChart.vue",
    components: {},
    data() {
      return {
        series: [
          {
            name: "Students: ",
            data: [100, 52, 40, 28, 76],
          },
        ],
        chartOptions: {
          chart: {
            type: "bar",
            toolbar: {
              show: false,
            },
          },
          colors: [
            "rgba(231, 55, 55, 1)",
            "rgba(255, 98, 98,1)",
            "rgba(68, 75, 243, 1)",
            "rgba(13, 193, 139, 1)",
            "rgba(101, 235, 171, 1)",
          ],
          plotOptions: {
            bar: {
              columnWidth: "15px",
              distributed: true,
              borderRadius: 4,
              borderRadiusOnAllStackedSeries: true,
            },
          },
          dataLabels: {
            enabled: false,
          },
          legend: {
            show: false,
          },
          xaxis: {
            categories: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
            labels: {
              style: {
                fontSize: "10px",
              },
              maxHeight: 50,
            },
          },
          yaxis: {
            min: 0,
            max: 100,
            tickAmount: 4,
            labels: {
              style: {
                fontSize: "10px",
              },
            },
          },
        },
      };
    },
  };
  </script>
  
  <style lang="scss" scoped></style>
  