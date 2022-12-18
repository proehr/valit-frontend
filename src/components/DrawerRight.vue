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
      <div class="lecture-info">
        <q-field borderless>
          <template v-slot:control>
            <div class="text-subtitle1">Upcoming courses</div>
          </template>
        </q-field>
        <div class="text-caption text-grey-4 q-mt-sm q-mb-md">Today</div>
        <LectureCard :lecture="lecture"> </LectureCard>

        <div class="text-caption text-grey-4 q-mt-xl q-mb-md">Next days</div>
      </div>
    </q-scroll-area>
  </q-drawer>
</template>

<script lang="ts">
import LectureCard from "./LectureCard.vue";

export default {
  name: "RightDrawer",
  components: { LectureCard },
  data() {
    return {
      date: new Date().toJSON().slice(0, 10).replace(/-/g, "/"),
      drawerRight: false,
      events: [
        "2022/12/10",
        "2022/12/10",
        "2022/12/5",
        "2022/12/30",
        "2022/12/13",
      ],
      lecture: {
        title: "Lectrue Title with long title to test the title",
        date: "Mo 12:45-14:30",
      },
    };
  },
};
</script>

<style scoped lang="scss">
:deep .q-date__header {
  background-color: $white;
  padding-left: $space-base / 2;
  padding-right: 0;

  .q-date__header-title-label {
    font-size: 1.4rem;
    font-family: Rubik;
  }
}

// make calendar not clickable
:deep .q-date__calendar-days-container {
  pointer-events: none;
}

:deep .q-date__today {
  color: $white !important;
}

.lecture-info {
  padding: 0px $space-base * 2.2;
}
</style>
