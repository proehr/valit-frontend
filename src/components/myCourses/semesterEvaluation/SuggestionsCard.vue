<template>
  <q-card class="flex column">
    <q-card-section>
      <div class="text-subtitle2">Suggestions for improvement</div>
    </q-card-section>
    <q-card-section class="q-pt-none" style="flex-grow: 1">
      <q-carousel
        class="suggestions-carousel full-height"
        v-model="slide"
        ref="carousel"
      >
        <q-carousel-slide class="q-pa-none" :name="1">
          <div>Lorem ipsum dolar</div>
        </q-carousel-slide>
        <q-carousel-slide class="q-pa-none" :name="2">
          <div class="ellipsis-3-lines">
            “Lorem ipsum dolor sit amet, consetetur sadi elitr, sed diam nonumy
            eirmod tempor invidunt ut labore et dolore tempor invidunt ut labore
            et dolore magn tempor invidunt ut labore et dolore magn eirmod
            tempor invidunt ut labore et dolore tempor invidunt ut labore et
            dolore magn tempor invidunt ut labore et dolore magn....”
          </div>
        </q-carousel-slide>
        <q-carousel-slide class="q-pa-none" :name="3">
          <div>Lorem ipsum dolar. Lorem ipsum dolar sit amet.</div>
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
              :color="slide == 1 ? 'grey-3' : 'secondary'"
              :disable="slide == 1"
              @click="($refs['carousel'] as any).previous()"
            />
            <q-btn
              round
              dense
              text-color="white"
              icon="arrow_right"
              :color="slide == 3 ? 'grey-3' : 'secondary'"
              :disable="slide == 3"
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
      slide: ref(1),
    };
  },
};
</script>

<style scoped lang="scss">
.suggestions-carousel {
  min-height: 110px;
}
</style>
