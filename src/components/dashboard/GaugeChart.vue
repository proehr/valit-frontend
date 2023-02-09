<template>
  <q-card class="full-height">
    <q-card-section class="q-pb-sm">
      <div class="row justify-between flex-center q-gutter-x-sm">
        <div class="text-subtitle2 col-7">{{ $t("gaugeCourseRating") }}</div>
      </div>
    </q-card-section>
    <q-card-section v-if="overAllRating == '-1'">
      <div class="flex flex-center column q-mt-sm" style="min-height: 208px">
        <q-avatar
          icon="r_manage_search"
          text-color="grey-5"
          class="bg-grey-2"
          size="100px"
        />
        <div class="q-mt-md q-px-xl text-weight-medium text-grey-5 text-center">
          {{ $t("dashboard.noData") }}
        </div>
      </div>
    </q-card-section>
    <q-card-section v-else class="q-px-sm q-pb-lg">
      <div>
        <apexchart
          type="radialBar"
          height="300"
          :options="chartOptions"
          :series="series"
        />
      </div>
      <div class="text-center text-weight-medium text-grey-5 q-px-sm q-mt-sm">
        {{ $t("gaugeCourseRatingText") }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  props: {
    overAllRating: {
      type: String,
      required: true,
    },
  },
  computed: {
    series(): any[] {
      return [this.overAllRating];
    },
  },
  data() {
    return {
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
