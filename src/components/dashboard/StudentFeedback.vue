<template>
  <q-card class="q-pa-sm" id="capture-feedback">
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
    async handlePiPRequest() {
      const video = document.querySelector("#pip-target") as HTMLVideoElement;
      if (!video || !document.pictureInPictureEnabled) return;
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture().then(() => {
          video.pause();
          video.srcObject = null;
          video.removeEventListener("loadedmetadata", () => {}, true);
          video.removeEventListener("leavepictureinpicture", () => {}, true);
        });
        return;
      }

      const captureFeedback = document.querySelector("#capture-feedback");
      if (!captureFeedback) return;
      html2canvas(captureFeedback as HTMLElement, { allowTaint: true })
        .then((canvas) => {
          console.log(captureFeedback);
          const stream = canvas.captureStream();
          video.srcObject = stream;
          video.addEventListener("loadedmetadata", () => {
            try {
              this.enterPictureInPicture(video);
            } catch (error) {
              console.error(error);
            }
          });

          video.addEventListener("leavepictureinpicture", () => {
            console.log("leavepictureinpicture");
            video.pause();
            video.srcObject = null;
            video.removeEventListener("loadedmetadata", () => {}, true);
            video.removeEventListener("leavepictureinpicture", () => {}, true);
          });
        })
        .catch((err) => {
          console.error(err);
        });
    },

    async enterPictureInPicture(videoElement: HTMLVideoElement) {
      try {
        await videoElement
          .requestPictureInPicture()
          .then((pictureInPictureWindow) => {
            console.log("Entered Picture-in-Picture mode");
            pictureInPictureWindow.addEventListener(
              "resize",
              () => console.log("resized PiP"),
              false
            );
          })
          .catch((error) => {
            console.error(error);
          });
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>
