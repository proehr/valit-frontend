<template>
  <HeaderLayout
    :title="$t('mycoursesMycourses')"
    :primaryButtonTitle="$t('mycoursesNew')"
    @primaryActionClick="showModal"
  />
  <template v-if="!isLoading">
    <div class="filter row q-col-gutter-md">
      <q-input
        outlined
        dense
        clearable
        bg-color="white"
        debounce="300"
        class="col-sm-6 col-xs-12"
        :placeholder="$t('mycourseSearch')"
        v-model="searchString"
        @input="pagination.page = 1"
      >
        <template v-slot:prepend>
          <q-icon name="search" />
        </template>
      </q-input>
      <q-select
        outlined
        dense
        clearable
        bg-color="white"
        class="col-sm col-xs-12"
        :label="$t('mycourseDegree')"
        v-model="degreeSelect"
        :options="degreeOptions"
        @input="pagination.page = 1"
      />
      <q-select
        outlined
        dense
        clearable
        bg-color="white"
        class="col-sm col-xs-12"
        :label="$t('mycourseSemester')"
        v-model="semesterSelect"
        :options="semesterOptions"
        @input="pagination.page = 1"
      />
    </div>
    <div class="q-mt-xl">
      <q-table
        row-key="name"
        class="course-table"
        binary-state-sort
        :grid="$q.screen.xs"
        :columns="columnsTable"
        :filter="filter"
        :rows="courses"
        :pagination.sync="pagination"
        @row-click="handleRowClick"
      >
        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn
              dense
              round
              flat
              icon="more_vert"
              class="q-my-xs"
              @click.stop
            >
              <q-menu
                auto-close
                transition-show="jump-down"
                transition-hide="jump-up"
              >
                <q-list separator style="min-width: 140px">
                  <q-item clickable @click="onEdit(props.row)">
                    <q-item-section>{{
                      $t("mycoursesEditCourse")
                    }}</q-item-section>
                  </q-item>
                  <q-item clickable @click="onDelete(props.row)">
                    <q-item-section
                      >{{ $t("mycoursesDeleteCourse") }}
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </div>
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
  <EditCreateCourse
    v-model="showEditCreateCourse"
    :key="editCreateCourseKey"
    :selectCourseId="selectCourse"
    @forceRerender="forceRerenderDialog"
    @closeDialog="closeEditDialog"
  />
  <CourseAddModal
    v-model="showCourseAddModal"
    :key="courseAddModalKey"
    @forceRerender="forceRerenderAddDialog"
    @closeDialog="closeAddDialog"
  />
</template>

<script lang="ts">
import { QTableProps, useQuasar } from "quasar";
import { ref } from "vue";
import HeaderLayout from "../layout/HeaderLayout.vue";
import EditCreateCourse from "../dialogs/CourseEditModal.vue";
import CourseAddModal from "../dialogs/CourseAddModal.vue";
import { useFetch } from "src/hooks/useFetch";
import { filter } from "compression";
import { useUserStore } from "../../stores/user";
import {
  Course,
  formatCourseTime,
  formatWeekday,
  Weekday,
  formatProgram,
} from "src/models/course";

