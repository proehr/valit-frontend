<template>
  <q-card class="flex column full-height">
    <q-card-section>
      <div class="text-subtitle2">{{ $t("semesterSuggestions") }}</div>
    </q-card-section>
    <q-card-section class="q-pt-none" style="flex-grow: 1">
      <q-carousel
        class="suggestions-carousel full-height"
        v-model="slide"
        ref="carousel"
      >
        <q-carousel-slide
          v-for="(slide, index) in slides"
          class="q-pa-none"
          :key="index"
          :name="index"
        >
          <div>{{ slide.text }}</div>
        </q-carousel-slide>
        <template v-slot:control>
          <q-carousel-control
            position="bottom-right"
            class="q-gutter-xs"
            style="margin: 0"
          >
            <q-btn
              round
              dense
              text-color="white"
              icon="arrow_left"
              :color="slide == 0 ? 'grey-3' : 'secondary'"
              :disable="slide == 0"
              @click="($refs['carousel'] as any).previous()"
            />
            <q-btn
              round
              dense
              text-color="white"
              icon="arrow_right"
              :color="slide == 2 ? 'grey-3' : 'secondary'"
              :disable="slide == 2"
              @click="($refs['carousel'] as any).next()"
            />
          </q-carousel-control>
        </template>
      </q-carousel>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  setup() {
    return {
      slide: ref(0),
      slides: [
        { text: "Lorem ipsum" },
        { text: "Lorem ipsum dolar" },
        { text: "Lorem ipsum dolar sit amet" },
      ],
    };
  },
};
</script>

<style scoped lang="scss">
.suggestions-carousel {
  min-height: 110px;
}
</style>
