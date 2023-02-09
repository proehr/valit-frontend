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
          <q-input
            v-model="selectCourse.name"
            placeholder="Name"
            lazy-rules
            :rules="[
              (val) => (val && val.length > 0) || 'Please type something',
            ]"
          />
        </q-card-section>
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
                lazy-rules
                :rules="[
                  (val) => (val && val.length > 0) || 'Please select something',
                ]"
              >
                <template v-slot:selected>
                  {{
                    selectCourse.weekday?.charAt(0) +
                    selectCourse.weekday?.substring(1).toLowerCase()
                  }}
                </template>
                <template v-slot:option="scope">
                  <q-item v-bind="scope.itemProps">
                    <q-item-section>
                      <q-item-label>
                        {{
                          scope.opt?.charAt(0) +
                          scope.opt?.substring(1).toLowerCase()
                        }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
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
                lazy-rules
                :rules="[
                  (val) => (val && val.length > 0) || 'Please select something',
                ]"
              >
                <template v-slot:selected>
                  {{
                    selectCourse.interval?.charAt(0) +
                    selectCourse.interval?.substring(1).toLowerCase()
                  }}
                </template>
                <template v-slot:option="scope">
                  <q-item v-bind="scope.itemProps">
                    <q-item-section>
                      <q-item-label>
                        {{
                          scope.opt?.charAt(0) +
                          scope.opt?.substring(1).toLowerCase()
                        }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-px-lg q-mb-lg">
          <div class="text-subtitle1 q-mb-md">Details</div>
          <div class="row justify-between q-col-gutter-md">
            <div class="col-md-5 col-xs-12">
              <q-input
                outlined
                v-model="selectCourse.program"
                label="Program"
                dense
                lazy-rules
                :rules="[
                  (val) => (val && val.length > 0) || 'Please select something',
                ]"
              />
            </div>
            <div class="col-md-3 col-sm-5 col-xs-12">
              <q-select
                dense
                outlined
                label="Degree"
                v-model="selectCourse.degree"
                :options="degreeDropdown"
                lazy-rules
                :rules="[
                  (val) => (val && val.length > 0) || 'Please select something',
                ]"
              >
                <template v-slot:selected>
                  {{
                    selectCourse.degree?.charAt(0) +
                    selectCourse.degree?.substring(1).toLowerCase()
                  }}
                </template>
                <template v-slot:option="scope">
                  <q-item v-bind="scope.itemProps">
                    <q-item-section>
                      <q-item-label>
                        {{
                          scope.opt?.charAt(0) +
                          scope.opt?.substring(1).toLowerCase()
                        }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-md-4 col-sm-7 col-xs-12">
              <q-input
                dense
                outlined
                label="Semester"
                v-model="semester"
                readonly
              />
            </div>
            <div class="col-md-4 col-sm-5 col-xs-12">
              <q-input
                dense
                outlined
                label="Participants"
                v-model="selectCourse.studentCount"
                lazy-rules
                :rules="[(val) => val > 0 || 'Please type something']"
              />
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-px-lg">
          <div class="flex items-center q-mb-md">
            <div class="text-subtitle1">Semester Evaluation</div>
            <q-icon name="info" color="grey-6" class="q-pa-xs cursor-pointer">
              <q-tooltip anchor="top middle" self="center middle">
                Please select date for semester evaluation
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
                lazy-rules
                :rules="[
                  'date',
                  (val) => (val && val.length > 0) || 'Please type something',
                ]"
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
        <q-btn no-caps label="Save" color="primary" @click="update" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import axios from "axios";
import moment from "moment";
import { Course } from "src/models/course";
import SecondaryButton from "../utils/SecondaryButton.vue";
import { useFetch } from "@vueuse/core";
import { useUserStore } from "../../stores/user";

export default {
  components: { SecondaryButton },
  data() {
    return {
      user: { token: "" },
      dayDropdown: [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
      ],
      cycleDropdown: ["WEEKLY", "BIWEEKLY", "MONTHLY"],
      degreeDropdown: ["BACHELOR", "MASTER"],
      finalEvaluationDate: new Date(),
      selectCourse: {} as any,
      semester: null as any,
    };
  },
  props: {
    value: {
      type: Boolean,
    },
    selectCourseId: {
      type: Number,
    },
  },
  computed: {
    isCreateMode() {},
    parsedDate() {
      return moment(this.selectCourse.finalEvaluationDate, "YYYY/MM/DD").format(
        "YYYY-MM-DD"
      );
    },
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) {
      return;
    }
    this.$data.user = store.user;
  },

  methods: {
    async update(evt: { target: any }) {
      const ref = this.$refs.courseForm as any;

      ref.validate().then(async (success: any) => {
        if (success) {
          const body = JSON.stringify({
            ...this.selectCourse,
            semester: this.selectCourse.semester.semesterId,
            finalEvaluationDate: moment(
              this.selectCourse.finalEvaluationDate
            ).format("YYYY-MM-DD"),
          });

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
            this.$q.notify({
              type: "positive",
              message: "Updated course successfully",
            });
            this.closeDialog();
            this.$emit("closeDialog");
          });
        } else {
          this.$q.notify({
            type: "negative",
            message: "Please check your inputs",
          });
        }
      });
    },
    closeDialog() {
      this.$emit("forceRerender");
      this.$emit("input", false);
    },
    getCourseInfos() {
      const store = useUserStore();
      const config = {
        method: "GET",
        url: `http://localhost:8080/api/courses/${this.selectCourseId}`,
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };
      axios
        .request(config)
        .then((response) => {
          this.selectCourse = response.data;
          this.semester = this.selectCourse.semester.semesterName;
        })
        .catch((error) => console.log(error));
    },
  },
  updated() {
    this.getCourseInfos();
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
