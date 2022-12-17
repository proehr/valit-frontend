<template>
  <OverviewLayout title="Welcome">
    <template v-slot:subTitle>
      <div class="text-body1">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor invidunt ut labore et dolor magna aliquyam erat, sed diam
        voluptua
      </div>
    </template>
  </OverviewLayout>
</template>

<script lang="ts">
import OverviewLayout from "../components/layout/OverviewLayout.vue";

export default { components: { OverviewLayout } };
</script>
