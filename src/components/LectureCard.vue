<template>
  <q-card
    clickable
    bordered
    class="q-py-sm"
    :class="{ 'live-card shadow-3 bg-grey-1': isLive }"
  >
    <q-item>
      <q-item-section>
        <q-item-label class="text-weight-medium ellipsis">
          {{ lecture.title }}
        </q-item-label>
        <q-item-label
          class="text-caption flex items-center q-gutter-x-sm q-pt-xs"
        >
          <q-badge v-if="isLive" class="live-icon text-white bg-red-5 q-px-sm">
            <q-icon name="r_fiber_manual_record" size="5px" class="q-mr-xs" />
            LIVE
          </q-badge>
          <span>{{ lecture.date }}</span>
        </q-item-label>
      </q-item-section>
    </q-item>
  </q-card>
</template>

<script lang="ts">
export default {
  name: "lectureCard",
  data() {
    return {
      isLive: true,
    };
  },
  props: {
    lecture: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped lang="scss">
.q-card {
  max-width: 270px;
}

.live-card {
  border: solid 1px $grey-2 !important;
  .live-icon {
    border-radius: 4px;
    padding-top: 3px;
    padding-bottom: 3px;
  }
}
</style>
