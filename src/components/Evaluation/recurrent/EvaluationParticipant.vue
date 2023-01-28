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
    <RadioButtonsRow />
    <FreeText />
    <Thumbs />
  </div>
</template>

<script lang="ts">
import { ref } from "vue";
import RadioButtonsRow from "../answersParticipant/RadioButtonsRow.vue";
import FreeText from "../answersParticipant/FreeText.vue";
import Thumbs from "../answersParticipant/Thumbs.vue";

export default {
  name: "EvalutionParticipant",
  components: { RadioButtonsRow, FreeText, Thumbs },
  data() {
    return {
      participants: [
        { id: 1, name: "Participant 1" },
        { id: 2, name: "Participant 2" },
        { id: 3, name: "Participant 3" },
        { id: 4, name: "Participant 4" },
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
