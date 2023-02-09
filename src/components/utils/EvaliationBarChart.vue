<template>
  <q-card-section
    class="col row q-pt-none"
    :class="{ 'q-mt-lg': $q.screen.gt.xs }"
  >
    <div class="col-xs-11 col-md-10 col-lg-9">
      <apexchart
        type="bar"
        height="200"
        :options="chartOptions"
        :series="series"
      ></apexchart>
    </div>
  </q-card-section>
</template>

<script lang="ts">
import { Choice } from "src/models/question";

export default {
  name: "EvaluationBarChart",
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
  data() {
    return {
      series: [
        {
          name: this.$t("evaluation.studentsLabel"),
          data: this.data,
        },
      ],
    };
  },
  computed: {
    chartOptions() {
      return {
        chart: {
          type: "bar",
          toolbar: {
            show: false,
          },
        },
        colors: ["rgba(68, 75, 243, 1)"],
        plotOptions: {
          bar: {
            columnWidth: "18px",
            borderRadius: 4,
            distributed: true,
            horizontal: true,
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
        tooltip: {
          y: {
            formatter: function (val: any) {
              return val;
            },
          },
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                show: true,
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
              yaxis: {
                labels: {
                  show: false,
                  maxWidth: 0,
                },
              },
            },
          },
        ],
        xaxis: {
          categories: this.choicesLabels,
          labels: {
            style: {
              fontSize: "12px",
              color: "#6B7280",
            },
            formatter: function (val: any) {
              return val.toFixed(0);
            },
            offsetY: 2,
          },
        },
      };
    },
    choicesLabels(): string[] {
      return this.choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => this.$t(a.choiceKey));
    },
  },
};
</script>

<style scoped lang="scss"></style>
