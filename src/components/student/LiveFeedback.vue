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
          'The lecture is too fast for me',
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
        handleFeedbackVote('I can\'t hear the lecture', 'feedback-cant-hear')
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
      <li v-for="answer in surveyAnswers" :key="answer">
        <!-- :disabled="userHasVoted" -->
        <q-btn
          no-caps
          class="text-h5 text-weight-bolder full-width q-pa-md"
          :label="answer"
          :value="answer"
          :class="{ 'active-quiz-button': userVote && answer == voteAnswer }"
          :disable="userVote"
          :ripple="false"
          @submit.prevent="handleSurveyVote"
          @click="handleSurveyVote(answer)"
        />
      </li>
    </ul>
  </q-card-section>
</template>

<script lang="ts">
import { LIVE_FEEDBACK_VOTE_COOLDOWN_MS } from "../../config";

export default {
  name: "LiveFeedback",
  components: {},
  setup() {},
  data() {
    const surveyAnswers = ["A", "B", "C", "D"];
    const isTooFast = false;
    const isCantHear = false;
    const isLoading = false;
    const userVote = false;
    const voteAnswer = "";
    return {
      surveyAnswers,
      isTooFast,
      isCantHear,
      isLoading,
      userVote,
      voteAnswer,
    };
  },
  methods: {
    handleFeedbackVote: function (answer: string, buttonId: string) {
      console.log("handleFeedbackVote:", answer);
      this.isLoading = true;

      const button = document.getElementById(buttonId);
      if (!button) return;

      button.id === "feedback-too-fast"
        ? (this.isTooFast = true)
        : (this.isCantHear = true);
      // TODO: send feedback to backend via web socket
      this.isLoading = false;
      setTimeout(() => {
        button.id === "feedback-too-fast"
          ? (this.isTooFast = false)
          : (this.isCantHear = false);
      }, LIVE_FEEDBACK_VOTE_COOLDOWN_MS);
    },
    handleSurveyVote: function (answer: string) {
      console.log("handleSurveyVote:", answer);
      this.userVote = true;
      this.voteAnswer = answer;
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
