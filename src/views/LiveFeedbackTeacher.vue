<template>
  <DashboardTabs :isLive="true" />
  <HeaderLayout
    class="q-my-xl"
    title="Media Programming"
    primaryButtonTitle="Show QR Code"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-lg">
        <div class="text-body1 text-grey-6 flex items-center">
          <q-icon name="r_schedule" color="grey-5" class="q-mr-sm" />
          <div>Mo, 14:00-15:30 | weekly</div>
        </div>
        <div class="text-body1 text-grey-6 flex items-center">
          <q-icon name="r_groups" color="grey-5" class="q-mr-sm" />
          10/20 participants
        </div>
      </div>
    </template>
  </HeaderLayout>
  <DrawerRight />
  <DashboardStudentFeedback />
</template>

<script lang="ts">
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import DashboardTabs from "../components/DashboardTabs.vue";
import DrawerRight from "../components/DrawerRight.vue";
import DashboardStudentFeedback from "@/components/DashboardStudentFeedback.vue";

export default {
  components: {
    HeaderLayout,
    DashboardTabs,
    DrawerRight,
    DashboardStudentFeedback,
  },
};
</script>
