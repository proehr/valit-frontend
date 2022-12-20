<template>
  <DashboardTabs :isLive="true" />
  <HeaderLayout
    class="q-my-xl"
    title="Media Programming"
    primaryButtonTitle="Show QR Code"
  >
    <template v-slot:subTitle>
      <div class="row q-gutter-md">
        <div class="text-body1">
          <q-icon name="r_schedule" />
          Mo, 14:00-15:30 | weekly
        </div>
        <div class="text-body1">
          <q-icon name="r_groups" />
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
