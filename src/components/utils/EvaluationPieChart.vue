<template>
  <q-card-section
    class="row flex col q-pl-none"
    :class="{ 'q-mt-lg': $q.screen.gt.xs }"
  >
    <div
      class="col-xs-12 col-sm col-md-10 col-lg-10 row flex-center q-gutter-y-md"
    >
      <apexchart
        type="donut"
        height="230"
        class="col-xs-12 col-sm-6 col-md-8 col-lg-9 flex justify-center"
        :options="chartOptions"
        :series="series"
      />
      <div
        class="col-sm-5 col-xs-5 col-md column q-gutter-y-md flex justify-center"
        :class="{ 'q-mb-md': $q.screen.lt.sm }"
      >
        <div v-for="(label, index) in labels" class="flex justify-between">
          <div>
            <q-badge
              rounded
              :color="
                label === 'Yes' ? 'secondary' : label === 'No' ? 'red-7' : ''
              "
              class="q-mr-sm"
              :style="{backgroundColor: getLabelColor(label as string)}"
            />
            {{ label }}
          </div>
          <span class="text-weight-bold q-ml-lg">{{ data[index] }}</span>
        </div>
      </div>
    </div>
  </q-card-section>
</template>
<script lang="ts">
import { getLabelColor } from "./ColorGenerator";
export default {
  name: "EvaluationPieChart",
  components: {},
  props: {
    labels: {
      type: Array as () => string[],
      required: true,
    },
    data: {
      type: Array as () => number[],
      required: true,
    },
  },
  methods: {
    getLabelColor,
  },
  data() {
    return {
      series: this.data,
      chartOptions: {
        labels: this.labels,
        chart: {
          type: "donut",
        },
        dataLabels: {
          enabled: false,
        },
        legend: { show: false },
        plotOptions: {
          pie: {
            donut: {
              size: "76%",
            },
          },
        },
        colors: this.labels.map((label) => {
          return label === "Yes"
            ? "rgba(13, 193, 139, 1)"
            : label === "No"
            ? "rgba(239, 70, 70, 1)"
            : getLabelColor(label as string); // "rgba(158, 158, 158)";
        }),
        responsive: [
          {
            breakpoint: 770,
            options: {
              chart: {
                width: 180,
                height: 180,
              },
              legend: {
                position: "bottom",
              },
            },
          },
          {
            breakpoint: 600,
            options: {
              chart: {
                width: 230,
                height: 230,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
    };
  },
};
</script>

<style lang="scss" scoped></style>
