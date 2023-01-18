<template>
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-subtitle2">Survey</div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart
        type="bar"
        height="300"
        :options="chartOptions"
        :series="series"
      ></apexchart>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  data() {
    return {
      series: [
        {
          name: "Votes",
          data: [6, 3, 1, 5],
        },
      ],

      chartOptions: {
        chart: {
          type: "bar",
          height: 300,
          columnWidth: "10px",
          stacked: true,
          // TODO: deactivate toolbar menu?
          // toolbar: {
          //   show: false,
          // },
        },
        colors: ["#23d188", "#374151"],
        plotOptions: {
          bar: {
            columnWidth: "20px",
            borderRadius: 6,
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
          categories: ["A", "B", "C", "D"],
          labels: {
            style: {
              fontSize: "22px",
              fontWeight: 600,
              color: "#1E2A3D",
            },
            offsetY: 6,
            maxHeight: 50,
          },
        },
        yaxis: {
          // min: 0,
          // max: 100,
          // tickAmount: 2,
          labels: {
            style: {
              fontSize: "14px",
            },
          },
        },
      },
    };
  },
};
</script>

<style scoped lang="scss"></style>
