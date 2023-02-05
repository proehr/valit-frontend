<template>
  <q-card class="flex full-height column">
    <q-card-section class="q-pb-none">
      <div class="text-subtitle2">{{ $t("semesterCourseRating") }}</div>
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
  props: {
    answers: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      series: [
        {
          name: "Students",
          data: this.answers,
        },
      ],
      chartOptions: {
        chart: {
          type: "bar",
          stacked: true,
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
            columnWidth: "26px",
            distributed: true,
            borderRadius: 4,
            borderRadiusOnAllStackedSeries: true,
            dataLabels: {
              total: {
                enabled: true,
                style: {
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#374151",
                },
                offsetY: -2,
              },
            },
          },
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        xaxis: {
          categories: [
            this.$t("choices.very_bad"),
            this.$t("choices.bad"),
            this.$t("choices.neutral"),
            this.$t("choices.good"),
            this.$t("choices.very_good"),
          ],
          categories: [this.$t("courseRatingVB"), this.$t("courseRatingB"), this.$t("courseRatingN"), this.$t("courseRatingG"), this.$t("courseRatingVG")],
          labels: {
            style: {
              fontSize: "10px",
            },
            maxHeight: 60,
          },
        },
        yaxis: {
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
