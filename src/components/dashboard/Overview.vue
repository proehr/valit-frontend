<template>
  <HeaderLayout :title="$t('overviewWelcome')">
    <template v-slot:subTitle>
      <div class="text-body1">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
        eirmod tempor invidunt ut labore et dolor magna aliquyam erat, sed diam
        voluptua
      </div>
    </template>
  </HeaderLayout>
  <div class="row q-gutter-md">
    <GaugeChart class="col-xs-12 col-sm" />
    <LineChart class="col-xs-12 col-sm" />
  </div>

  <DrawerRight />
  <LastCourses />
</template>

<script lang="ts">
import HeaderLayout from "../layout/HeaderLayout.vue";
import LastCourses from "../dashboard/LastCourses.vue";
import DrawerRight from "../dashboard/DrawerRight.vue";
import GaugeChart from "../dashboard/GaugeChart.vue";
import LineChart from "../dashboard/LineChart.vue";
export default {
  components: { HeaderLayout, DrawerRight, LastCourses, GaugeChart, LineChart },
};
</script>
