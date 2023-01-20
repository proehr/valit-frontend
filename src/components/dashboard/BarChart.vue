<script lang="ts">
export default {
  name: "BarChart",
  props: {
    negative: {
      type: Number,
      required: true,
    },
    positive: {
      type: Number,
      required: true,
    },
    userAmount: {
      type: Number,
      required: true,
    },
  },
};
</script>

<template>
  <!-- Chart -->
  <div class="bar-chart q-mb-md">
    <div
      class="bar-chart-negative"
      :style="{ width: `${(negative / userAmount) * 100}%` }"
    ></div>
    <div
      class="bar-chart-positive"
      :style="{ width: `${(positive / userAmount) * 100}%` }"
    ></div>
  </div>

  <!-- Amount -->
  <div class="row justify-start q-gutter-x-md q-my-sm">
    <div>
      <q-icon
        name="r_sentiment_dissatisfied"
        size="16px"
        color="red"
        class="q-mr-xs"
      />
      <div class="inline-block" style="vertical-align: middle">
        {{ negative }}
      </div>
    </div>
    <div>
      <q-icon
        name="r_sentiment_satisfied"
        size="16px"
        color="secondary"
        class="q-mr-xs"
      />
      <div class="inline-block" style="vertical-align: middle">
        {{ positive }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bar-chart {
  position: relative;
  height: 14px;
  border-radius: 4px;
}

.bar-chart::after {
  clear: both;
}

.bar-chart-negative {
  position: absolute;
  top: 0;
  left: -2px;
  height: 100%;
  background-color: #ef4646;
  border-radius: 4px;
}

.bar-chart-positive {
  position: absolute;
  top: 0;
  right: -2px;
  height: 100%;
  background-color: $secondary;
  border-radius: 4px;
}
</style>
