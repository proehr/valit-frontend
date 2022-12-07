<template>
  <q-layout view="hHr Lpr lff" class="rounded-borders">
    <q-drawer side="right" v-model="drawerRight" show-if-above bordered :width="320" class="shadow-3">
      <q-scroll-area class="fit">
        <!-- calendar -->
        <div class="q-pa-sm">
          <q-date v-model="date" minimal :events="events" />
        </div>

        <!-- courses Info -->
        <div class="second-part">
          <div class="sub-title">
            Upcoming courses
          </div>
          <div class="day-title">
            Today
          </div>
          <!-- bind class with live status -->
          <div class="desc-courses" v-bind:class="{ 'live-course': live }">
            <div class="label-course">
              {{ fieldTodayLabelCourse }}
            </div>
            <div class="date">
              <!-- bind live-icon with live status -->
              <span class="live-icon" v-if="live">
                <span class="material-icons">
                  fiber_manual_record
                </span>LIVE
              </span>
              {{ dateTimeTodayCourse }}
            </div>
          </div>


          <div class="day-title">
            Next days
          </div>
          <div class="desc-courses">
            <div class="label-course">
              {{ fieldNxtDayLabelCourse }}
            </div>
            <div class="date">
              {{ dateTimeNxtDayCourse }}
            </div>
          </div>
        </div>
      </q-scroll-area>
    </q-drawer>
  </q-layout>
</template>

<script lang="ts">
export default {
  name: "test",
  components: {
  },
  data () {
    return {
      date: [],
      drawerRight: false,
      events: ['2022/12/10', '2022/12/10', '2022/12/5', '2022/12/30', '2022/12/13'],
      live: true,
      fieldTodayLabelCourse: "Today Course name",
      fieldNxtDayLabelCourse: "NextDay Course name",
      dateTimeTodayCourse: "Mo 12:45-14:30",
      dateTimeNxtDayCourse: "Mo 12:45-14:30"
    }
  },

  methods: {
  }
}
</script>

<style scoped>
.live-course {
  background: #F5F7FA;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.06), 0px 1px 3px rgba(0, 0, 0, 0.1);
}

.darwer-right {
  width: 200px;
}

.toggle-btn {
  float: right;
}

.q-pa-sm {
  padding-top: 30px;
}

.date {
  font-size: 12px;
}

.live-icon {
  color: white;
  background-color: #EA3E18;
  border-radius: 3px;
  margin-right: 6px;
  font-size: 9px;
  padding: 3px;
}

.desc-courses {
  border: solid;
  border-width: 1px;
  border-color: #E5E7EB;
  border-radius: 8px;
  width: 100%;
  height: 70px;
  padding: 5%;
  margin-bottom: 16px;
}

.q-date {
  display: inline-flex;
  box-shadow: none;
  text-align-last: center;
  margin-bottom: -20px;

}

.label-course {
  font-size: 14px;
  font-weight: bold;
}

.day-title {
  font-size: 12px;
  color: #9CA3AF;
  margin: 46px 0px 20px 0px;
}

.sub-title {
  font-weight: bold;
  font-size: 16px;
  margin-bottom: -18px;
}

.second-part {
  padding: 8%;
}
</style>