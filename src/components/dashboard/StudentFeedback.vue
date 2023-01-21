<template>
  <q-card class="q-pa-sm" id="capture">
    <!-- header -->
    <q-card-section class="row justify-between items-center">
      <div class="text-subtitle1">Student Feedback</div>
      <q-btn icon="open_in_new" flat dense @click="handlePiPRequest" />
    </q-card-section>

    <!-- Speed -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">Speed of lecture</div>
      <BarChart
        :userAmount="userAmount"
        :negative="negativeSpeed"
        :positive="positiveSpeed"
      />
      <q-separator class="q-mt-lg" />
    </q-card-section>

    <!-- Audio -->
    <q-card-section>
      <div class="text-weight-medium q-mb-md">Audible comprehensibility</div>
      <BarChart
        :userAmount="userAmount"
        :negative="negativeAudio"
        :positive="positiveAudio"
      />
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import BarChart from "./BarChart.vue";
import html2canvas from "html2canvas";

export default {
  components: {
    BarChart,
  },
  mounted() {
    // html2canvas(document.querySelector("#capture")!).then((canvas) => {
    //   // document.body.appendChild(canvas);
    //   console.log("canvas: ", canvas);
    //   const video = document.querySelector("video");
    //   if (video === null) {
    //     return;
    //   }
    //   const stream = canvas.captureStream();
    //   video.srcObject = stream;
    //   console.log("video: ", video);
    //   // video.requestPictureInPicture();
    // });
  },
  setup() {
    return {};
  },
  data() {
    return {
      userAmount: 10,
      negativeSpeed: 3,
      positiveSpeed: 7,
      negativeAudio: 8,
      positiveAudio: 2,
    };
  },
  methods: {
    handlePiPRequest() {
      html2canvas(document.querySelector("#capture")!).then((canvas) => {
        const video = document.querySelector("#pip-target") as HTMLVideoElement;
        if (video === null) {
          return;
        }

        const stream = canvas.captureStream();
        video.srcObject = stream;
        video.addEventListener("loadedmetadata", () => {
          this.enterPictureInPicture(video);
        });
      });
    },

    enterPictureInPicture(videoElement: HTMLVideoElement) {
      if (
        document.pictureInPictureEnabled &&
        !videoElement.disablePictureInPicture
      ) {
        try {
          if (document.pictureInPictureElement) {
            document.exitPictureInPicture();
          }

          videoElement.requestPictureInPicture();
        } catch (err) {
          console.error(err);
        }
      }
    },
  },
};
</script>
