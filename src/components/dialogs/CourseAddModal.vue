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
          <q-input v-model="name" Label="name" 
          lazy-rules
        :rules="[ val => val && val.length > 0 || 'Please type something']"
           />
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
                v-model="weekday"
                :options="dayDropdown"
                lazy-rules
               :rules="[ val => val && val.length > 0 || 'Please type something']"
              />
            </div>
            <div class="flex row col-md-4 col-xs-12">
              <div class="col">
                <q-input
                  dense
                  outlined
                  label="From"
                  mask="time"
                  v-model="timeStart"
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
                  v-model="timeEnd"
                  :rules="['time']"
                
                />
              </div>
            </div>
            <div class="col-md col-xs-12">
              <q-select
                dense
                outlined
                label="Cycle"
                v-model="interval"
                :options="cycleDropdown"
                 lazy-rules
                 :rules="[ val => val && val.length > 0 || 'Please type something']"
              />
            </div>
          </div>
        </q-card-section>
        <!-- Details -->
        <q-card-section class="q-px-lg q-mb-lg">
          <div class="text-subtitle1 q-mb-md">Details</div>
          <div class="row justify-between q-col-gutter-md">
            <div class="col-md-5 col-xs-12">
              <q-input outlined v-model="program" label="Program" dense
              lazy-rules :rules="[ val => val && val.length > 0 || 'Please type something']"  />
            </div>
            <div class="col-md-3 col-sm-5 col-xs-12">
              <q-select
                dense
                outlined
                label="Degree"
                v-model="degree"
                :options="degreeDropdown"
                lazy-rules
                 :rules="[ val => val && val.length > 0 || 'Please Choose a Degree']"
              />
            </div>
            <div
              class="col-md-4 col-sm-7 col-xs-12"
              v-if="semesterDropdown?.length"
            >
              <q-select
                dense
                outlined
                v-model="semesterId"
                label="Semester"
                :options="semesterDropdown"
                 lazy-rules
                :rules="[ val => val  || 'Please Choose Semester']"
              />
            </div>
            <div class="col-md-4 col-sm-5 col-xs-12">
              <q-input
                dense
                outlined
                label="Participants"
                v-model="studentCount"
                lazy-rules
              :rules="[ val => val && val.length > 0 || 'Please type something']"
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
                v-model="finalEvaluationDate"
                lazy-rules :rules="['date' ,val => val && val.length > 0 || 'Please type something']"
                
        
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="finalEvaluationDate">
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
        <q-btn no-caps v-close-popup label="Save" color="primary" @click="add" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { Course, Semester } from "src/models/course";
import SecondaryButton from "../utils/SecondaryButton.vue";

import { useFetch } from "@vueuse/core";
import {
  QDialog,
  QCard,
  QForm,
  QCardSection,
  QInput,
  QSelect,
  QIcon,
  QTooltip,
  QPopupProxy,
  QDate,
  QBtn,
  QCardActions,
  date,
useQuasar,
} from "quasar";
import { useUserStore } from "../../stores/user";
import { timeEnd } from "console";
import { ref } from "vue";
export default {
  components: { SecondaryButton },
  

  data() {
    

    return {
      user: { token: "" },
      name: "",
  
      timeStart: "08:45:00",
      timeEnd: "10:45:00",
      interval: "",
      studentCount: 0,
      finalEvaluationDate:"",
      dayDropdown: [
        "MONDAY",
        "TUESDAY",
        "WEDENSDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
      ],
      timeFrom: "",
      timeTo: "",
      cycle: "",
      weekday: "",
      cycleDropdown: ["WEEKLY", "BIWEEKLY", "MONTHLY"],
      program: "",
      degree: "",
      semesterName: "",
      semesterId: null as any,
      degreeDropdown: ["Bachelor", "Master"],
      semesterlist: [],
      semester: "",
      semesterDropdown: [],
      participants: "",
      date: "",
      dayOfWeek: new Date(),
    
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
     
    },
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) {
      return;
    }
    this.$data.user = store.user;
    this.getSemesters();
  },
  methods: {
    async getSemesters() {
      await useFetch<Semester>("http://localhost:8080/api/semester", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.user.token}`,
        },
      }).then((res: any) => {
        if (res?.data?.value?.length) {
          res.data.value = JSON.parse(res.data.value);
          console.log("semester", res.data.value);
          console.log("semestert type", typeof res.data.value);
          this.semesterDropdown = res.data.value.map((val: any) => ({
            label: val.semesterName,
            value: val.semesterId,
          }));
        }
      });
    },
    // generateId() {
    //   return Math.floor(Math.random() * (100 - 1 + 1)) + 1;
    // },

    add: async function (evt: { target: any }) {
      let body: any = {};
        // body.id = this.generateId()
      if (this.name) body["name"] = this.name;
      if (this.timeStart) body["timeStart"] = this.timeStart;
      if (this.timeEnd) body["timeEnd"] = this.timeEnd;
      if (this.interval)
        body["interval"] = this.interval
          ? this.interval.toUpperCase()
          : this.interval;
      if (this.studentCount) body["studentCount"] = this.studentCount;
      if (this.finalEvaluationDate) body["finalEvaluationDate"]=new Date();
      if (this.timeFrom) body["timeFrom"] = this.timeFrom;
      if (this.timeTo) body["timeTo"] = this.timeTo;
      if (this.cycle) body["cycle"] = this.cycle;
      if (this.program) body["program"] = this.program;
      if (this.degree) body["degree"] = this.degree;
      if (this.semesterName) body["semesterName"] = this.semesterName;
      if (this.semesterId?.value) body["semester"] = this.semesterId.value as any;
      if (this.participants) body["participants"] = this.participants;
      if (this.date) body["date"] = this.date;
      if (this.weekday) body["weekday"] = this.weekday;
    //   if (this.semester) body["semester"] = this.semesterId;
      if (this.dayOfWeek) body["dayOfWeek"] = this.dayOfWeek;
      // else body["dayOfWeek"] = new Date();
      console.log("body : ", body);
      await useFetch<Course>("http://localhost:8080/api/courses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.user.token}`,
        },
        body: JSON.stringify(body),
        
      }).then(() => {
        console.log("added");
        this.closeDialog();
        alert(" Success");
      });
    },
    closeDialog() {
     
      this.$emit("closeDialoge");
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
