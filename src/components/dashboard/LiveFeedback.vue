<template>
  <HeaderLayout
    class="q-my-xl"
    title="Media Programming"
    primaryButtonTitle="Show QR Code"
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
  <div class="row justify-end q-my-md">
    <SecondaryButton
      icon="r_picture_in_picture"
      tooltip="Open in Picture-in-Picture"
      class="q-mr-xs"
      @click="handlePiPRequest"
    >
    </SecondaryButton>
    <!-- <q-btn
      icon="r_picture_in_picture"
      flat
      dense
      class="bg-white col-sm-1"
      @click=""
    >
      <q-tooltip>Open in Picture-in-Picture</q-tooltip></q-btn
    > -->
  </div>
  <div class="row q-gutter-md" id="capture">
    <StudentFeedbackLive class="col" />
    <SurveyLive class="col" />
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
  methods: {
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

      const captureLiveFeature = document.querySelector("#capture");
      if (!captureLiveFeature) return;
      html2canvas(captureLiveFeature as HTMLElement, { allowTaint: true }).then(
        (canvas) => {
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
          });
        }
      );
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
