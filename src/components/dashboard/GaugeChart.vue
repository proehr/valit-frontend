<template>
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="row justify-between">
        <div class="text-subtitle2">Course Rating</div>
        <q-select
          dense
          outlined
          v-model="model"
          class="col-sm-2 col-xs-12"
          :options="options"
          label="Year"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart
        type="radialBar"
        height="170"
        :options="chartOptions"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import { ref } from "vue";
export default {
  data() {
    return {
      options: ["2022"],
      model: ref("2022"),
      series: [76],
      chartOptions: {
        chart: {
          type: "radialBar",
          offsetY: -20,
          sparkline: {
            enabled: true,
          },
        },
        plotOptions: {
          radialBar: {
            startAngle: -90,
            endAngle: 90,
            track: {
              background: "#e5e7eb",
              strokeWidth: "97%",
              margin: 5, // margin is in pixels
              dropShadow: {
                enabled: false,
              },
            },
            dataLabels: {
              name: {
                show: false,
              },
              value: {
                offsetY: -2,
                fontSize: "22px",
                fontFamily: "Rubik",
                fontWeight: 500,
              },
            },
          },
        },
        grid: {
          padding: {
            top: -10,
          },
        },
        fill: {
          colors: ["#444bf3"],
          gradient: {
            shade: "dark",
            stops: [0, 50, 53, 91],
          },
        },
        stroke: {
          lineCap: "round",
        },
        labels: ["Average Results"],
      },
    };
  },
};
</script>

<style scoped lang="scss"></style>
