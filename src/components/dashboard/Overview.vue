<template>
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
import HeaderLayout from "../layout/HeaderLayout.vue";
import LastCourses from "../dashboard/LastCourses.vue";
import Tabs from "../dashboard/Tabs.vue";
import DrawerRight from "../dashboard/DrawerRight.vue";

export default {
  components: { HeaderLayout, DrawerRight, LastCourses, Tabs },
};
</script>
