<template>
  <q-card class="full-height">
    <q-card-section class="q-pb-sm">
      <div class="row justify-between flex-center q-gutter-x-sm">
        <div class="text-subtitle2 col-6">{{ $t("gaugeCourseRating") }}</div>
        <q-select
          dense
          outlined
          v-model="model"
          class="col"
          :options="options"
          @update:model-value="updateChart()"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-pb-lg">
      <div>
        <apexchart
          type="radialBar"
          height="300"
          :options="chartOptions"
          :series="series"
        />
      </div>
      <div class="text-center text-weight-medium text-grey-5 q-mt-sm">
        {{ $t("gaugeCourseRatingText") }}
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
          type: "radialBar",
          offsetY: -20,
        },
        plotOptions: {
          radialBar: {
            startAngle: -90,
            endAngle: 90,
            hollow: {
              size: "60%",
            },
            track: {
              background: "#e5e7eb",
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
                fontSize: "38px",
                fontFamily: "Rubik",
                fontWeight: 600,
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
          colors: ["#444BF3"],
        },
        stroke: {
          lineCap: "round",
        },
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
.vue-apexcharts {
  min-height: 0 !important;
  max-height: 150px;
}
:deep(.apexcharts-canvas) {
  height: 100% !important;
}
</style>
