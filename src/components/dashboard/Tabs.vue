<template>
  <div>
    <q-tabs active-color="primary" align="left">
      <q-route-tab
        no-caps
        replace
        to="/dashboard/overview"
        name="overview"
        :label="$t('tabsOverview')"
        :ripple="false"
      >
      </q-route-tab>
      <q-route-tab
        no-caps
        replace
        to="/dashboard/live-feedback"
        name="liveFeedback"
        label="Live Feedback"
        :ripple="false"
        :disable="!isLive"
      >
        <q-badge v-if="isLive" color="red" floating />
      </q-route-tab>
    </q-tabs>
    <q-separator class="q-mb-xl" />
  </div>
  <router-view :course="nextCourse" :key="$route.fullPath"></router-view>
</template>

<script lang="ts">
import axios from "axios";
import moment from "moment";
import { calculateIsLive, Course } from "src/models/course";
import { useUserStore } from "src/stores/user";

export default {
  setup() {
    const store = useUserStore();
    return {
      store,
    };
  },
  data() {
    return {
      isLive: false,
      nextCourse: {} as Course,
    };
  },
  mounted() {
    if (!this.store.user) return;

    const config = {
      headers: {
        Authorization: `Bearer ${this.store.user.token}`,
      },
    };
    axios
      .get("http://localhost:8080/api/courses/next-three", config)
      .then((res) => {
        const courses = res.data as Course[];
        const nextCourse = courses[0];
        if (nextCourse) {
          const dateNow = moment().format("YYYY-MM-DD");
          if (nextCourse.dates.includes(dateNow)) {
            this.nextCourse = nextCourse;
            this.calculateIsLive(nextCourse.timeStart, nextCourse.timeEnd)
              ? (this.isLive = true)
              : (this.isLive = false);
            // check if course is live every 10 seconds
            window.setInterval(() => {
              this.calculateIsLive(courses[0].timeStart, courses[0].timeEnd)
                ? (this.isLive = true)
                : (this.isLive = false);
            }, 1000 * 10); // 10 seconds
          }
        }
      })
      .catch((err) => {
        console.log(err);
      });
  },
  methods: {
    calculateIsLive(timeStart: string, timeEnd: string) {
      return calculateIsLive(timeStart, timeEnd);
    },
  },
};
</script>
