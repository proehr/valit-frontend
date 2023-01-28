<template>
  <div
    class="row q-mb-xl q-col-gutter-lg"
    :class="{ 'flex-center q-mb-lg': $q.screen.lt.sm }"
  >
    <q-select
      outlined
      dense
      bg-color="white"
      class="col-xs-12 col-sm-4 col-md-3"
      option-label="name"
      v-model="participant"
      :label="$t('participantSelect')"
      :options="participants"
    />
    <q-pagination
      v-model="currentParticipant"
      :max="participants.length"
      input
    />
  </div>
  <div class="q-mt-md q-gutter-y-lg">
    <div v-for="evaluation in data">
      <div v-if="evaluation.type === 'freetext'">
        <FreetextSingle :evaluation="evaluation" />
      </div>
      <q-card v-else-if="evaluation.type === 'radio-row'">
        <RadioButtonsRow :evaluation="evaluation" />
      </q-card>
    </div>
  </div>
</template>

<script lang="ts">
import { ref } from "vue";
import RadioButtonsRow from "../../utils/RadioButtonsRow.vue";
import FreetextSingle from "../../utils/FreetextSingle.vue";

export default {
  name: "SemesterEvalutionSummary",
  components: { RadioButtonsRow, FreetextSingle },
  data() {
    return {
      participants: [
        { id: 1, name: "Participant 1" },
        { id: 2, name: "Participant 2" },
        { id: 3, name: "Participant 3" },
        { id: 4, name: "Participant 4" },
      ],
      data: [
        {
          question: "1. How would you rate the course overall?",
          labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
          answer: 1,
          type: "radio-row",
        },
        {
          question: "2. Was the work for this class too easy or too hard?",
          labels: ["Very hard", "Hard", "Neutral", "Easy", "Very easy"],
          answer: 3,
          type: "radio-row",
        },
        {
          question: "3. How do you assess your learning progress?",
          labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
          answer: 2,
          type: "radio-row",
        },
        {
          question: "4. What improvements would you make to this course?",
          answer: "Please improve something",
          type: "freetext",
        },
        {
          question: "5. What did you like about this course?",
          answer: "This course was so good, wow",
          type: "freetext",
        },
        {
          question:
            "6. How useful were the course materials (readings, lectures, assignments)?",
          labels: [
            "Very useless",
            "Useless",
            "Neutral",
            "Useful",
            "Very useful",
          ],
          answer: 2,
          type: "radio-row",
        },
      ],
      currentParticipant: ref(1),
    };
  },
  watch: {
    participant(newParticipant, oldParticipant) {
      if (newParticipant != oldParticipant) {
        this.currentParticipant =
          this.participants.findIndex((x) => x.id === newParticipant.id) + 1;
      }
    },
  },
  computed: {
    participant: {
      get() {
        return this.participants[this.currentParticipant - 1];
      },
      set(newValue: any) {
        if (newValue) {
          this.currentParticipant =
            this.participants.findIndex((x) => x.id === newValue.id) + 1;
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped></style>
