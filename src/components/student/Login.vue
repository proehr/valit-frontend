<template>
  <q-card class="login-card column flex-center q-px-md justify-between no-wrap">
    <!-- Logo -->
    <q-card-section>
      <q-img
        style="width: 136px; color: black !important"
        class="logo q-mt-lg"
        src="/src/assets/logo/logo-full-black.svg"
      />
    </q-card-section>

    <!-- input & scan QR code button -->
    <q-card-section class="full-width">
      <q-input
        outlined
        dense
        label="Enter code"
        type="text"
        id="username"
        v-model="code"
        :autofocus="true"
        :error="codeError"
        error-message="Please enter a code"
      />
      <div
        class="text-center text-weight-bold q-mt-md"
        :class="{ 'q-mb-xl': !showCamera }"
      >
        or
      </div>
      <q-btn
        v-if="!showCamera"
        no-caps
        class="full-width"
        @click="turnCameraOn()"
      >
        <q-icon name="qr_code_scanner" class="q-mr-sm"></q-icon>
        Scan QR Code
      </q-btn>
    </q-card-section>

    <!-- render Camera to scan QR Code -->
    <q-card-section v-if="showCamera && !qrError" class="q-pt-none">
      <qrcode-stream
        v-if="!destroyed"
        :camera="camera"
        @decode="onDecode"
        @init="onInit"
      >
        <q-spinner
          v-if="loadingCamera"
          color="primary"
          size="3em"
          :thickness="2"
        />
      </qrcode-stream>
    </q-card-section>

    <!-- render camera error -->
    <q-card-section v-if="qrError">
      <p class="text-subtitle1 text-red">{{ qrError }}</p>
    </q-card-section>

    <!-- render QR code result -->
    <q-card-section v-if="qrResult">
      <p class="decode-result">
        QR-Code result: <b>{{ qrResult }}</b>
      </p>
    </q-card-section>

    <!-- Next button-->
    <q-card-section class="full-width">
      <q-btn no-caps color="primary" class="full-width" @click="connect">
        Next
      </q-btn>
    </q-card-section>

    <!-- To teachers view button-->
    <q-card-section class="q-mb-sm">
      <router-link
        to="login"
        style="text-decoration: none"
        class="q-mx-auto flex flex-center text-weight-medium"
      >
        To teachers view
        <q-icon name="trending_flat" size="sm" class="q-ml-xs" />
      </router-link>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
// @ts-ignore
import { QrcodeStream } from "vue3-qrcode-reader";
import { useRouter } from "vue-router";
import axios from "axios";
import { useStudentStore } from "src/stores/student";
import { ShortEvaluation } from "src/models/evaluation";

export default {
  name: "StudentLogin",
  components: { QrcodeStream },
  setup() {
    const router = useRouter();
    const store = useStudentStore();
    return { router, store };
  },
  data() {
    return {
      code: "",
      codeError: false,
      camera: "auto",
      showCamera: false,
      qrResult: "",
      qrError: "",
      loadingCamera: false,
      destroyed: false,
    };
  },

  methods: {
    fetchEvaluation(shortCode: string) {
      const config = {
        headers: {
          Authorization: `Bearer ${this.store.token}`,
        },
      };
      axios
        .get(
          `http://localhost:8080/api/evaluations/${shortCode}/questions`,
          config
        )
        .then((response) => {
          this.store.setShortCode(shortCode);
          this.store.setCurrentEvaluation(response.data as ShortEvaluation);
          localStorage.setItem(
            "currentEvaluation",
            JSON.stringify(response.data)
          );

          const data = {
            messageType: "NEW_PARTICIPANT",
          };
          axios
            .post(`http://localhost:8080/live/${shortCode}`, data, config)
            .then((response) => {
              console.log(response);
            })
            .catch((error) => {
              console.log(error);
              this.$q.notify({
                message: this.$t("error.shortCode"),
                color: "red-7",
              });
            });

          this.router.push(`live/${shortCode}/feedback`);
        })
        .catch((error) => {
          console.log(error);
          this.$q.notify({
            message: this.$t("error.shortCode"),
            color: "red-7",
          });
        });
    },
    connect: function () {
      console.log("code:", this.code);
      if (this.code === "" || this.code === null) {
        this.codeError = true;
        return;
      }

      this.fetchEvaluation(this.code);
    },
    turnCameraOn() {
      this.loadingCamera = true;
      this.camera = "auto";
      this.showCamera = true;
      this.qrResult = "";
    },

    turnCameraOff() {
      this.camera = "off";
      this.showCamera = false;
      this.destroyed = true;
      this.$nextTick(() => {
        this.destroyed = false;
      });
    },

    async onDecode(decodedString: string) {
      this.qrResult = decodedString;
      this.turnCameraOff();
      this.fetchEvaluation(this.qrResult);
    },

    async onInit(promise: any) {
      try {
        await promise;
        console.log("promise:", promise);
      } catch (error: any) {
        if (error.name === "NotAllowedError") {
          this.qrError = "ERROR: You need to grant camera access permission";
        } else if (error.name === "NotFoundError") {
          this.qrError = "ERROR: No camera on this device";
        } else if (error.name === "NotSupportedError") {
          this.qrError = "ERROR: Secure context required (HTTPS, localhost)";
        } else if (error.name === "NotReadableError") {
          this.qrError = "ERROR: Is the camera already in use?";
        } else if (error.name === "OverconstrainedError") {
          this.qrError = "ERROR: Installed cameras are not suitable";
        } else if (error.name === "StreamApiNotSupportedError") {
          this.qrError = "ERROR: Stream API is not supported in this browser";
        } else if (error.name === "InsecureContextError") {
          this.qrError =
            "ERROR: Camera access is only permitted in secure context. Use HTTPS or localhost rather than HTTP.";
        } else {
          this.qrError = `ERROR: Camera error (${error.name})`;
        }
      } finally {
        this.loadingCamera = false;
      }
    },
  },
};
</script>

<style scoped lang="scss">
.login-card {
  flex: 1 1 auto;

  width: 96%;
  min-width: 300px;
  max-width: 1024px;
  min-height: 100%;
}

:deep(.qrcode-stream-overlay) {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
