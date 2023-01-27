<template>
  <q-card class="row full-width">
    <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
      <div class="text-subtitle1">1. How did you like the course today?</div>
      <div class="text-grey-6 q-mt-xs">10 answers</div>
    </q-card-section>
    <q-card-section class="col row" :class="{ 'q-mt-md': $q.screen.gt.xs }">
      <div class="col-xs-12 col-sm-11 col-md-10 col-lg-9">
        <apexchart
          type="bar"
          height="200"
          :options="chartOptions"
          :series="series"
        />
      </div>
    </q-card-section>
  </q-card>
</template>
<script lang="ts">
export default {
  name: "EvalutionBarChart",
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
          "rgba(239, 70, 70, 1)",
          "rgba(255, 98, 98,1)",
          "rgba(68, 75, 243, 1)",
          "rgba(13, 193, 139, 1)",
          "rgba(101, 235, 171, 1)",
        ],
        plotOptions: {
          bar: {
            columnWidth: "18px",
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
              fontSize: "12px",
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
              fontSize: "12px",
            },
          },
        },
      },
    };
  },
};
</script>

<style lang="scss" scoped></style>
