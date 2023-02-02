<template>
  <BackgroundLayout>
    <q-card class="live-card column q-px-lg">
      <div
        class="flex justify-center items-center q-gutter-xs q-mt-lg text-center"
      >
        <div class="countdown bg-grey-2 q-pa-xs">{{ hours }}</div>
        <div>:</div>
        <div class="countdown bg-grey-2 q-pa-xs">{{ minutes }}</div>
        <div>:</div>
        <div class="countdown bg-grey-2 q-pa-xs">{{ seconds }}</div>
      </div>

      <q-card-section class="q-px-none q-mb-sm">
        <div class="text-h5 text-weight-bold text-center">
          Media Programming
        </div>
      </q-card-section>
      <div class="row justify-evenly full-width q-mt-sm q-mb-lg">
        <q-btn
          no-caps
          no-wrap
          label="Live Feedback"
          to="feedback"
          class="col q-mr-sm"
          :class="
            route.path === `/live/${route.params.id}/feedback`
              ? 'bg-grey-9 text-white'
              : 'bg-grey-2 text-grey-5'
          "
        />
        <q-btn
          no-caps
          label="Evaluation"
          to="evaluation"
          class="col q-ml-sm"
          :class="
            route.path === `/live/${route.params.id}/evaluation`
              ? 'bg-grey-9 text-white'
              : 'bg-grey-2 text-grey-5'
          "
        />
      </div>
      <slot></slot>
    </q-card>
  </BackgroundLayout>
  <router-view />
</template>

<script lang="ts">
import BackgroundLayout from "./BackgroundLayout.vue";
import { useRoute } from "vue-router";

export default {
  name: "LiveLayout",
  components: { BackgroundLayout },
  setup() {
    const route = useRoute();
    return { route };
  },
  data() {
    return {
      intervalId: 0,
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  },
  methods: {
    connect: function () {
      console.log("connect");
    },
    startTimer(duration: any) {
      var timer: any = duration;
      this.intervalId = window.setInterval(() => {
        var hours = parseInt((timer / 3600).toString(), 10);
        var minutes = parseInt(((timer % 3600) / 60).toString(), 10);
        var seconds = parseInt((timer % 60).toString(), 10);

        this.hours = hours < 10 ? `0${hours}` : `${hours}`;
        this.minutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
        this.seconds = seconds < 10 ? `0${seconds}` : `${seconds}`;

        if (--timer < 0) {
          timer = duration;
        }
      }, 1000);
    },
  },
  mounted() {
    this.startTimer(10 * 3600);
  },
  beforeDestroy() {
    clearInterval(this.intervalId);
  },
};
</script>

<style scoped lang="scss">
.live-card {
  width: 96%;
  min-width: 300px;
  max-width: 1024px;
  min-height: 85vh;
}

.live-card {
  @media (min-width: $breakpoint-md) {
    max-width: 1024px;
  }
}

.countdown {
  border-radius: 4px;
  min-width: 30px;
  font-weight: 600;
}
</style>
