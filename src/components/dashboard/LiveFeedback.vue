<template>
  <template v-if="isCourseLive">
    <HeaderLayout
      v-if="course"
      class="q-my-xl"
      :title="course.name"
      secondaryButtonIcon="r_picture_in_picture"
      secondaryButtonTooltip="Open in Picture-in-Picture"
      :primaryButtonTitle="$t('liveFeedbackShowQR')"
      @secondaryActionClick="handlePiPRequest"
      @primaryActionClick="showQRCode"
    >
      <template v-slot:subTitle>
        <div class="row q-gutter-x-lg q-gutter-y-sm">
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
            <div>{{ formatCourseTime(course) }}</div>
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
            10/{{ course.studentCount }} {{ $t("liveFeedbackParticipants") }}
          </div>
        </div>
      </template>
    </HeaderLayout>
    <div class="row q-col-gutter-md" id="capture">
      <div class="col-xs-12 col-sm-5">
        <StudentFeedbackLive />
      </div>
      <div class="col-xs-12 col-sm">
        <SurveyLive />
      </div>
    </div>
  </template>
  <div v-else class="flex flex-center column q-pt-xl">
    <q-avatar
      icon="cast_for_education"
      text-color="grey-5"
      class="bg-grey-2"
      size="100px"
    />
    <div class="text-h6 text-bold q-mt-md q-mb-sm">No active course</div>
    <div class="text-grey-8">There is no active course at the moment.</div>
  </div>
  <video id="pip-target" autoplay style="display: none"></video>
  <DrawerRight />
  <ShowQRCode v-model="showQRCodeModal" :data="qrCodeData" />
</template>

<script lang="ts">
import axios from "axios";
import HeaderLayout from "../layout/HeaderLayout.vue";
import DrawerRight from "./DrawerRight.vue";
import StudentFeedbackLive from "./StudentFeedback.vue";
import SurveyLive from "./SurveyLive.vue";
import SecondaryButton from "../utils/SecondaryButton.vue";
import ShowQRCode from "../dialogs/ShowQRCode.vue";
import { useUserStore } from "src/stores/user";
import html2canvas from "html2canvas";
import { QRCodeData } from "src/models/models";
import { Course, formatCourseTime } from "src/models/course";

export default {
  components: {
    HeaderLayout,
    DrawerRight,
    StudentFeedbackLive,
    SurveyLive,
    SecondaryButton,
    ShowQRCode,
  },
  props: {
    course: {
      type: Object as () => Course,
      required: true,
    },
  },
  data() {
    return {
      isCourseLive: true,
      showQRCodeModal: false,
      qrCodeData: {} as QRCodeData,
      qrCodeModalKey: 0,
    };
  },
  mounted() {
    const video = document.querySelector("#pip-target") as HTMLVideoElement;
    if (!video) return;
    video.addEventListener("leavepictureinpicture", () => {
      console.log("leavepictureinpicture");
      video.pause();
      video.srcObject = null;
    });

    this.$q.loading.show();
    const store = useUserStore();
    if (!store.user) return;

    const config = {
      url: "http://localhost:8080/api/courses/1/qr-code",
      method: "GET",
      headers: {
        Authorization: `Bearer ${store.user.token}`,
      },
    };
    axios
      .request(config)
      .then((response: { data: QRCodeData }) => {
        this.qrCodeData = response.data;
      })
      .catch((error: { message: any }) => {
        this.$q.notify({
          message: error.message,
          color: "red-7",
        });
      })
      .finally(() => this.$q.loading.hide());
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
    formatCourseTime(course: Course) {
      return formatCourseTime(course, true);
    },
    showQRCode() {
      this.showQRCodeModal = true;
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
