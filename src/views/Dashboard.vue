<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import SideNav from "../components/SideNav.vue";

export default { components: { SideNav } };
</script>
