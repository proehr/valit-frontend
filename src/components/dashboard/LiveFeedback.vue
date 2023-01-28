<template>
  <HeaderLayout
    class="q-my-xl"
    title="Media Programming"
    secondaryButtonIcon="r_picture_in_picture"
    secondaryButtonTooltip="Open in Picture-in-Picture"
    primaryButtonTitle="Show QR Code"
    @secondaryActionClick="handlePiPRequest"
    @primaryActionClick="handleShowQRCode"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-x-lg q-gutter-y-sm">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
          <div>Mo, 14:00-15:30 | weekly</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          10/20 participants
        </div>
      </div>
    </template>
  </HeaderLayout>
  <DrawerRight />
  <div class="row q-col-gutter-md" id="capture">
    <div class="col-xs-12 col-sm-5">
      <StudentFeedbackLive />
    </div>
    <div class="col-xs-12 col-sm">
      <SurveyLive />
    </div>
  </div>
  <video id="pip-target" autoplay style="display: none"></video>
</template>

<script lang="ts">
import HeaderLayout from "../layout/HeaderLayout.vue";
import DrawerRight from "./DrawerRight.vue";
import StudentFeedbackLive from "./StudentFeedback.vue";
import SurveyLive from "./SurveyLive.vue";
import SecondaryButton from "../utils/SecondaryButton.vue";
import html2canvas from "html2canvas";

export default {
  components: {
    HeaderLayout,
    DrawerRight,
    StudentFeedbackLive,
    SurveyLive,
    SecondaryButton,
  },
  mounted() {
    const video = document.querySelector("#pip-target") as HTMLVideoElement;
    if (!video) return;
    video.addEventListener("leavepictureinpicture", () => {
      console.log("leavepictureinpicture");
      video.pause();
      video.srcObject = null;
    });
  },
  beforeUnmount() {
    const video = document.querySelector("#pip-target") as HTMLVideoElement;
    if (!video) return;
    video.removeEventListener("leavepictureinpicture", () => {
      console.log("leavepictureinpicture");
      video.pause();
      video.srcObject = null;
    });
  },
  methods: {
    handleShowQRCode() {
      // TODO: implement
      console.log("Show QR-Code");
    },
    async handlePiPRequest() {
      const video = document.querySelector("#pip-target") as HTMLVideoElement;
      if (!video || !document.pictureInPictureEnabled) return;
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture().then(() => {
          video.pause();
          video.srcObject = null;
        });
        return;
      }

      const captureLiveFeature = document.getElementById("capture");
      if (!captureLiveFeature) return;
      html2canvas(captureLiveFeature, {
        allowTaint: true,
        scale: 2,
      }).then((canvas: { captureStream: () => any }) => {
        const stream = canvas.captureStream();
        video.srcObject = stream;
        video.addEventListener("loadedmetadata", () => {
          try {
            this.enterPictureInPicture(video);
          } catch (error) {
            console.error(error);
          }
        });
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
