<template>
  <q-card class="full-height">
    <q-card-section class="q-pb-sm">
      <div class="row justify-between flex-center q-gutter-x-md">
        <div class="text-subtitle2 col-7">
          {{ $t("dashboard.attendanceHeadline") }}
        </div>
        <q-select
          dense
          outlined
          v-model="course"
          option-label="name"
          class="course-select col"
          :options="courses"
        />
      </div>
    </q-card-section>
    <q-card-section
      v-if="attendancePerCouse.length > 0"
      class="q-pl-xs q-pr-md"
    >
      <apexchart :options="chartOptions" height="185" :series="series" />
    </q-card-section>
    <q-card-section v-else class="q-pt-sm">
      <div class="flex flex-center column" style="min-height: 208px">
        <q-avatar
          icon="r_manage_search"
          text-color="grey-5"
          class="bg-grey-2"
          size="100px"
        />
        <div class="q-mt-md q-px-xl text-weight-medium text-grey-5 text-center">
          {{ $t("dashboard.noAttendance") }}
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import axios from "axios";
import moment from "moment";
import { useUserStore } from "src/stores/user";
import { Course } from "src/models/course";

export default {
  data() {
    return {
      courses: [] as Course[],
      course: {} as Course,
      attendancePerCouse: [],
      calendarWeek: [],
    };
  },
  watch: {
    course(newCourse, oldCourse) {
      if (newCourse != oldCourse) {
        this.getCourseAttendance(newCourse.id);
      }
    },
  },
  computed: {
    series(): any[] {
      return [
        {
          name: this.$t("liveFeedbackTableNr"),
          data: this.attendancePerCouse,
        },
      ];
    },
    chartOptions(): any {
      return {
        chart: {
          type: "line",
          toolbar: {
            show: true,
            offsetX: 0,
            offsetY: 0,
            tools: {
              download: false,
              zoom: false,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset:
                '<span class="material-icons-outlined" style=" font-size:24px">restart_alt</span>',
              customIcons: [],
            },
          },
        },
        stroke: {
          width: 5,
          curve: "smooth",
          colors: ["#0DC18B"],
        },
        xaxis: {
          type: "category",
          categories: this.calendarWeek,
          tickAmount: 6,
          labels: {
            style: {
              fontSize: "10px",
            },
            maxHeight: 50,
          },
        },
        colors: ["#0DC18B"],
        markers: {
          size: 5,
          strokeWidth: 2,
          colors: ["#fff"],
          strokeColor: "#0DC18B",
          shape: "circle",
          radius: 2,
          offsetX: 0,
          offsetY: 0,
          showNullDataPoints: true,
        },
        tooltip: {
          enabled: true,
        },
        grid: {
          padding: {
            top: -10,
          },
        },
        yaxis: {
          labels: {
            formatter: function (val: any) {
              return val.toFixed(0);
            },
          },
        },
      };
    },
  },
  methods: {
    getCourseAttendance(courseId: number) {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get(`http://localhost:8080/api/data/${courseId}/attendance`, config)
        .then((response) => {
          this.attendancePerCouse = response.data.map(
            (week: any) => week.attendance
          );

          this.calendarWeek = response.data.map(
            (week: any) =>
              `${this.$t("dashboard.cw")} ${moment(week.date).format("w")}`
          );
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        });
    },
    getLineChartData() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get("http://localhost:8080/api/courses", config)
        .then((response) => {
          this.courses = response.data.sort((a: Course, b: Course) =>
            a.name.localeCompare(b.name)
          );
          this.course = this.courses[0];
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        });
    },
  },
  mounted() {
    this.getLineChartData();
  },
};
</script>

<style scoped lang="scss">
.course-select {
  &:deep(.q-field__native) {
    span {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }
}
</style>
