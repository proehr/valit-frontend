<script lang="ts">
import { ref } from "vue";

export default {
  props: {
    isLive: {
      type: Boolean,
    },
  },
  setup() {
    return {
      tab: ref("overview"),
    };
  },
};
</script>

<template>
  <div>
    <!--narrow-indicator => indikator ist nur so breit wie das Wort overview-->
    <q-tabs
      active-color="primary"
      align="left"
      class="q-mb-xl"
      style="border-bottom: 2px solid #e0e0e0"
      v-model="tab"
    >
      <q-route-tab
        no-caps
        to="/dashboard/overview"
        name="overview"
        label="Overview"
        :ripple="false"
      >
      </q-route-tab>
      <q-route-tab
        no-caps
        to="/dashboard/live-feedback"
        name="liveFeedback"
        label="Live Feedback"
        :ripple="false"
        :disable="!isLive"
      >
        <q-badge v-if="isLive" color="red" floating></q-badge>
      </q-route-tab>
    </q-tabs>
    <!-- <transition name="fade" mode="out-in">
      <router-view :key="$route.fullPath" />
    </transition> -->
  </div>
</template>
