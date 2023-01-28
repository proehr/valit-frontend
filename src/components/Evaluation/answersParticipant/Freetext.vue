<template>
  <q-card class="q-pb-lg full-width">
    <q-card-section class="q-pt-lg q-px-lg">
      <div class="text-subtitle1">2. What did you like or not like ?</div>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md rounded-borders">{{ text }}</div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "FreetextParticipant",
  data() {
    return {
      text: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.. nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,",
    };
  },
};
</script>

<style lang="scss" scoped></style>
