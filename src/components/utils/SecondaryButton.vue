<template>
  <q-btn
    no-caps
    color="white"
    text-color="grey-9"
    class="secondary-button"
    :label="label"
  >
    <q-tooltip v-if="tooltip">{{ tooltip }}</q-tooltip>
  </q-btn>
</template>

<script lang="ts">
export default {
  props: {
    label: {
      type: String,
      required: false,
    },
    tooltip: {
      type: String,
      required: false,
    },
  },
};
</script>

<style scoped lang="scss">
.secondary-button {
  border: solid 1px $grey-2;
}
</style>
