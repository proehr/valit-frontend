<template>
  <HeaderLayout
    class="q-my-xl"
    title="Evaluation kW 45"
    primaryButtonTitle="Edit Evaluation"
    @primaryActionClick="showEvaluationEditModal = true"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-lg">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          <div>10 / 20 participants</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_event" color="grey-5" class="q-mr-sm" />
          07/11/2022
        </div>
      </div>
    </template>
  </HeaderLayout>

  <q-tabs active-color="primary" align="left">
    <q-route-tab
      no-caps
      replace
      :to="`/courses/${$route.params.course_id}/evaluation/${$route.params.evaluation_id}/summary`"
      name="EvaluationSummary"
      label="Summary"
      :ripple="false"
    >
    </q-route-tab>
    <q-route-tab
      no-caps
      replace
      :to="`/courses/${$route.params.course_id}/evaluation/${$route.params.evaluation_id}/participant`"
      name="EvaluationParticipant"
      label="Paticipant"
      :ripple="false"
    >
    </q-route-tab>
    <!-- <q-route-tab
      no-caps
      replace
      :to="`/courses/${$route.params.course_id}/evaluation/${$route.params.evaluation_id}/question`"
      name="EvaluationQuestion"
      label="Question"
      :ripple="false"
    >
    </q-route-tab> -->
  </q-tabs>
  <q-separator class="q-mb-xl" />
  <router-view :key="$route.fullPath" />

  <EvaluationEditModal
    v-model="showEvaluationEditModal"
    :key="evaluationEditModalKey"
    @forceRerender="forceRerenderDialog"
  />
</template>

<script lang="ts">
import EvaluationSummary from "../answersSummary/Freetext.vue";
import HeaderLayout from "../../layout/HeaderLayout.vue";
import EvaluationEditModal from "../../dialogs/EvaluationEditModal.vue";
import { ref } from "vue";

export default {
  name: "EvalutionDetail",
  components: { HeaderLayout, EvaluationSummary, EvaluationEditModal },
  setup() {
    return {
      showEvaluationEditModal: ref(false),
      evaluationEditModalKey: 0,
      evaluationid: "1",
    };
  },
  methods: {
    forceRerenderDialog() {
      this.evaluationEditModalKey += 1;
    },
  },
};
</script>

<style lang="sass" scoped></style>
