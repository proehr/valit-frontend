<template>
  <q-card-section class="col row" :class="{ 'q-mt-md': $q.screen.gt.xs }">
    <div class="col-xs-12 col-sm-11 col-md-10 col-lg-9">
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
    bothSidesNegative: {
      type: Boolean,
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
          stacked: true,
          toolbar: {
            show: false,
          },
        },
        colors: this.colors,
        plotOptions: {
          bar: {
            columnWidth: "18px",
            borderRadius: 4,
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
            breakpoint: 880,
            options: {
              legend: {
                show: true,
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
              xaxis: {
                labels: {
                  show: false,
                },
              },
            },
          },
          {
            breakpoint: 600,
            options: {
              legend: {
                show: false,
              },
              xaxis: {
                labels: {
                  show: true,
                },
              },
            },
          },
          {
            breakpoint: 480,
            options: {
              legend: {
                show: true,
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
              xaxis: {
                labels: {
                  show: false,
                },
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
          categories: this.choicesLabels,
          labels: {
            style: {
              fontSize: "12px",
              color: "#6B7280",
            },
            offsetY: 2,
            maxHeight: 80,
          },
        },
        yaxis: {
          labels: {
            style: {
              fontSize: "12px",
            },
            formatter: function (val: number) {
              return val.toFixed(0);
            },
          },
        },
      };
    },
    colors() {
      if (!this.bothSidesNegative) {
        return [
          "rgba(239, 70, 70, 1)",
          "rgba(255, 98, 98,1)",
          "rgba(68, 75, 243, 1)",
          "rgba(13, 193, 139, 1)",
          "rgba(101, 235, 171, 1)",
        ];
      }
      return [
        "rgba(239, 70, 70, 1)",
        "rgba(255, 98, 98,1)",
        "rgba(13, 193, 139, 1)",
        "rgba(255, 98, 98,1)",
        "rgba(239, 70, 70, 1)",
      ];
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
