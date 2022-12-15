<script lang="ts">
import { ref, computed } from "vue";
import SideNav from "../components/SideNav.vue";

export default {
  setup() {
    return {
      layout: ref(false),
      model: ref(null),
      day: ref("Monday"),
      dayDropdown: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      timeFrom: ref("12:45"),
      timeTo: ref("14:30"),
      cycle: ref("Weekly"),
      cycleDropdown: ["Weekly", "Bi-weekly", "Monthly"],
      course: ref("Medieninformatik"),
      degree: ref("Master"),
      degreeDropdown: ["Bachelor", "Master"],
      semester: ref("WiSe 2022/23"),
      semesterDropdown: ["WiSe 2022/23", "SoSe 2023"],
      participants: ref("20"),
      date: ref("2022/01/01"),
    };
  },
};
</script>

<template>
  <div class="q-pa-md q-gutter-sm">
    <q-btn label="Edit Course" color="primary" @click="layout = true" no-caps />

    <q-dialog v-model="layout">
      <q-layout
        view="lhr lpr lFr"
        container
        class="bg-white"
        style="width: 1250px; max-width: 55vw"
      >
        <q-header class="bg-transparent">
          <q-toolbar
            ><q-space />
            <q-btn flat v-close-popup round dense icon="close" color="black" />
          </q-toolbar>
        </q-header>

        <q-page-container style="padding-top: 0px">
          <q-page padding>
            <h5 class="text-h5" style="margin-top: 0px; margin-bottom: 10px">
              Media Programming
            </h5>

            <q-separator inset style="margin-top: 0px; margin-bottom: 10px" />

            <!-- Time -->
            <div class="q-pa-sm"><p class="bold">Time</p></div>
            <div class="q-pa-sm">
              <div class="row justify-between">
                <div class="col-4">
                  <q-select
                    outlined
                    v-model="day"
                    label="Day"
                    :options="dayDropdown"
                    dense
                  >
                  </q-select>
                </div>

                <div class="col-2">
                  <q-input
                    outlined
                    v-model="timeFrom"
                    label="From"
                    mask="time"
                    :rules="['time']"
                    dense
                  ></q-input>
                </div>

                <div class="column justify-center">
                  <div class=".col-md-auto">
                    <p class="bold">to</p>
                  </div>
                </div>

                <div class="col-2">
                  <q-input
                    outlined
                    v-model="timeTo"
                    label="To"
                    mask="time"
                    :rules="['time']"
                    dense
                  >
                  </q-input>
                </div>

                <div class="col-3">
                  <q-select
                    outlined
                    v-model="cycle"
                    label="Cycle"
                    :options="cycleDropdown"
                    dense
                  >
                  </q-select>
                </div>
              </div>
            </div>

            <!-- Details -->
            <div class="q-pa-sm"><p class="bold">Details</p></div>
            <div class="q-pa-sm">
              <div class="row justify-between">
                <div class="col-6">
                  <q-input outlined v-model="course" label="Course" dense />
                </div>

                <div class="col-2">
                  <q-select
                    outlined
                    v-model="degree"
                    label="Degree"
                    :options="degreeDropdown"
                    dense
                  >
                  </q-select>
                </div>

                <div class="col-3">
                  <q-select
                    outlined
                    v-model="semester"
                    label="Semester"
                    :options="semesterDropdown"
                    dense
                  >
                  </q-select>
                </div>
              </div>
              <br />
              <div class="row">
                <div class="col-2">
                  <q-input
                    outlined
                    v-model="participants"
                    label="Participants"
                    dense
                  />
                </div>
              </div>
            </div>
            <div style="margin-bottom: 20px"></div>

            <!-- Semester Evaluation -->
            <div class="q-pa-sm row justify-left">
              <p class="bold">Semester Evaluation</p>
              <q-icon name="info" color="grey-8" />
              <q-tooltip anchor="top right" self="top right">
                Lorem Ipsum Blabla
              </q-tooltip>
            </div>

            <div class="q-pa-sm">
              <div class="row justify-start">
                <div class="col-4">
                  <q-input
                    outlined
                    v-model="date"
                    mask="date"
                    :rules="['date']"
                    dense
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
                                v-close-popup
                                label="Close"
                                color="primary"
                                flat
                              />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </div>
              </div>
            </div>
          </q-page>
        </q-page-container>
        <q-footer class="bg-grey-2 text-white">
          <q-toolbar
            ><q-space />
            <div class="q-pa-sm">
              <div class="row justify-end">
                <div class="col-2">
                  <q-btn label="Close" color="secondary" v-close-popup />
                </div>
                <q-space />
                <div class="col-2">
                  <q-btn label="Save" color="primary" />
                </div>
              </div>
            </div>
          </q-toolbar>
        </q-footer>
      </q-layout>
    </q-dialog>
  </div>
</template>

<style scoped>
.bold {
  font-weight: bold;
  margin-bottom: 5px;
}
</style>
