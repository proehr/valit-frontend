<template>
  <Tabs :isLive="true" />
  <router-view :key="$route.fullPath" />
</template>

<script lang="ts">
import Tabs from "../components/dashboard/Tabs.vue";

export default {
  components: { Tabs },
};
</script>
