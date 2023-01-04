<template>
  <Tabs :isLive="true" />
  <router-view />
</template>

<script lang="ts">
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import LastCourses from "../components/dashboard/LastCourses.vue";
import Tabs from "../components/dashboard/Tabs.vue";
import DrawerRight from "../components/dashboard/DrawerRight.vue";

export default {
  components: { HeaderLayout, DrawerRight, LastCourses, Tabs },
};
</script>
