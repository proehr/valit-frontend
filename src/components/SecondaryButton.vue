<template>
  <q-btn
    no-caps
    color="white"
    text-color="grey-9"
    class="secondary-button q-mr-xs"
    :label="label"
  />
</template>

<script lang="ts">
export default {
  props: {
    label: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped lang="scss">
.secondary-button {
  border: solid 1px $grey-2;
}
</style>
