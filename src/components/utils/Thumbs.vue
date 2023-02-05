<template>
  <q-card class="q-pb-lg full-width">
    <q-card-section class="q-pt-lg q-px-lg">
      <div class="text-subtitle1">{{ evaluation.question }}</div>
    </q-card-section>
    <q-card-section class="row justify-center q-gutter-x-xl">
      <div class="flex-center flex">
        <div
          class="thumb-icon q-mr-md flex items-center justify-center bg-grey-1 row"
          :class="{ 'yes-icon': evaluation.answer == 1 }"
        >
          <q-icon
            v-if="evaluation.answer == 1"
            name="thumb_up"
            size="md"
            color="secondary"
          />
          <q-icon v-else name="thumb_up" size="md" color="grey-4" />
        </div>
        <div
          class="flex items-center text-weight-medium"
          :class="{ 'text-weight-bold text-secondary': evaluation.answer == 1 }"
        >
          Yes
        </div>
      </div>
      <div class="flex flex-center">
        <div
          class="thumb-icon q-mr-md flex items-center justify-center bg-grey-1"
          :class="{ 'no-icon': evaluation.answer == 0 }"
        >
          <q-icon
            v-if="evaluation.answer == 0"
            name="thumb_down"
            size="md"
            color="red-7"
          />
          <q-icon v-else name="thumb_down" size="md" color="grey-4" />
        </div>
        <div
          class="flex items-center text-weight-medium"
          :class="{ 'text-weight-bold text-red-7': evaluation.answer == 0 }"
        >
          No
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  name: "Thumbs",
  props: {
    evaluation: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {};
  },
};
</script>
<style lang="scss" scoped>
.thumb-icon {
  width: 64px;
  height: 64px;
  border-radius: 50px;
}

.yes-icon {
  background-color: rgba(13, 193, 139, 0.08) !important;
  border: 1px solid $accent;
}

.no-icon {
  background-color: rgba(239, 70, 70, 0.1) !important;
  border: 1px solid $red-5;
}
</style>
