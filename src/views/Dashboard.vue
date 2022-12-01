<script setup lang="ts">
import SideNav from "../components/SideNav.vue";
</script>

<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
