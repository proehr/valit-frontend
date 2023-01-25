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
  <RadioButtonsRow />
</template>

<script lang="ts">
import SecondaryButton from "../../utils/SecondaryButton.vue";
import ShowAllAnswerModal from "../../dialogs/ShowAllAnswerModal.vue";
import { ref } from "vue";
import RadioButtonsRow from "../answersParticipant/RadioButtonsRow.vue";

export default {
  name: "SemesterEvalutionSummary",
  components: { SecondaryButton, ShowAllAnswerModal, RadioButtonsRow },
  data() {
    return {
      participants: [
        { id: 1, name: "Participant 1" },
        { id: 2, name: "Participant 2" },
        { id: 3, name: "Participant 3" },
        { id: 4, name: "Participant 4" },
      ],
      currentParticipant: ref(1),
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
      dense: ref(false),
      showAllEvaluationModal: ref(false),
      evaluationAllAnswerModalKey: 0,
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
