<template>
  <q-card>
    <q-card-section class="my-cardq-pb-s">
      <div class="row justify-between">
        <div class="text-subtitle2">Course Rating</div>
        <q-select
          dense
          outlined
          v-model="model"
          class="col-sm-4 col-xs-12"
          :options="options"
          label="Year"
          @update:model-value="updateChart()"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart type="radialBar" :options="chartOptions" :series="series" />
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-pb-xs">
      <div class="text-center text-grey-5">
        of students are content with your teaching
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import { ref } from "vue";
export default {
  data() {
    return {
      options: ["2022", "2023"],
      model: ref("2022"),
      series: [76],
      chartOptions: {
        chart: {
          offsetY: -20,
          height: 100,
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
  methods: {
    updateChart: function () {
      console.log(this.model);
      if (this.model == "2023") this.series = [90];
      else this.series = [76];
    },
  },
};
</script>

<style scoped lang="scss">
.text-grey-5 {
  font-weight: 500;
}
</style>
