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
      :options="participants"
    />
    <q-pagination
      v-model="currentParticipant"
      :max="5"
      input
    />
  </div>
    <div class="q-pt-xl">
      <RadioButtonsRow />
    </div>
    <div class="q-pt-xl">
      <q-card class="q-pb-lg full-width">
        <q-card-section class="q-pt-lg q-px-lg">
          <div class="text-h6">2. What did you like or not like ?</div>
        </q-card-section>
        <q-card-section class="q-py-sm q-px-lg">
          <div class="bg-grey-1 q-pa-md rounded-borders">{{ text }}</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="q-pt-xl">
      <q-card class="q-pb-lg full-width">
        <q-card-section class="q-pt-lg q-px-lg">
          <div class="text-h6">
            5.Are you Motivated to spend free time on todays topic ?
          </div>
        </q-card-section>
        <q-card-section class="row justify-center q-ml-xl">
          <div class="Yes-icon q-mx-xl flex items-center justify-center col-4">
            <q-icon name="thumb_up" size="lg" color="secondary" />
          </div>
          <div class="flex items-center justify-center secondary">Yes</div>
          <div class="No-icon q-mx-xl flex items-center justify-center col-4">
            <q-icon name="thumb_down" size="lg" />
          </div>
          <div class="flex items-center justify-center">No</div>
        </q-card-section>
      </q-card>
    </div>
  </template>
  
  <script lang="ts">
  import { ref } from "vue";
  import EvaluationBarChart from "./EvaluationBarChart.vue";
  import RadioButtonsRow from "./answersParticipant/RadioButtonsRow.vue";
  
  export default {
    name: "EvalutionParticipant.vue",
    components: { EvaluationBarChart, RadioButtonsRow },
    data() {
      return {
        text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
        dense: ref(false),
        participant:["participant 1"],
        participantSelect: ref(null),
        participants: ["participant 1", "participant2"],
        currentParticipant: ref(3),
      };
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .Yes-icon {
    width: 72px;
    height: 72px;
    background-color: #c4fde1;
    border-radius: 50px;
  }
  .No-icon {
    width: 72px;
    height: 72px;
    background-color: rgb(232, 229, 229);
    border-radius: 50px;
  }
  </style>
  