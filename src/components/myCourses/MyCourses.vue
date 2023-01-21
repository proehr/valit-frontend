<template>
  <HeaderLayout
    :title="$t('mycoursesMycourses')"
    :primaryButtonTitle="$t('mycoursesNew')"
    @primaryActionClick="showEditCreateCourse = true"
  />
  <div class="filter row q-col-gutter-md">
    <q-input
      outlined
      dense
      bg-color="white"
      debounce="300"
      class="col-sm-6 col-xs-12"
      :placeholder="$t('mycourseSearch')"
      v-model="filter"
    >
      <template v-slot:prepend>
        <q-icon name="search" />
      </template>
    </q-input>
    <q-select
      outlined
      dense
      bg-color="white"
      class="col-sm col-xs-12"
      :label="$t('mycourseDegree')"
      v-model="degreeSelect"
      :options="degree"
    />
    <q-select
      outlined
      dense
      bg-color="white"
      class="col-sm col-xs-12"
      :label="$t('mycourseSemester')"
      v-model="semesterSelect"
      :options="semester"
    />
  </div>
  <div class="q-mt-xl">
    <q-table
      row-key="name"
      :grid="$q.screen.xs"
      :rows="rows"
      :columns="columns"
      :filter="filter"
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
            @click.stop="onEdit(props.row)"
          >
            <q-menu transition-show="jump-down" transition-hide="jump-up">
              <q-list separator style="min-width: 140px">
                <q-item clickable @click="showEditCreateCourse = true">
                  <q-item-section>{{
                    $t("mycoursesEditCourse")
                  }}</q-item-section>
                </q-item>
                <q-item clickable>
                  <q-item-section>{{
                    $t("mycoursesDeleteCourse")
                  }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </q-td>
      </template>
    </q-table>
  </div>
  <EditCreateCourse
    v-model="showEditCreateCourse"
    :key="editCreateCourseKey"
    @forceRerender="forceRerenderDialog"
  />
</template>

<script lang="ts">
import type { QTableProps } from "quasar";
import { ref } from "vue";
import HeaderLayout from "../layout/HeaderLayout.vue";
import EditCreateCourse from "../dialogs/CourseEditModal.vue";

const columns: QTableProps["columns"] = [
  {
    name: "name",
    required: true,
    label: "Name",
    align: "left",
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
    headerStyle: "font-weight: 600",
  },

  {
    name: "time",
    label: "Time",
    align: "left",
    field: "time",
    sortable: true,
    headerStyle: "font-weight: 600",
  },
  {
    name: "program",
    label: "Program",
    align: "left",
    field: "program",
    headerStyle: "font-weight: 600",
  },
  { name: "actions", label: "", field: "actions" },
];

const rows = [
  {
    id: 1,
    name: "Media Programming",
    time: "Fr, 11:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 2,
    name: "Didactics of Media",
    time: "Tu, 11:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 3,
    name: "Mathematics 1",
    time: "Fr, 12:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 4,
    name: "Web Application",
    time: "Fr, 11:00-11:30",
    program: "MedienInformatik",
  },
];

export default {
  name: "MyCourses",
  components: { HeaderLayout, EditCreateCourse },
  data() {
    const tableRef = ref(null);
    const navigationActive = ref(false);
    const pagination = ref({});

    return {
      filter: ref(""),
      columns,
      rows,
      editCreateCourseKey: 0,
      degreeSelect: ref(null),
      semesterSelect: ref(null),
      degree: ["Master", "Bachelor"],
      semester: ["WiSe 2022/23", "SoSe 2022", "WiSe 2021/22", "SoSe 2021"],
      showEditCreateCourse: false,
    };
  },
  methods: {
    onEdit(row: any) {
      console.log(row);
    },
    handleRowClick(_evt: any, row: { id: any }, _index: any) {
      this.$router.push(`/courses/${row.id}`);
    },
    forceRerenderDialog() {
      this.editCreateCourseKey += 1;
    },
  },
};
</script>
