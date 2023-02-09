<template>
  <q-card-section class="q-mb-md q-px-none">
    <div class="text-subtitle1 q-mb-md">Feedback</div>
    <q-btn
      no-caps
      align="left"
      id="feedback-too-fast"
      class="feedback-button q-py-lg full-width relative"
      :class="{ 'active-feedback': isTooFast }"
      :ripple="false"
      :disable="isTooFast"
      :loading="isLoading"
      @click="
        handleFeedbackVote(
          SOCKET_MESSAGE_TYPE.SPEED_NOT_OKAY,
          'feedback-too-fast'
        )
      "
    >
      <span class="feedback-lecture-text">
        The lecture is too fast for me
      </span>

      <q-icon
        name="r_bolt"
        color="primary"
        class="feedback-icon absolute q-pa-sm"
      />
    </q-btn>
    <q-btn
      no-caps
      align="left"
      id="feedback-cant-hear"
      class="feedback-button q-mt-md q-py-lg full-width relative"
      :class="{ 'active-feedback': isCantHear }"
      :ripple="false"
      :disable="isCantHear"
      :loading="isLoading"
      @click="
        handleFeedbackVote(
          SOCKET_MESSAGE_TYPE.AUDIO_NOT_OK,
          'feedback-cant-hear'
        )
      "
    >
      I can't hear the lecture
      <q-icon
        name="r_volume_up"
        color="primary"
        class="feedback-icon absolute q-pa-sm"
      />
    </q-btn>
  </q-card-section>

  <q-card-section class="q-mb-xl q-px-none">
    <div class="text-subtitle1 q-mb-md">Survey</div>
    <ul class="quiz-button-list">
      <li v-for="answer in surveyAnswers" :key="answer.key">
        <!-- :disabled="userHasVoted" -->
        <q-btn
          no-caps
          class="text-h5 text-weight-bolder full-width q-pa-md"
          :label="answer.label"
          :value="answer.key"
          :class="{
            'active-quiz-button': userVoted && answer.key == voteAnswer,
          }"
          :disable="userVoted ? true : false"
          :ripple="false"
          @submit.prevent="handleSurveyVote"
          @click="handleSurveyVote(answer.key)"
        />
      </li>
    </ul>
  </q-card-section>
</template>

<script lang="ts">
import { LIVE_FEEDBACK_VOTE_COOLDOWN_MS } from "../../config";
import { SOCKET_MESSAGE_TYPE } from "src/models/socket";
import { useStudentStore } from "src/stores/student";
import axios from "axios";

