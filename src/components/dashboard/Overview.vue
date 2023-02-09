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
  <template v-if="!isLoading">
    <div class="row q-col-gutter-md q-mb-xl">
      <div class="col-xs-12 col-sm-5 col-xl-4">
        <GaugeChart :overAllRating="overallRating" />
      </div>
      <div class="col-xs">
        <LineChart :courses="courses" />
      </div>
    </div>
    <LastCourses :courses="lastCourses" />
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
  <DrawerRight />
</template>

<script lang="ts">
import axios from "axios";
import { useUserStore } from "src/stores/user";
import HeaderLayout from "../layout/HeaderLayout.vue";
import LastCourses from "../dashboard/LastCourses.vue";
import DrawerRight from "../dashboard/DrawerRight.vue";
import GaugeChart from "../dashboard/GaugeChart.vue";
import LineChart from "../dashboard/LineChart.vue";

export default {
  components: { HeaderLayout, DrawerRight, LastCourses, GaugeChart, LineChart },
  data() {
    return {
      isLoading: true,
      overallRating: "",
      courses: [],
      lastCourses: [],
    };
  },
  methods: {
    getGaugeChartData() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get("http://localhost:8080/api/data/rating", config)
        .then((response) => {
          this.overallRating = response.data;
          console.log(this.overallRating);
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    getLastCourses() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get("http://localhost:8080/api/courses/prev-courses", config)
        .then((response) => {
          this.lastCourses = response.data;
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
  },
  mounted() {
    this.getGaugeChartData();
    this.getLastCourses();
  },
};
</script>
