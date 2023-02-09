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
        <div
          v-for="(label, index) in choicesLabels"
          class="flex justify-between"
        >
          <div>
            <q-badge
              rounded
              class="q-mr-sm"
              :style="{
                backgroundColor: badgeColor(label),
              }"
            />
            {{ $t(label) }}
          </div>
          <span class="text-weight-bold q-ml-lg">{{ data[index] }}</span>
        </div>
      </div>
    </div>
  </q-card-section>
</template>
<script lang="ts">
import { Choice } from "src/models/question";

export default {
  name: "EvaluationPieChart",
  components: {},
  props: {
    choices: {
      type: Array as () => Choice[],
      required: true,
    },
    data: {
      type: Array as () => number[],
      required: true,
    },
  },
  methods: {
    badgeColor(label: string) {
      return label === "choice.yes"
        ? "rgba(13, 193, 139, 1)"
        : label === "choice.no"
        ? "rgba(239, 70, 70, 1)"
        : label === "choice.male"
        ? "rgba(68, 75, 243, 1)"
        : label === "choice.female"
        ? "rgba(144, 65, 217, 1)"
        : label === "choice.diverse"
        ? "rgba(13, 193, 139, 1)"
        : label === "choice.notSpecified"
        ? "rgba(101, 235, 171, 1)"
        : "rgba(68, 75, 243, 1)";
    },
  },
  data() {
    return {
      series: this.data,
    };
  },
  computed: {
    chartOptions() {
      return {
        labels: this.choicesLabels,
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
        tooltip: {
          y: {
            formatter: function (val: any) {
              return val;
            },
            title: {
              formatter: (label: any) => `${this.$t(label)}: `,
            },
          },
        },
        colors: this.chartColor,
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
      };
    },
    chartColor() {
      return this.choicesLabels.map((label) => {
        return label === "choice.yes"
          ? "rgba(13, 193, 139, 1)"
          : label === "choice.no"
          ? "rgba(239, 70, 70, 1)"
          : label === "choice.male"
          ? "rgba(68, 75, 243, 1)"
          : label === "choice.female"
          ? "rgba(144, 65, 217, 1)"
          : label === "very_good"
          ? "rgba(13, 193, 139, 1)"
          : label === "choice.notSpecified"
          ? "rgba(101, 235, 171, 1)"
          : "rgba(68, 75, 243, 1)";
      });
    },
    choicesLabels(): string[] {
      return this.choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => a.choiceKey);
    },
  },
};
</script>

<style lang="scss" scoped></style>
