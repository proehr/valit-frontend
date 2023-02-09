<template>
  <q-card class="q-pb-lg full-width">
    <q-card-section class="q-pt-lg q-px-lg">
      <div class="text-subtitle1">
        {{ position }}. {{ $t(question.questionKey) }}
      </div>
    </q-card-section>
    <div
      class="row flex-center"
      :class="{ 'q-pt-sm q-pb-xl': $q.screen.gt.xs }"
    >
      <q-card-section
        class="flex-center q-px-sm col-12 col-sm-11 col-lg-10 col-xl-9"
        :class="{ 'q-px-xl': $q.screen.gt.xs }"
      >
        <div
          class="flex justify-between full-width relative-position"
          :class="{
            'vertical-buttons-container content-between': $q.screen.lt.sm,
          }"
        >
          <div
            v-for="(label, index) in choicesLabels(question.choices ?? {} as Choice[])"
            class="relative-position"
            :class="{ 'row q-gutter-x-md full-width': $q.screen.lt.sm }"
          >
            <q-radio
              dense
              class="cursor-inherit radio-button"
              v-model="question.answers[0].value"
              :val="index"
              :color="radioColor(index)"
            />
            <div :class="{ 'label absolute q-mt-sm': $q.screen.gt.xs }">
              {{ $t(label) }}
            </div>
          </div>
          <q-separator
            v-if="$q.screen.gt.xs"
            class="separator absolute full-width"
          />
          <q-separator
            v-if="$q.screen.lt.sm"
            class="vertical-separator full-height absolute"
            vertical
          />
        </div>
      </q-card-section>
    </div>
  </q-card>
</template>

<script lang="ts">
import { Choice } from "src/models/question";

export default {
  name: "RadioButtonsRow",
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
  methods: {
    choicesLabels(choices: Choice[]): string[] {
      return choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => a.choiceKey);
    },
    radioColor(index: number) {
      switch (index) {
        case 0:
          return "red-7";
        case 1:
          return "red-5";
        case 2:
          return "primary";
        case 3:
          return "secondary";
        case 4:
          return "accent";
        default:
          return "primary";
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.separator {
  top: 50%;
}

.vertical-buttons-container {
  height: 200px;
}

.vertical-separator {
  bottom: 0;
  left: 25px;
}

.label {
  left: 50%;
  width: 150px;
  text-align: center;
  transform: translate(-50%, 0);
}

:deep(.q-radio__bg) {
  z-index: 100;
  background: white;
}

:deep(.q-radio__inner:before) {
  display: none;
}

.radio-button {
  pointer-events: none;
}
</style>
