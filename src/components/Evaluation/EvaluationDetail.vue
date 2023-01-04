<template>
  <HeaderLayout
    class="q-my-xl"
    title="Evaluation kW 45"
    primaryButtonTitle="Edit Evaluation"
    @primaryActionClick="showEvaluationEditModal = true"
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
    <q-tabs active-color="primary" align="left">
      <q-separator style="border-bottom: 2px solid #e0e0e0" />
      <router-view :key="$route.fullPath" />
      <q-route-tab
        no-caps
        replace
        :to="`/evaluation/${evaluationid}/summary`"
        name="EvaluationSummary"
        label="Summary"
        :ripple="false"
      >
      </q-route-tab>
      <q-route-tab
        no-caps
        replace
        :to="`/evaluation/${evaluationid}/participant`"
        name="EvaluationParticipant"
        label="Paticipant"
        :ripple="false"
      >
      </q-route-tab>
    </q-tabs>
  </div>
  <EvaluationEditModal
    v-model="showEvaluationEditModal"
    :key="evaluationEditModalKey"
    @forceRerender="forceRerenderDialog"
  />
</template>

<script lang="ts">
import EvaluationSummary from "./EvaluationSummary.vue";
import HeaderLayout from "../layout/HeaderLayout.vue";
import EvaluationEditModal from "../dialogs/EvaluationEditModal.vue";

import { ref } from "vue";

export default {
  components: { HeaderLayout, EvaluationSummary, EvaluationEditModal },
  setup() {
    return {
      tab: ref("EvaluationSummary"),
      showEvaluationEditModal: false,
      evaluationEditModalKey: 0,
      evaluationid: 1,
    };
  },
  props: {
    evaluationid: {
      type: String,
      default: 1,
    },
  },
  methods: {
    forceRerenderDialog() {
      this.evaluationEditModalKey += 1;
    },
  },
};
</script>
<style lang="sass" scoped></style>
