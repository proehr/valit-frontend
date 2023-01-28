<template>
  <q-card class="q-pb-lg full-width q-my-xl">
    <q-card-section class="q-py-lg q-px-lg">
      <div class="text-subtitle1">
        {{ evaluation.question }}
      </div>
    </q-card-section>

    <q-card-section class="q-py-sm q-px-lg">
      <div class="bg-grey-1 q-pa-md ellipsis rounded-borders">
        {{ evaluation.answer }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  name: "FreeTextSingle",
  props: {
    evaluation: {
      type: Object,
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
