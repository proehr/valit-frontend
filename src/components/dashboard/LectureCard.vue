<template>
  <q-card
    clickable
    bordered
    class="q-py-sm q-my-sm"
    :class="{
      'live-card shadow-3 bg-grey-1 cursor-pointer': isLive,
    }"
    @click="toLiveCourse()"
  >
    <q-item class="lecture-card">
      <q-item-section>
        <q-item-label class="text-weight-medium ellipsis">
          {{ course.name }}
        </q-item-label>
        <q-item-label
          class="text-caption flex items-center q-gutter-x-sm q-pt-xs"
        >
          <q-badge v-if="isLive" class="live-icon text-white bg-red-6 q-px-sm">
            <q-icon name="r_fiber_manual_record" size="5px" class="q-mr-xs" />
            LIVE
          </q-badge>
          <span>{{ formatCourseTime(course) }}</span>
        </q-item-label>
      </q-item-section>
    </q-item>
  </q-card>
</template>

<script lang="ts">
import { useUserStore } from "src/stores/user";
import {
  type Course,
  formatCourseTime,
  formatWeekday,
  Weekday,
} from "../../models/course";

export default {
  name: "lectureCard",
  props: {
    course: {
      type: Object as () => Course,
      required: true,
    },
    isLive: {
      type: Boolean,
      required: false,
    },
  },
  setup() {
    const store = useUserStore();
    return {
      store,
    };
  },
  methods: {
    formatWeekday(weekday: string) {
      return formatWeekday(weekday as Weekday);
    },
    formatCourseTime(course: Course) {
      return formatCourseTime(course, true);
    },
    toLiveCourse() {
      this.$router.push(
        this.isLive ? `/dashboard/live-feedback/${this.course.id}` : ""
      );
    },
  },
};
</script>

<style scoped lang="scss">
.q-card {
  max-width: 270px;
}

.lecture-card .q-focus-helper {
  display: none;
}

.live-card {
  border: solid 1px $grey-2 !important;
  .live-icon {
    border-radius: 4px;
    padding-top: 3px;
    padding-bottom: 3px;
  }
}
</style>
