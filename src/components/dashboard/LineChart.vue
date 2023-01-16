<template>
  <q-card>
    <q-card-section class="my-cardq-pb-s">
      <div class="row justify-between">
        <div class="text-subtitle2">Number of dial ins</div>
        <q-select
          dense
          outlined
          v-model="model"
          class="col-sm-4 col-xs-12"
          :options="options"
          @update:model-value="updateChart()"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-pt-none">
      <apexchart :options="chartOptions" :series="series" />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import { ref } from "vue";
export default {
  data() {
    return {
      options: ["Media Programming", "Vc1", "Vc3"],
      model: ref("Vc1"),

      series: [
        {
          name: "Percent of dial ins",
          data: [20, 70, 40, 10, 80],
        },
      ],
      chartOptions: {
        chart: {
          height: 350,
          type: "line",
          toolbar: {
            show: true,
            offsetX: 0,
            offsetY: 0,
            tools: {
              download: false,
              zoom: false,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset:
                '<span class="material-icons-outlined" style=" font-size:24px">restart_alt</span>',
              customIcons: [],
            },
          },
        },

        stroke: {
          width: 5,
          curve: "smooth",
          colors: ["#0DC18B"],
        },
        xaxis: {
          type: "category",
          categories: ["CW 40", "CW 41", "CW 42", "CW 43", "CW 45"],
          tickAmount: 5,
          labels: {
            style: {
              fontSize: "10px",
            },
            maxHeight: 50,
          },
        },
        colors: ["#0DC18B"],
        markers: {
          size: 5,
          strokeWidth: 2,
          colors: ["#fff"],
          strokeColor: "#0DC18B",
          shape: "circle",
          radius: 2,
          offsetX: 0,
          offsetY: 0,
          showNullDataPoints: true,
        },
        tooltip: {
          enabled: true,
        },

        grid: {
          padding: {
            top: -10,
          },
        },
        yaxis: {
          min: 0,
          max: 100,
        },
      },
    };
  },
  methods: {
    updateChart: function () {
      console.log(this.model);
      // if (this.model == "2023") this.series = [90];
      // else this.series = [76];
    },
  },
};
</script>

<style scoped lang="scss"></style>
