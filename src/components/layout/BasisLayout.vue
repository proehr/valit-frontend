<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <q-page class="container q-mt-lg">
        <router-view />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import SideNav from "../SideNav.vue";

export default { components: { SideNav } };
</script>

<style scoped lang="scss">
.container {
  padding: 0px $space-base * 2;

  @media (min-width: $breakpoint-md) {
    padding-left: $space-base * 4;
    padding-right: $space-base * 4;
  }
}
</style>
