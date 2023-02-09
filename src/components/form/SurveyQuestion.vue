<template>
  <div class="text-weight-bold text-caption text-grey-4" v-if="questionAmount">
    Question {{ questionIndex }} of {{ questionAmount }}
  </div>
  <div
    class="text-weight-medium q-mb-md"
    :class="{ 'text-red-8': question.isError }"
  >
    {{ $t(`${question.questionKey}`) }}
  </div>
  <div
    class="column q-gutter-md q-mb-lg"
    v-if="question.questionType === QUESTION_TYPE.CHOICE"
  >
    <q-radio
      v-for="(choice, index) in question.choices"
      dense
      :key="choice.choiceKey"
      :val="choice.choiceValue"
      :label="$t(`${choice.choiceKey}`)"
      v-model="studentAnswer.answer.value"
    />
  </div>
  <div v-else>
    <q-input
      v-model="studentAnswer.answer.value"
      outlined
      type="textarea"
      :rules="textareaRules"
    />
  </div>
</template>

<script lang="ts">
import {
  Choice,
  Question,
  QUESTION_TYPE,
  StudentAnswers,
} from "src/models/question";
export default {
  props: {
    question: {
      type: Object as () => Question,
      required: true,
    },
    questionIndex: {
      type: Number,
      required: true,
    },
    questionAmount: {
      type: Number,
      required: true,
    },
    studentAnswer: {
      type: Object as () => StudentAnswers,
      required: true,
    },
  },
  name: "SurveyQuestion",
  components: {},
  setup() {},
  data() {
    const textareaRules = [
      (val: string) => (val && val.length > 0) || "Please type something",
      (val: string) => val.length <= 400 || "Max 400 characters",
    ];
    return {
      textareaRules,
      QUESTION_TYPE: QUESTION_TYPE,
    };
  },
  mounted() {
    if (!this.question.choices) return;
    this.question.choices = this.question.choices.sort(
      (a: Choice, b: Choice) => b.choiceValue - a.choiceValue
    );
  },
};
</script>
