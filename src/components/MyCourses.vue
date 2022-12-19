<template>
  <div class="my-courses">
    <HeaderLayout
      class="q-mb-xl"
      title="My Courses"
      primaryButtonTitle="New Course"
    />

    <div
      class="filter full-width row no-wrap justify-between items-center content-start"
    >
      <q-input
        outlined
        dense
        debounce="300"
        class="col-6 q-gutter-x-lg"
        placeholder="Search Course"
        v-model="filter"
      >
        <template v-slot:prepend>
          <q-icon name="search" />
        </template>
      </q-input>

      <q-select
        outlined
        dense
        class="col-3"
        label="Degree"
        v-model="model"
        :options="degree"
      />

      <q-select
        outlined
        dense
        class="col-3"
        label="WiSe2022/23"
        v-model="model1"
        :options="semester"
      />
    </div>
    <div class="q-mt-lg">
      <q-table
        row-key="name"
        :grid="$q.screen.xs"
        :rows="rows"
        :columns="columns"
        :filter="filter"
        :hide-pagination="true"
      >
        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat icon="more_vert" @click="onEdit(props.row)">
              <q-menu transition-show="jump-down" transition-hide="jump-up">
                <q-list style="min-width: 100px">
                  <q-item clickable>
                    <q-item-section>Edit</q-item-section>
                  </q-item>
                  <q-item clickable>
                    <q-item-section>Delete</q-item-section>
                  </q-item>
                </q-list></q-menu
              >
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </div>
  </div>
</template>
<style scoped>
.my-courses:deep(.q-field__inner) {
  background-color: #fff;
}
</style>

<script lang="ts">
import type { QTableProps } from "quasar";
import { ref } from "vue";
import HeaderLayout from "../components/layout/HeaderLayout.vue";

const columns: QTableProps["columns"] = [
  {
    name: "name",
    required: true,
    label: "Name",
    align: "left",
    field: row => row.name,
    format: val => `${val}`,
    sortable: true,
  },

  {
    name: "time",
    label: "Time",
    align: "left",
    field: "time",
    sortable: true,
  },
  { name: "program", label: "Program", align: "left", field: "program" },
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

const onEdit = (row: any) => {
  console.log(row);
};

export default {
  name: "MyCourses",
  components: { HeaderLayout },
  data() {
    const tableRef = ref(null);
    const navigationActive = ref(false);
    const pagination = ref({});

    return {
      filter: ref(""),
      columns,
      rows,
      onEdit,
      model: ref(null),
      model1: ref(null),
      degree: ["Master", "bachelor"],
      semester: ["WiSE2022/23", "SOSE2022", "WiSE2021/22", "SOSE2021"],
    };
  },
};
</script>
