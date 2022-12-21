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
</template>

<script lang="ts">
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import DrawerRight from "../components/dashboard/DrawerRight.vue";

export default { components: { HeaderLayout, DrawerRight } };
</script>
