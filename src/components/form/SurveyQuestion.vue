<template>
  <div class="text-weight-bold text-caption text-grey-4" v-if="questionAmount">
    Question {{ question.index }} of {{ questionAmount }}
  </div>
  <div
    class="text-weight-medium q-mb-md"
    :class="{ 'text-red-8': question.isError }"
  >
    {{ question.question }}
  </div>
  <div class="column q-gutter-md q-mb-lg" v-if="question.type === 'radio'">
    <q-radio
      v-for="(option, index) in question.options"
      dense
      :key="index"
      :val="option"
      :label="option"
      v-model="question.answer"
    />
  </div>
  <div v-else>
    <q-input
      v-model="question.answer"
      outlined
      type="textarea"
      :rules="textareaRules"
    />
  </div>
</template>

<script lang="ts">
import type { SurveyQuestion } from "../../models/surveyQuestion";
export default {
  props: {
    question: {
      type: Object as () => SurveyQuestion,
      required: true,
    },
    questionAmount: {
      type: Number,
      required: false,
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
    return { textareaRules };
  },
};
</script>
