<template>
  <div>
    <!--narrow-indicator => indikator ist nur so breit wie das Wort overview-->
    <q-tabs active-color="primary" align="left">
      <q-route-tab
        no-caps
        replace
        to="/dashboard/overview"
        name="overview"
        :label="$t('tabsOverview')"
        :ripple="false"
      >
      </q-route-tab>
      <q-route-tab
        no-caps
        replace
        to="/dashboard/live-feedback"
        name="liveFeedback"
        label="Live Feedback"
        :ripple="false"
        :disable="!isLive"
      >
        <q-badge v-if="isLive" color="red" floating />
      </q-route-tab>
    </q-tabs>
    <q-separator class="q-mb-xl" />
  </div>
</template>

<script lang="ts">
export default {
  props: {
    isLive: {
      type: Boolean,
    },
  },
};
</script>
