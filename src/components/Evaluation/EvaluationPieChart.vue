<template>
  <q-card class="row full-width">
    <q-card-section class="col-xs-12 col-sm-5 col-md-4 q-pt-lg q-pl-lg">
      <div class="text-subtitle1">
        5. Are you motivated to send your free time on todays topic ?
      </div>
      <div class="text-grey-6 q-mt-xs">10 answers</div>
    </q-card-section>
    <q-card-section
      class="row flex col q-pl-none"
      :class="{ 'q-mt-lg': $q.screen.gt.xs }"
    >
      <div
        class="col-xs-12 col-sm col-md-10 col-lg-10 row flex-center q-gutter-y-md"
      >
        <apexchart
          type="donut"
          height="230"
          class="col-xs-12 col-sm-6 col-md-8 col-lg-9 flex justify-center"
          :options="chartOptions"
          :series="series"
        />
        <div
          class="col-sm-5 col-xs-5 col-md column q-gutter-y-md flex justify-center"
          :class="{ 'q-mb-md': $q.screen.lt.sm }"
        >
          <div class="flex justify-between">
            <div><q-badge rounded color="secondary" class="q-mr-sm" /> Yes</div>
            <span class="text-weight-bold q-ml-lg">7</span>
          </div>
          <div class="flex justify-between">
            <div><q-badge rounded color="red-7" class="q-mr-sm" /> No</div>
            <span class="text-weight-bold q-ml-lg">3</span>
          </div>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
<script lang="ts">
export default {
  name: "EvaluationPieChart.vue",
  components: {},
  data() {
    return {
      series: [80, 20],
      chartOptions: {
        labels: ["Yes", "No"],
        chart: {
          type: "donut",
        },
        dataLabels: {
          enabled: false,
        },
        legend: { show: false },
        plotOptions: {
          pie: {
            donut: {
              size: "76%",
            },
          },
        },
        colors: ["rgba(13, 193, 139, 1)", "rgba(239, 70, 70, 1)"],
        responsive: [
          {
            breakpoint: 770,
            options: {
              chart: {
                width: 180,
                height: 180,
              },
              legend: {
                position: "bottom",
              },
            },
          },
          {
            breakpoint: 600,
            options: {
              chart: {
                width: 230,
                height: 230,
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
