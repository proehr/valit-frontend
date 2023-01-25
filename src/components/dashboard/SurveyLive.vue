<template>
  <q-card class="q-pa-sm" id="capture-survey">
    <q-card-section class="row justify-between items-center">
      <div class="text-subtitle1">Survey</div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart
        type="bar"
        height="270"
        :options="chartOptions"
        :series="series"
      ></apexchart>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  data() {
    const data: number[] = [6, 3, 1, 5];
    const highestVoteAmount: number = Math.max(...data);

    return {
      series: [
        {
          name: "Votes",
          data: data,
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
        colors: data.map((voteAmount) => {
          if (voteAmount === highestVoteAmount) return "rgba(13, 193, 139, 1)";
          return "rgba(239, 70, 70, 1)";
        }),
        plotOptions: {
          bar: {
            columnWidth: "20px",
            borderRadius: 6,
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
          categories: ["A", "B", "C", "D"],
          labels: {
            style: {
              fontSize: "22px",
              fontWeight: 600,
              fontFamily: "Rubik",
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

<style scoped lang="scss">
#capture-survey {
  box-shadow: none;
}
</style>
