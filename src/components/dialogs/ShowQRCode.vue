<template>
  <q-dialog :value="value" @hide="closeDialog">
    <q-card class="q-py-xl">
      <q-card-section class="q-pb-lg flex flex-center">
        <q-img class="qr-code" :src="url" width="450px" />
      </q-card-section>
      <q-card-section class="q-pt-xl q-pb-lg flex flex-center text-h6">
        {{ shortcode }}
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
export default {
  props: {
    value: {
      type: Boolean,
    },
    url: {
      type: String,
    },
    shortcode: {
      type: String,
    },
  },
  methods: {
    closeDialog() {
      this.$emit("input", false);
      this.$emit("forceRerender");
    },
  },
};
</script>

<style scoped lang="scss">
.q-card {
  min-width: 80%;

  @media (min-width: $breakpoint-xs) {
    min-width: 70%;
  }

  @media (min-width: $breakpoint-sm-max) {
    min-width: 60%;
  }

  @media (min-width: $breakpoint-md) {
    min-width: 46%;
  }

  @media (min-width: $breakpoint-lg) {
    min-width: 40%;
  }
}

.qr-code {
  border: 1px solid $grey-3;
  border-radius: $space-base * 2;
}
</style>
