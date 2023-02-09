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
          <q-input v-model="selectCourse.name" Label="name" />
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
                v-model="selectCourse.weekday"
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
                  v-model="selectCourse.timeStart"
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
                  v-model="selectCourse.timeEnd"
                  :rules="['time']"
                />
              </div>
            </div>
            <div class="col-md col-xs-12">
              <q-select
                dense
                outlined
                label="Cycle"
                v-model="selectCourse.interval"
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
              <q-input
                outlined
                v-model="selectCourse.program"
                label="Program"
                dense
              />
            </div>
            <div class="col-md-3 col-sm-5 col-xs-12">
              <q-select
                dense
                outlined
                label="Degree"
                v-model="selectCourse.degree"
                :options="degreeDropdown"
              />
            </div>
            <div class="col-md-4 col-sm-7 col-xs-12">
              <q-select
                dense
                outlined
                label="Semester"
                v-model="selectCourse.semester.semesterName"
                             :options="semesterDropdown" 
              />
            </div>
            <div class="col-md-4 col-sm-5 col-xs-12">
              <q-input
                dense
                outlined
                label="Participants"
                v-model="selectCourse.studentCount"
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
                v-model="selectCourse.finalEvaluationDate"
                :rules="['date']"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="selectCourse.finalEvaluationDate">
                        {{ parsedDate }}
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
        <q-btn no-caps v-close-popup label="Save" color="primary" @click="update" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { Course } from "src/models/course";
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
} from "quasar";
import { store } from "quasar/wrappers";
import { useUserStore } from "../../stores/user";
import moment from "moment";
export default {
  components: { SecondaryButton },
  data() {
    return {
      user: { token: "" },
      // name: "",
      // day: "",
       dayDropdown: [
       "MONDAY",
        "TUESDAY",
        "WEDENSDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
       ],
      // timeFrom: "",
      // timeTo: "",
      // cycle: "",
       cycleDropdown:["WEEKLY", "BIWEEKLY", "MONTHLY"],
      // program: "",
      // degree: "",
      degreeDropdown: ["Bachelor", "Master"],
      // semester: "",
       semesterDropdown: ["WiSe 2022/23", "SoSe 2023"],
      // participants: "",
      // date: "",
       finalEvaluationDate:new Date(),
     
    };
  },
  props: {
    value: {
      type: Boolean,
    },
   
    selectCourse: null,
  },
  computed: {
    isCreateMode() {
      
    },
    parsedDate() {
      return moment(this.selectCourse.finalEvaluationDate, 'YYYY/MM/DD').format('YYYY-MM-DD');
    },
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) {
      return;
    }
    this.$data.user = store.user;
    console.log("selectCourse : ", JSON.stringify(this.selectCourse));
  },
  
  methods: {
    update: async function (evt: { target: any }) {
      const body = JSON.stringify({
        ...this.selectCourse,
        semester: this.selectCourse.semester.semesterId,
        finalEvaluationDate:new Date(),
      });
      console.log("date", this.selectCourse);
      console.log("body : ", body);
      await useFetch<Course>(
        "http://localhost:8080/api/courses/" + this.selectCourse.id,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.user.token}`,
          },
          body,
        }
      ).then(() => {
        console.log("upadted");
      });
    },
    closeDialog() {
      this.$emit("forceRerender");
      this.$emit("input", false);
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
