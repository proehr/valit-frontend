<template>
  <div v-if="!isLoading">
    <HeaderLayout
      :title="evaluation.title"
      primaryButtonTitle="Edit Evaluation"
      @primaryActionClick="showEvaluationEditModal = true"
      :goBack="true"
    >
      <template v-slot:subTitle>
        <div class="row q-gutter-lg">
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_folder" color="grey-5" class="q-mr-sm" />
            <div>{{ evaluation.courseName }}</div>
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
            <div>{{ evaluation.participants }} {{ $t("participant") }}</div>
          </div>
          <div class="text-grey-6 flex items-center">
            <q-icon name="r_event" color="grey-5" class="q-mr-sm" />
            <div>{{ evaluation.date }}</div>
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
    </q-tabs>
    <q-separator class="q-mb-xl" />
    <router-view :key="$route.fullPath" />
  </div>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
  <EvaluationEditModal
    v-model="showEvaluationEditModal"
    :key="evaluationEditModalKey"
    @forceRerender="forceRerenderDialog"
  />
</template>

<script lang="ts">
import axios from "axios";
import HeaderLayout from "../../layout/HeaderLayout.vue";
import EvaluationEditModal from "../../dialogs/EvaluationEditModal.vue";
import { useUserStore } from "src/stores/user";
import { Evaluation } from "../../../models/evaluation";

export default {
  name: "EvalutionDetail",
  components: { HeaderLayout, EvaluationEditModal },
  data() {
    return {
      showEvaluationEditModal: false,
      evaluationEditModalKey: 0,
      evaluation: {} as Evaluation,
      isLoading: true,
    };
  },
  mounted() {
    this.getEvaluationData();
  },
  methods: {
    forceRerenderDialog() {
      this.evaluationEditModalKey += 1;
    },
    getEvaluationData() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get(
          `http://localhost:8080/api/evaluations/${this.$route.params.course_id}/${this.$route.params.evaluation_id}/header`,
          config
        )
        .then((response) => {
          this.evaluation = response.data as Evaluation;
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
  },
};
</script>

<style lang="sass" scoped></style>
