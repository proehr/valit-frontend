<template>
  <div
    class="flex justify-between items-start no-wrap q-pt-sm q-mb-xl"
    :class="{ 'q-gutter-x-xl': $q.screen.gt.md }"
  >
    <div :class="{ 'q-mr-lg': secondaryButtonTitle || primaryButtonTitle }">
      <div class="row items-center">
        <q-btn
          v-if="goBack"
          flat
          dense
          size="lg"
          icon="r_chevron_left"
          padding="none"
          class="go-back-button"
          @click="$router.go(-1)"
        />
        <div class="text-h1 q-mb-sm">{{ title }}</div>
      </div>
      <slot name="subTitle"></slot>
    </div>
    <div
      v-if="secondaryButtonTitle || primaryButtonTitle"
      class="flex q-gutter-sm justify-end q-pt-xs"
    >
      <SecondaryButton
        v-if="secondaryButtonTitle || secondaryButtonIcon"
        :label="secondaryButtonTitle"
        :icon="secondaryButtonIcon"
        :tooltip="secondaryButtonTooltip"
        @click="$emit('secondaryActionClick')"
      />
      <q-btn
        v-if="primaryButtonTitle"
        no-caps
        color="primary"
        :label="primaryButtonTitle"
        @click="$emit('primaryActionClick')"
      />
    </div>
  </div>
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";
export default {
  components: { SecondaryButton },
  props: {
    title: {
      type: String,
      required: true,
    },
    subTitle: {
      type: String,
    },
    primaryButtonTitle: {
      type: String,
    },
    secondaryButtonTitle: {
      type: String,
    },
    secondaryButtonIcon: {
      type: String,
    },
    secondaryButtonTooltip: {
      type: String,
    },
    goBack: {
      type: Boolean,
    },
  },
};
</script>

<style scoped lang="scss">
.secondary-button {
  border: solid 1px $grey-2;
}
.go-back-button {
  margin-right: 4px;
  margin-bottom: 7px;
  margin-left: -10px;
}
</style>
