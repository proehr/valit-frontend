<template>
  <q-dialog :value="value" @hide="closeDialog">
    <q-card>
      <q-form
        greedy
        ref="courseForm"
        autocorrect="off"
        autocapitalize="off"
        autocomplete="off"
        spellcheck="false"
      >
        <q-card-section class="courseName q-px-lg">
          <q-input v-model="name" />
        </q-card-section>
        <!-- Time -->
        <q-card-section class="full-width q-px-lg">
          <div class="text-subtitle1 q-mb-md">Time</div>
          <div class="row q-col-gutter-x-md">
            <div
              class="col-md-4 col-xs-12"
              :class="{ 'q-mb-lg': $q.screen.lt.md }"
            >
              <q-select
                dense
                outlined
                label="Day"
                v-model="day"
                :options="dayDropdown"
              />
            </div>
            <div class="flex row col-md-4 col-xs-12">
              <div class="col">
                <q-input
                  dense
                  outlined
                  label="From"
                  mask="time"
                  v-model="timeFrom"
                  :rules="['time']"
                />
              </div>
              <div class="q-mt-sm text-bold q-px-sm">to</div>
              <div class="col">
                <q-input
                  dense
                  outlined
                  label="To"
                  mask="time"
                  v-model="timeTo"
                  :rules="['time']"
                />
              </div>
            </div>
            <div class="col-md col-xs-12">
              <q-select
                dense
                outlined
                label="Cycle"
                v-model="cycle"
                :options="cycleDropdown"
              />
            </div>
          </div>
        </q-card-section>
        <!-- Details -->
        <q-card-section class="q-px-lg q-mb-lg">
          <div class="text-subtitle1 q-mb-md">Details</div>
          <div class="row justify-between q-col-gutter-md">
            <div class="col-md-5 col-xs-12">
              <q-input outlined v-model="program" label="Program" dense />
            </div>
            <div class="col-md-3 col-sm-5 col-xs-12">
              <q-select
                dense
                outlined
                label="Degree"
                v-model="degree"
                :options="degreeDropdown"
              />
            </div>
            <div class="col-md-4 col-sm-7 col-xs-12">
              <q-select
                dense
                outlined
                label="Semester"
                v-model="semester"
                :options="semesterDropdown"
              />
            </div>
            <div class="col-md-4 col-sm-5 col-xs-12">
              <q-input
                dense
                outlined
                label="Participants"
                v-model="participants"
              />
            </div>
          </div>
        </q-card-section>
        <!-- Semester Evaluation -->
        <q-card-section class="q-px-lg">
          <div class="flex items-center q-mb-md">
            <div class="text-subtitle1">Semester Evaluation</div>
            <q-icon name="info" color="grey-6" class="q-pa-xs cursor-pointer">
              <q-tooltip anchor="top middle" self="center middle">
                <!-- TODO: change text -->
                Lorem Ipsum Blabla
              </q-tooltip>
            </q-icon>
          </div>
          <div class="row justify-start q-col-gutter-x-md">
            <div class="col-md-4 col-sm-5 col-xs-12">
              <q-input
                dense
                outlined
                mask="date"
                v-model="date"
                :rules="['date']"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="date">
                        <div class="row items-center justify-end">
                          <q-btn
                            flat
                            no-caps
                            v-close-popup
                            label="Close"
                            color="grey-9"
                          />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
          </div>
        </q-card-section>
      </q-form>
      <q-card-actions
        align="right"
        class="bg-grey-2 text-white q-py-md q-px-lg q-mt-xl"
      >
        <SecondaryButton v-close-popup label="Cancel" class="q-mr-xs" />
        <q-btn no-caps label="Save" color="primary" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import SecondaryButton from "../utils/SecondaryButton.vue";

export default {
  components: { SecondaryButton },
  data() {
    return {
      name: "Media Programming",
      day: "Monday",
      dayDropdown: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      timeFrom: "12:45",
      timeTo: "14:30",
      cycle: "Weekly",
      cycleDropdown: ["Weekly", "Bi-weekly", "Monthly"],
      program: "Medieninformatik",
      degree: "Master",
      degreeDropdown: ["Bachelor", "Master"],
      semester: "WiSe 2022/23",
      semesterDropdown: ["WiSe 2022/23", "SoSe 2023"],
      participants: "20",
      date: "2022/01/01",
    };
  },
  props: {
    value: {
      type: Boolean,
    },
    courseId: {
      type: Boolean,
    },
  },
  computed: {
    isCreateMode() {
      return this.courseId === undefined;
    },
  },
  methods: {
    closeDialog() {
      this.$emit("forceRerender");
      this.$emit("input", false);
    },
  },
};
</script>

<style scoped lang="scss">
.q-card {
  max-width: 90%;

  @media (min-width: $breakpoint-xs) {
    max-width: 75%;
  }
  @media (min-width: $breakpoint-sm) {
    max-width: 60%;
  }
  .courseName {
    :deep(.q-field__native) {
      font-size: 1.5rem;
    }
  }
}

.secondary-button {
  border: none;
}
</style>
