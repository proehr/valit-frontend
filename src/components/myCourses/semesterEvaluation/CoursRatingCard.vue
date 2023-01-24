<template>
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-subtitle2">{{ $t('semesterCourseRating') }}</div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart
        type="bar"
        height="130"
        :options="chartOptions"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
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
            columnWidth: "26px",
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
          categories: [this.$t("courseRatingVB"), this.$t("courseRatingB"), this.$t("courseRatingN"), this.$t("courseRatingG"), this.$t("courseRatingVG")],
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
          tickAmount: 2,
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

<style scoped lang="scss"></style>
