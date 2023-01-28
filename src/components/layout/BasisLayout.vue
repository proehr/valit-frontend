<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <q-page class="container q-my-xl">
        <router-view />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import SideNav from "./SideNav.vue";

export default { components: { SideNav } };
</script>

<style scoped lang="scss">
.container {
  padding: $space-base * 2 $space-base;

  @media (min-width: $breakpoint-xs) {
    padding-left: $space-base * 2;
    padding-right: $space-base * 2;
  }

  @media (min-width: $breakpoint-sm) {
    padding-top: 0px;
    padding-bottom: 0px;
  }

  @media (min-width: $breakpoint-md) {
    padding-left: $space-base * 3;
    padding-right: $space-base * 3;
  }

  @media (min-width: $breakpoint-lg) {
    padding-left: $space-base * 4;
    padding-right: $space-base * 4;
  }
}
</style>
