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
        <!-- TODO: make header dynamic -->
        <div class="row q-gutter-x-lg q-gutter-y-sm">
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
            <div>{{ formatCourseTime(course) }}</div>
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_group" color="grey-5" class="q-mr-sm" />
            {{ users.length }} / {{ course.studentCount }}
            {{ $t("participantNumber") }}
          </div>
        </div>
      </template>
    </HeaderLayout>
    <div class="row q-col-gutter-md" id="capture">
      <div class="col-xs-12 col-sm-5">
        <StudentFeedbackLive
          :userAmount="users.length"
          :positiveSpeed="positiveSpeed.length"
          :negativeSpeed="negativeSpeed.length"
          :positiveAudio="positiveAudio.length"
          :negativeAudio="negativeAudio.length"
        />
      </div>
      <div class="col-xs-12 col-sm">
        <SurveyLive :surveyData="surveyCounts" />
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
import { SOCKET_URL } from "../../config";
import * as Stomp from "stompjs";
import { SocketMessage, SOCKET_MESSAGE_TYPE } from "src/models/socket";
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
  data() {
    return {
      course: {} as Course,
      isCourseLive: true,
      showQRCodeModal: false,
      qrCodeData: {} as QRCodeData,
      qrCodeModalKey: 0,
      webSocket: null as WebSocket | null,
      client: null as Stomp.Client | null,
      users: [] as number[],
      positiveAudio: [] as number[],
      negativeAudio: [] as number[],
      positiveSpeed: [] as number[],
      negativeSpeed: [] as number[],
      survey: [
        [] as number[],
        [] as number[],
        [] as number[],
        [] as number[],
      ] as number[][],
      surveyCounts: [0, 0, 0, 0] as number[],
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
      method: "GET",
      headers: {
        Authorization: `Bearer ${store.user.token}`,
      },
    };
    axios
      .get(
        `http://localhost:8080/api/courses/${this.$route.params.course_id}`,
        config
      )
      .then((response: { data: Course }) => {
        this.course = response.data as Course;
      })
      .catch((error: { message: any }) => {
        this.$q.notify({
          message: error.message,
          color: "red-7",
        });
      });

    axios
      .get(
        `http://localhost:8080/api/courses/${this.$route.params.course_id}/qr-code`,
        config
      )
      .then((response: { data: QRCodeData }) => {
        this.qrCodeData = response.data;
        this.openWebSocketConnection();
      })
      .catch((error: { message: any }) => {
        this.$q.notify({
          message: error.message,
          color: "red-7",
        });
      })
      .finally(() => {
        this.$q.loading.hide();
      });
  },
  beforeUnmount() {
    console.log("beforeUnmount");
    const video = document.querySelector("#pip-target") as HTMLVideoElement;
    if (!video) return;
    video.removeEventListener("leavepictureinpicture", () => {
      console.log("leavepictureinpicture");
      video.pause();
      video.srcObject = null;
    });
    this.closeWebSocketConnection();
  },
  methods: {
    openWebSocketConnection() {
      this.webSocket = new WebSocket(SOCKET_URL);
      this.client = Stomp.over(this.webSocket);
      this.client.connect({}, (frame: Stomp.Frame | undefined) => {
        if (!this.client) return;
        console.log("Connected: " + frame);
        this.client.subscribe(
          `/queue/${this.qrCodeData.shortcode}`,
          (message: { body: string }) => {
            console.log(message);
            if (message.body) {
              this.processMessageBody(JSON.parse(message.body));
            }
          }
        );
      });
    },
    processMessageBody(messageBody: SocketMessage) {
      switch (messageBody.messageType) {
        case SOCKET_MESSAGE_TYPE.NEW_PARTICIPANT:
          if (!this.users.includes(messageBody.participant))
            this.users.push(messageBody.participant);
          if (!this.positiveSpeed.includes(messageBody.participant))
            this.positiveSpeed.push(messageBody.participant);
          if (!this.positiveAudio.includes(messageBody.participant))
            this.positiveAudio.push(messageBody.participant);
          break;
        case SOCKET_MESSAGE_TYPE.PARTICIPANT_LEFT:
          //TODO only add this if neccessary
          break;
        case SOCKET_MESSAGE_TYPE.AUDIO_NOT_OK:
          var index = this.positiveAudio.indexOf(messageBody.participant);
          if (index > -1) {
            this.positiveAudio.splice(index, 1);
          }
          if (!this.negativeAudio.includes(messageBody.participant))
            this.negativeAudio.push(messageBody.participant);
          break;
        case SOCKET_MESSAGE_TYPE.AUDIO_OK:
          var index = this.negativeAudio.indexOf(messageBody.participant);
          if (index > -1) {
            this.negativeAudio.splice(index, 1);
          }
          if (!this.positiveAudio.includes(messageBody.participant))
            this.positiveAudio.push(messageBody.participant);
          break;
        case SOCKET_MESSAGE_TYPE.SPEED_NOT_OKAY:
          var index = this.positiveSpeed.indexOf(messageBody.participant);
          if (index > -1) {
            this.positiveSpeed.splice(index, 1);
          }
          if (!this.negativeSpeed.includes(messageBody.participant))
            this.negativeSpeed.push(messageBody.participant);
          break;
        case SOCKET_MESSAGE_TYPE.SPEED_OK:
          var index = this.negativeSpeed.indexOf(messageBody.participant);
          if (index > -1) {
            this.negativeSpeed.splice(index, 1);
          }
          if (!this.positiveSpeed.includes(messageBody.participant))
            this.positiveSpeed.push(messageBody.participant);
          break;
        case SOCKET_MESSAGE_TYPE.SURVEY_A:
          this.processSurveyAnswer(messageBody.participant, 0);
          console.log(this.survey[0].length);
          break;
        case SOCKET_MESSAGE_TYPE.SURVEY_B:
          this.processSurveyAnswer(messageBody.participant, 1);
          break;
        case SOCKET_MESSAGE_TYPE.SURVEY_C:
          this.processSurveyAnswer(messageBody.participant, 2);
          break;
        case SOCKET_MESSAGE_TYPE.SURVEY_D:
          this.processSurveyAnswer(messageBody.participant, 3);
          break;
      }
      if (document.pictureInPictureElement) {
        this.renderNewPiP();
      }
    },
    processSurveyAnswer(participant: number, answerIndex: number) {
      for (let i = 0; i < this.survey.length; i++) {
        if (i === answerIndex) {
          if (!this.survey[i].includes(participant))
            this.survey[i].push(participant);
        } else {
          let index = this.survey[i].indexOf(participant);
          if (index > -1) {
            this.survey[i].splice(index, 1);
          }
        }
        this.surveyCounts[i] = this.survey[i].length;
      }
    },
    closeWebSocketConnection() {
      if (this.client && this.webSocket) {
        //todo use correct shortcode
        this.client.unsubscribe("/queue/CvvmJ");
        this.webSocket.close();
      }
    },
    formatCourseTime(course: Course) {
      return formatCourseTime(course, true);
    },
    showQRCode() {
      this.showQRCodeModal = true;
    },
    async renderNewPiP() {
      await this.$nextTick(() => {
        const video = document.querySelector("#pip-target") as HTMLVideoElement;
        if (!VideoColorSpace) return;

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
      });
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
