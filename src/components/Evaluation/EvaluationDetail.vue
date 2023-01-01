<template>
  <HeaderLayout
    class="q-my-xl"
    title="Evaluation kW 45"
    primaryButtonTitle="Edit Evaluation"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-lg">
        <div class="text-body1 text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          <div>10 / 20 participants</div>
        </div>
        <div class="text-body1 text-grey-6 flex items-center">
          <q-icon name="r_event" color="grey-5" class="q-mr-sm" />
          07/11/2022
        </div>
      </div>
    </template>
  </HeaderLayout>
  <div>
    <q-tabs
      active-color="primary"
      align="left"
      class="q-mb-xl"
      style="border-bottom: 2px solid #e0e0e0"
      v-model="tab"
    >
      <q-route-tab
        no-caps
        replace
        to="/Eva/summary"
        name="EvaluationSummary"
        label="Summary"
        :ripple="true"
      >
      </q-route-tab>

      <q-route-tab
        no-caps
        replace
        to="/Eva"
        name=""
        label="Participant"
        :ripple="false"
      >
      </q-route-tab>
    </q-tabs>
  </div>
</template>
<style lang="sass" scoped></style>
<script lang="ts">
import EvaluationSummary from "./EvaluationSummary.vue";
import HeaderLayout from "../layout/HeaderLayout.vue";

import { ref } from "vue";

export default {
  components: { HeaderLayout, EvaluationSummary },
  setup() {
    return {
      tab: ref("EvaluationSummary"),
    };
  },
};
</script>
