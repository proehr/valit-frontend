<template>
  <HeaderLayout title="Semesterevaluation" :goBack="true">
    <template v-slot:subTitle>
      <div class="row q-gutter-lg">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          <div>19 / 20 participants</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_event" color="grey-5" class="q-mr-sm" />
          17/01/2023
        </div>
      </div>
    </template>
  </HeaderLayout>

  <q-tabs active-color="primary" align="left">
    <q-route-tab
      no-caps
      replace
      :to="`/courses/${$route.params.course_id}/semesterevaluation/summary`"
      name="SemesterEvaluationSummary"
      label="Summary"
      :ripple="false"
    />
    <q-route-tab
      no-caps
      replace
      :to="`/courses/${$route.params.course_id}/semesterevaluation/participant`"
      name="SemesterEvaluationParticipant"
      label="Paticipant"
      :ripple="false"
    />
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
import HeaderLayout from "../../layout/HeaderLayout.vue";
import EvaluationEditModal from "../../dialogs/EvaluationEditModal.vue";
import { ref } from "vue";

export default {
  name: "SemesterEvalutionDetail",
  components: { HeaderLayout, EvaluationEditModal },
  setup() {
    return {
      showEvaluationEditModal: ref(false),
      evaluationEditModalKey: 0,
      evaluationid: "1",
    };
  },
  mounted() {
    // TODO:
    console.log("mounted");
  },
  methods: {
    forceRerenderDialog() {
      this.evaluationEditModalKey += 1;
    },
  },
};
</script>

<style lang="sass" scoped></style>
