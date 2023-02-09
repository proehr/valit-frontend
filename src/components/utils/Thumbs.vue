<template>
  <q-card class="q-pb-lg full-width">
    <q-card-section class="q-pt-lg q-px-lg">
      <div class="text-subtitle1">
        {{ question.questionPosition + 1 }}. {{ $t(question.questionKey) }}
      </div>
    </q-card-section>
    <q-card-section
      class="thumb-container row justify-start q-col-gutter-x-xl q-gutter-y-md"
    >
      <div class="flex-center flex q-mr-xl">
        <div
          class="thumb-icon q-mr-md flex items-center justify-center bg-grey-1 row"
          :class="{ 'yes-icon': question.answers[0].value == 0 }"
        >
          <q-icon
            v-if="question.answers[0].value == 0"
            name="thumb_up"
            size="md"
            color="secondary"
          />
          <q-icon v-else name="thumb_up" size="md" color="grey-4" />
        </div>
        <div
          class="flex items-center text-weight-medium"
          :class="{
            'text-weight-bold text-secondary': question.answers[0].value == 0,
          }"
        >
          {{ $t("choice.yes") }}
        </div>
      </div>
      <div class="flex flex-center">
        <div
          class="thumb-icon q-mr-md flex items-center justify-center bg-grey-1"
          :class="{ 'no-icon': question.answers[0].value == 1 }"
        >
          <q-icon
            v-if="question.answers[0].value == 1"
            name="thumb_down"
            size="md"
            color="red-7"
          />
          <q-icon v-else name="thumb_down" size="md" color="grey-4" />
        </div>
        <div
          class="flex items-center text-weight-medium"
          :class="{
            'text-weight-bold text-red-7': question.answers[0].value == 1,
          }"
        >
          {{ $t("choice.no") }}
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  name: "Thumbs",
  props: {
    question: {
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
@media (min-width: 384px) {
  .thumb-container {
    justify-content: center;
  }
}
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