export default {
  name: "MyCourses",
  components: { HeaderLayout, EditCreateCourse, CourseAddModal },
  setup() {
    const nf = useQuasar();
    return {
      nf,
    };
  },
  data() {
    return {
      filter: ref(""),
      rawCourses: [] as Course[],
      selectCourse: null as any,
      editCreateCourseKey: 0,
      courseAddModalKey: 0,
      degreeSelect: ref(""),
      semesterSelect: ref(null),
      showEditCreateCourse: false,
      showCourseAddModal: false,
      isLoading: true,
      pagination: {
        sortBy: "name",
        page: 1,
      },
      searchString: "",
      user: { token: "" },
    };
  },
  computed: {
    courses() {
      let courses = this.rawCourses;

      if (this.searchString?.trim().length) {
        let toSearch = this.searchString.trim().toLowerCase();
        courses = courses.filter((course) => {
          return course.name.toLowerCase().includes(toSearch);
        });
      }

      if (this.degreeSelect)
        courses = courses.filter(
          (course) => course.degree === this.degreeSelect.toUpperCase()
        );

      if (this.semesterSelect)
        courses = courses.filter(
          (course) => course.semester.semesterName === this.semesterSelect
        );

      return courses;
    },
    degreeOptions() {
      return ["Master", "Bachelor"];
    },
    semesterOptions() {
      return [
        ...new Set(
          this.rawCourses.map((course: Course) => course.semester.semesterName)
        ),
      ];
    },
    columnsTable(): QTableProps["columns"] {
      return [
        {
          name: "name",
          label: "Name",
          align: "left",
          field: (row: Course) => row.name,
          sortable: true,
          headerStyle: "font-weight: 700",
          style: "max-width: 400px; min-width: 400px; font-weight: 600",
          sort: (a, b, rowA, rowB) => a.localeCompare(b),
        },

        {
          name: "timeStart",
          label: "Time",
          align: "left",
          field: (row: Course) => row,
          format: (val: Course) => formatCourseTime(val, true),
          headerStyle: "font-weight: 700",
          style: "width: 200px; color: #4B5563",
        },
        {
          name: "degree",
          label: "Program",
          align: "left",
          field: (row: Course) => row,
          format: (val: Course) => formatProgram(val),
          headerStyle: "font-weight: 700",
          style: "max-width: 200px;  min-width: 200px; color: #4B5563",
          sortable: true,
          sort: (a, b, rowA, rowB) => a.program.localeCompare(b.program),
        },
        {
          name: "actions",
          label: "",
          field: "actions",
          style: "width: 60px;",
        },
      ];
    },
  },
  methods: {
    onEdit(row: any) {
      this.selectCourse = row.id;
      this.showEditCreateCourse = true;
    },
    handleRowClick(_evt: Event, row: { id: any }, _index: number) {
      this.$router.push(`/courses/${row.id}`);
    },
    async getCourseList() {
      this.isLoading = true;
      const { data, isError, errorMessage, isLoading } = await useFetch<
        Course[]
      >("http://localhost:8080/api/courses", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.user.token}`,
        },
      });

      this.isLoading = isLoading.value;
      if (isError.value) {
        this.nf.notify({
          type: "negative",
          message: this.$t(errorMessage.value!),
        });
        return;
      }

      this.rawCourses = (data.value as Course[]) ?? [];
      this.courses = this.rawCourses;
      this.isLoading = false;
    },
    showModal() {
      console.log("showModal");
      this.showCourseAddModal = true;
    },
    closeAddDialog() {
      this.showCourseAddModal = false;
      this.getCourseList();
    },
    closeEditDialog() {
      this.showEditCreateCourse = false;
      this.getCourseList();
    },
    forceRerenderDialog() {
      this.editCreateCourseKey += 1;
    },
    forceRerenderAddDialog() {
      this.courseAddModalKey += 1;
    },
    formatWeekday(weekday: string) {
      return formatWeekday(weekday as Weekday);
    },
    async onDelete(row: any) {
      await useFetch<Course[]>("http://localhost:8080/api/courses/" + row.id, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.user.token}`,
        },
      })
        .then((res) => {
          if (res) {
            this.getCourseList();
          }
        })
        .catch((err) => console.error(err));
    },
  },
  async mounted() {
    const store = useUserStore();
    if (!store.user) {
      return;
    }
    const { data, isError, errorMessage, isLoading } = await useFetch<Course[]>(
      "http://localhost:8080/api/courses",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${store.user.token}`,
        },
      }
    );

    this.isLoading = isLoading.value;
    if (isError.value) {
      this.nf.notify({
        type: "negative",
        message: this.$t(errorMessage.value!),
      });
      return;
    }

    this.rawCourses = (data.value as Course[]) ?? [];
    this.courses = this.rawCourses;
    this.$data.user = store.user as any;
  },
};
</script>

<style scoped lang="scss">
.course-table {
  &:deep(td) {
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
