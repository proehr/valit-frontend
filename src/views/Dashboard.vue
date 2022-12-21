<template>
  <DashboardTabs :isLive="true" />
  <HeaderLayout title="Welcome">
    <template v-slot:subTitle>
      <div class="text-body1">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor invidunt ut labore et dolor magna aliquyam erat, sed diam
        voluptua
      </div>
    </template>
  </HeaderLayout>
  <DrawerRight />
  <LastCourses />
</template>

<script lang="ts">
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import LastCourses from "../components/LastCourses.vue";
import DashboardTabs from "../components/DashboardTabs.vue";
import DrawerRight from "../components/dashboard/DrawerRight.vue";

export default {
  components: { HeaderLayout, DrawerRight, LastCourses, DashboardTabs },
};
</script>
