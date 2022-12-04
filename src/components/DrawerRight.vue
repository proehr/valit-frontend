<template>
  <q-drawer
    side="right"
    v-model="drawerRight"
    show-if-above
    bordered
    :width="320"
    class="shadow-3"
  >
    <q-scroll-area class="fit">
      <!-- calendar -->
      <div class="q-pa-md">
        <q-date v-model="date" minimal :events="events" />
      </div>

      <!-- courses Info -->
      <div class="second-part">
        <q-field borderless class="text-dark">
          <template v-slot:control>
            <div class="text-weight-bold text-subtitle1 text-dark">
              Upcoming courses
            </div>
          </template>
        </q-field>
        <div class="today-title">Today</div>
        <!-- bind class with live status -->
        <div class="desc-courses" v-bind:class="{ 'live-course': live }">
          <div class="text-weight-bold text-subtitle2 text-dark">
            {{ fieldTodayLabelCourse }}
          </div>
          <div class="text-caption">
            <!-- bind live-icon with live status -->

            <span class="live-icon" v-if="live">
              <q-icon name="fiber_manual_record" />LIVE
            </span>
            {{ dateTimeTodayCourse }}
          </div>
        </div>

        <div class="day-title">Next days</div>
        <q-field
          color="grey-3"
          outlined
          label="Outlined"
          class="q-pt-md q-pb-md"
          stack-label
        >
          <template v-slot:control>
            <div class="text-caption">
              {{ dateTimeNxtDayCourse }}
            </div>
          </template>
          <template v-slot:label>
            <span class="text-weight-bold text-h6 text-dark">
              {{ fieldNxtDayLabelCourse }}
            </span>
          </template>
        </q-field>
      </div>
    </q-scroll-area>
  </q-drawer>
</template>

<script lang="ts">
export default {
  name: "test",
  components: {},
  data() {
    return {
      date: [],
      drawerRight: false,
      events: [
        "2022/12/10",
        "2022/12/10",
        "2022/12/5",
        "2022/12/30",
        "2022/12/13",
      ],
      live: true,
      fieldTodayLabelCourse: "Today Course name",
      fieldNxtDayLabelCourse: "NextDay Course name",
      dateTimeTodayCourse: "Mo 12:45-14:30",
      dateTimeNxtDayCourse: "Mo 12:45-14:30",
    };
  },

  methods: {},
};
</script>

<style scoped>
.live-course {
  background: #f5f7fa;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.06), 0px 1px 3px rgba(0, 0, 0, 0.1);
}

.live-icon {
  color: white;
  background-color: #ea3e18;
  border-radius: 3px;
  margin-right: 6px;
  font-size: 9px;
  padding: 3px;
}

.desc-courses {
  border: solid;
  border-width: 1px;
  border-color: #e5e7eb;
  border-radius: 8px;
  width: 100%;
  height: 70px;
  padding: 5%;
  margin-bottom: 16px;
}

.day-title {
  font-size: 12px;
  color: #9ca3af;
  margin: 46px 0px 0px 4px;
}

.today-title {
  font-size: 12px;
  color: #9ca3af;
  margin: 15px 0px 15px 4px;
}

.second-part {
  padding: 8%;
}
</style>
