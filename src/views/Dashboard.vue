<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <LastCourses />
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import SideNav from "../components/SideNav.vue";
import LastCourses from "../components/LastCourses.vue";

export default { components: { SideNav, LastCourses } };
</script>
