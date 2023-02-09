<template>
  <q-card class="q-pb-lg full-width q-my-xl">
    <q-card-section class="q-pa-lg">
      <div class="text-subtitle1">
        {{ position }}. {{ $t(question.questionKey) }}
      </div>
    </q-card-section>

    <q-card-section class="q-pt-none q-pb-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md rounded-borders">
        {{ question.answers[0].value }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  name: "FreeTextSingle",
  props: {
    question: {
      type: Object,
      required: true,
    },
    position: {
      type: Number,
      required: true,
    },
  },
  components: {},
  data() {
    return {};
  },
};
</script>

<style lang="scss" scoped></style>
