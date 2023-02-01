<template>
  <div
    class="flex justify-between items-start no-wrap q-pt-sm q-mb-xl"
    :class="{ 'q-gutter-x-xl': $q.screen.gt.md }"
  >
    <div :class="{ 'q-mr-xl': secondaryButtonTitle || primaryButtonTitle }">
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
        <h1 class="q-mb-lg">{{ title }}</h1>
      </div>
      <slot name="subTitle"></slot>
    </div>
    <div
      v-if="secondaryButtonTitle || primaryButtonTitle"
      class="flex q-gutter-sm justify-end"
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
h1 {
  line-height: 0;
}
.secondary-button {
  border: solid 1px $grey-2;
}
.go-back-button {
  margin-right: 4px;
  margin-bottom: 4px;
}
</style>
