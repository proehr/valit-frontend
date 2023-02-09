<template>
  <q-drawer
    show-if-above
    side="right"
    class="shadow-3"
    :width="340"
    v-model="drawerRight"
  >
    <q-scroll-area class="fit">
      <!-- calendar -->
      <div class="flex justify-center">
        <q-date
          flat
          text-color="grey-9"
          class="q-mt-lg"
          today-btn
          first-day-of-week="1"
          v-model="date"
          :events="events"
        />
      </div>

      <!-- courses Info -->
      <div class="lecture-info q-mt-lg">
        <div class="text-subtitle1 q-mb-lg">
          {{ $t("drawerrightUpcoming") }}
        </div>
        <div v-if="coursesToday.length == 0 && coursesUpcoming.length == 0">
          {{ $t("drawerrightNoCourses") }}
        </div>
        <div v-else>
          <div v-if="coursesToday.length > 0" class="q-mb-xl">
            <div class="text-caption text-grey-4 q-mb-md">
              {{ $t("drawerrightToday") }}
            </div>
            <!-- map courses today -->
            <div v-for="(course, index) in coursesToday">
              <LectureCard
                :course="course"
                :isLive="index === 0 && isLive"
                :key="course.id"
              >
              </LectureCard>
            </div>
          </div>
          <!-- map courses upcoming -->
          <div v-if="coursesUpcoming.length > 0">
            <div class="text-caption text-grey-4 q-mb-md">
              {{ $t("drawerrightNextdays") }}
            </div>
            <div v-for="course in coursesUpcoming">
              <LectureCard :course="course" :key="course.id"> </LectureCard>
            </div>
          </div>
        </div>
      </div>
    </q-scroll-area>
  </q-drawer>
</template>

<script lang="ts">
import axios from "axios";
import moment from "moment";
import { calculateIsLive, Course } from "src/models/course";
import { useUserStore } from "src/stores/user";
import LectureCard from "./LectureCard.vue";

export default {
  name: "RightDrawer",
  components: { LectureCard },
  setup() {
    const store = useUserStore();
    return { store };
  },
  data() {
    return {
      date: new Date().toJSON().slice(0, 10).replace(/-/g, "/"),
      drawerRight: false,
      events: [] as string[],
      lecture: {
        title: "Lectrue Title with long title to test the title",
        date: "Mo 12:45-14:30",
      },
      isLive: false,
      coursesToday: [] as Course[],
      coursesUpcoming: [] as Course[],
    };
  },
  mounted() {
    if (!this.store.user) return;

    const config = {
      headers: {
        Authorization: `Bearer ${this.store.user.token}`,
      },
    };

    // fetch calendar-events
    axios
      .get("http://localhost:8080/api/courses/dates", config)
      .then((res) => {
        this.events = res.data as string[];
      })
      .catch((err) => {
        console.log(err);
      });

    // fetch upcoming-courses
    axios
      .get("http://localhost:8080/api/courses/next-three", config)
      .then((res) => {
        const courses = res.data as Course[];

        this.coursesToday = courses.filter((course) => {
          return course.dates.includes(moment().format("YYYY-MM-DD"))
            ? true
            : false;
        });

        this.coursesUpcoming = courses.filter((course) => {
          return course.dates.includes(moment().format("YYYY-MM-DD"))
            ? false
            : true;
        });

        console.log("coursesToday", this.coursesToday);

        const nextCourse = courses[0];
        if (nextCourse) {
          const dateNow = moment().format("YYYY-MM-DD");
          if (nextCourse.dates.includes(dateNow)) {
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

<style scoped lang="scss">
:deep(.q-date__header) {
  background-color: $white;
  padding-left: $space-base / 2;
  padding-right: 0;

  .q-date__header-title-label {
    font-size: 1.4rem;
    font-family: Rubik;
  }
}

// make calendar not clickable
:deep(.q-date__calendar-days-container) {
  pointer-events: none;
}

:deep(.q-date__today) {
  color: $white !important;
}

.lecture-info {
  padding: 0px $space-base * 2.2;
}
</style>
