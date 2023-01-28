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
      <q-card v-else-if="evaluation.type === 'thumbs'">
        <Thumbs :evaluation="evaluation" />
      </q-card>
    </div>
  </div>
</template>

<script lang="ts">
import { ref } from "vue";
import RadioButtonsRow from "../../utils/RadioButtonsRow.vue";
import FreetextSingle from "../../utils/FreetextSingle.vue";
import Thumbs from "../../utils/Thumbs.vue";

export default {
  name: "EvalutionParticipant",
  components: { RadioButtonsRow, FreetextSingle, Thumbs },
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
          question: "1. How did you like the course today?",
          labels: ["Very bad", "Bad", "Neutral", "Good", "Very good"],
          answer: 3,
          type: "radio-row",
        },
        {
          question: "2. What did you like or not like?",
          answer:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam, consetetur sadipscing elitr, sed diam nonumy et dolore magna aliquyam erat, sed diam. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam. Lorem ipsum dolor sit amet, sed diam nonumy eirmod tempor invidunt, sed diam. Lorem ipsum dolor sit amet, sed diam nonumy eirmod tempor invidunt, sed diam.",
          type: "freetext",
        },
        {
          question: "3. What did you learn today?",
          answer:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam, consetetur sadipscing elitr, sed diam nonumy et dolore magna aliquyam erat, sed diam. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.",
          type: "freetext",
        },
        {
          question: "4. Do you have any suggestions for improvement?",
          answer:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam, consetetur sadipscing elitr, sed diam nonumy et dolore magna aliquyam erat, sed diam. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.",
          type: "freetext",
        },
        {
          question:
            "5. Are you motivated to spend your free time on todays topic?",
          answer: 1,
          type: "thumbs",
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
