<template>
  <HeaderLayout
    class="q-my-xl"
    title="Media Programming"
    primaryButtonTitle="Show QR Code"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-x-lg q-gutter-y-sm">
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
          <div>Mo, 14:00-15:30 | weekly</div>
        </div>
        <div class="text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          10/20 participants
        </div>
      </div>
    </template>
  </HeaderLayout>
  <DrawerRight />
  <div class="row q-gutter-md">
    <DashboardStudentFeedback class="col-xs-12 col-sm-5" />
    <SurveyLive class="col-xs-12 col-sm" />
    <video id="pip-target" autoplay style="display: none"></video>
  </div>
</template>

<script lang="ts">
import HeaderLayout from "../layout/HeaderLayout.vue";
import DrawerRight from "./DrawerRight.vue";
import DashboardStudentFeedback from "./StudentFeedback.vue";
import SurveyLive from "./SurveyLive.vue";

export default {
  components: {
    HeaderLayout,
    DrawerRight,
    DashboardStudentFeedback,
    SurveyLive,
  },
};
</script>
