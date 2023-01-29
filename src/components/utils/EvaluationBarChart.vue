<template>
  <q-card-section class="q-pl-xs q-pr-md q-py-none">
    <apexchart
      type="bar"
      height="200"
      :options="chartOptions"
      :series="series"
    ></apexchart>
  </q-card-section>
</template>

<script lang="ts">
export default {
  name: "EvaluationBarChart",
  props: {
    labels: {
      type: Array,
      required: true,
    },
    data: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      series: [
        {
          name: "Students",
          data: this.data,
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
            columnWidth: "18px",
            borderRadius: 4,
            distributed: true,
            borderRadiusOnAllStackedSeries: true,
            dataLabels: {
              total: {
                enabled: true,
                style: {
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#374151",
                },
                offsetY: -4,
              },
            },
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
            },
          },
        ],
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        xaxis: {
          categories: this.labels,
          labels: {
            style: {
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "Rubik",
              color: "#6B7280",
            },
            offsetY: 6,
            maxHeight: 50,
          },
        },
        yaxis: {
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

<style scoped lang="scss"></style>