export default {
  name: "LiveFeedback",
  components: {},
  setup() {
    const store = useStudentStore();
    return {
      store,
    };
  },
  data() {
    const surveyAnswers = [
      {
        label: "A",
        key: "SURVEY_A",
      },
      {
        label: "B",
        key: "SURVEY_B",
      },
      {
        label: "C",
        key: "SURVEY_C",
      },
      {
        label: "D",
        key: "SURVEY_D",
      },
    ];
    const isTooFast = this.checkIfUserVotedTooFast();
    const isCantHear = this.checkIfUserVotedCantHear();
    const isLoading = false;
    const userVoted =
      this.checkIfUserVotedSurvey() !== undefined ? true : false;
    const voteAnswer = this.checkIfUserVotedSurvey()?.answer;
    const shortCode = this.$route.params.id;

    return {
      shortCode,
      surveyAnswers,
      isTooFast,
      isCantHear,
      isLoading,
      userVoted,
      voteAnswer,
      SOCKET_MESSAGE_TYPE,
    };
  },
  mounted() {
    if (!this.store.token) {
      const token = localStorage.getItem("studentToken");
      if (!token) {
        this.$router.push("/");
        return;
      }
      this.store.setStudentToken(token);
    }

    // load too-fast-feedback cooldown from local storage
    const feedbackTooFast = localStorage.getItem("feedback-too-fast");
    if (feedbackTooFast) {
      const parsedFeedbackTooFast: { expiresAt: number } =
        JSON.parse(feedbackTooFast);

      const FEEDBACK_TOO_FAST_COOLDOWN =
        parsedFeedbackTooFast.expiresAt - Date.now();
      setTimeout(() => {
        this.isTooFast = false;
        return;
      }, FEEDBACK_TOO_FAST_COOLDOWN);
    }

    // load cant-hear-feedback cooldown from local storage
    const feedbackCantHear = localStorage.getItem("feedback-cant-hear");
    if (feedbackCantHear) {
      const parsedFeedbackCantHear: { expiresAt: number } =
        JSON.parse(feedbackCantHear);

      const FEEDBACK_CANT_HEAR_COOLDOWN =
        parsedFeedbackCantHear.expiresAt - Date.now();
      setTimeout(() => {
        this.isCantHear = false;
        return;
      }, FEEDBACK_CANT_HEAR_COOLDOWN);
    }

    // load survey vote cooldown from local storage
    const surveyVote = localStorage.getItem("surveyVote");
    if (!surveyVote) return;
    const parsedSurveyVote: { answer: string; expiresAt: number } =
      JSON.parse(surveyVote);

    const VOTE_COOLDOWN = parsedSurveyVote.expiresAt - Date.now();
    setTimeout(() => {
      this.userVoted = false;
      return;
    }, VOTE_COOLDOWN);
    return;
  },
  methods: {
    handleFeedbackVote: function (answer: string, buttonId: string) {
      this.isLoading = true;
      const button = document.getElementById(buttonId);
      if (!button) return;
      button.id === "feedback-too-fast"
        ? (this.isTooFast = true)
        : (this.isCantHear = true);

      localStorage.setItem(
        buttonId,
        JSON.stringify({
          hasSentFeedback: true,
          expiresAt: Date.now() + LIVE_FEEDBACK_VOTE_COOLDOWN_MS,
        })
      );
      const url = `http://localhost:8080/live/${this.shortCode}`;
      const data = {
        messageType: answer,
      };
      const config = {
        headers: {
          Authorization: `Bearer ${this.store.token}`,
        },
      };
      axios
        .post(url, data, config)
        .catch((error: { message: any }) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => this.$q.loading.hide());

      this.isLoading = false;
      setTimeout(() => {
        if (button.id === "feedback-too-fast") {
          this.isTooFast = false;
          const data = {
            messageType: "SPEED_OK",
          };
          axios
            .post(url, data, config)
            .catch((error: { message: any }) => {
              this.$q.notify({
                message: error.message,
                color: "red-7",
              });
            })
            .finally(() => this.$q.loading.hide());
        } else {
          this.isCantHear = false;
          const data = {
            messageType: "AUDIO_OK",
          };
          axios
            .post(url, data, config)
            .then((response) => {
              console.log(response.data);
            })
            .catch((error: { message: any }) => {
              this.$q.notify({
                message: error.message,
                color: "red-7",
              });
            })
            .finally(() => this.$q.loading.hide());
        }
      }, LIVE_FEEDBACK_VOTE_COOLDOWN_MS);
    },
    handleSurveyVote: function (answer: string) {
      this.userVoted = true;
      this.voteAnswer = answer;
      localStorage.setItem(
        "surveyVote",
        JSON.stringify({
          answer: answer,
          expiresAt: Date.now() + LIVE_FEEDBACK_VOTE_COOLDOWN_MS,
        })
      );

      const url = `http://localhost:8080/live/${this.shortCode}`;
      const data = {
        messageType: answer,
      };
      const config = {
        headers: {
          Authorization: `Bearer ${this.store.token}`,
        },
      };
      axios
        .post(url, data, config)
        .catch((error: { message: any }) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => this.$q.loading.hide());

      setTimeout(() => {
        this.userVoted = false;
        localStorage.removeItem("surveyVote");
      }, LIVE_FEEDBACK_VOTE_COOLDOWN_MS);
    },
    checkIfUserVotedSurvey: function () {
      const surveyVote = localStorage.getItem("surveyVote");
      if (!surveyVote) {
        this.userVoted = false;
        return;
      }
      const parsedSurveyVote: { answer: string; expiresAt: number } =
        JSON.parse(surveyVote);
      if (parsedSurveyVote.expiresAt < Date.now()) {
        this.userVoted = false;
        localStorage.removeItem("surveyVote");
        return;
      }
      this.userVoted = true;
      return parsedSurveyVote;
    },
    checkIfUserVotedTooFast: function (): boolean {
      const feedbackVote = localStorage.getItem("feedback-too-fast");
      if (!feedbackVote) return false;
      const parsedFeedbackVote: { answer: string; expiresAt: number } =
        JSON.parse(feedbackVote);
      if (parsedFeedbackVote.expiresAt < Date.now()) {
        localStorage.removeItem("feedback-too-fast");
        return false;
      }
      return true;
    },
    checkIfUserVotedCantHear: function () {
      const feedbackVote = localStorage.getItem("feedback-cant-hear");
      if (!feedbackVote) return false;

      const parsedFeedbackVote: { answer: string; expiresAt: number } =
        JSON.parse(feedbackVote);
      if (parsedFeedbackVote.expiresAt < Date.now()) {
        localStorage.removeItem("feedback-cant-hear");
        return false;
      }
      return true;
    },
  },
};
</script>

<style scoped lang="scss">
.feedback-button {
  border: 1px solid $grey-1;
}
.feedback-icon {
  top: 50%;
  transform: translateY(-50%);
  right: 10px;
  margin-left: 10px;
  border-radius: 50%;
  background-color: #444bf31a;
}
.active-feedback {
  background-color: #eef3ff;
  border: 1px solid $primary;
}
.quiz-button-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 10px;
}

.quiz-button-list button {
  border: 1px solid $grey-1;
}

.active-quiz-button {
  background-color: #eef3ff;
  border: 1px solid $primary !important;
}

.feedback-lecture-text {
  @media (max-width: 370px) {
    max-width: 18ch;
  }
}
</style>
