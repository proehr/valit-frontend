<template>
  <div class="q-pa-md">
    <div class="Courses-head">
      <div>
        <h4>My Courses</h4>
      </div>

      <div>
        <q-btn
          class="bg-primary text-white"
          label="New Course"
          type="submit"
          no-caps
          width="20%"
        />
      </div>
    </div>

    <div class="filter row items-stretch justify-between">
      <q-input
        outlined
        style="width: 40%"
        borderless
        dense
        debounce="300"
        v-model="filter"
        placeholder="Search Course"
      >
        <template v-slot:prepend>
          <q-icon name="search" />
        </template>
      </q-input>

      <q-select
        outlined
        v-model="model"
        :options="degree"
        label="Degree"
        style="width: 25%"
      />

      <q-select
        outlined
        v-model="model1"
        :options="semester"
        label="WiSe2022/23"
        style="width: 25%"
      />
    </div>
    <div class="q-pa-md">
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
.Courses-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>

<script lang="ts">
import type { QTableProps } from "quasar";
import { ref } from "vue";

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
    time: "Fr,11:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 2,
    name: "Didactics of Media",
    time: "Tu,11:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 3,
    name: "Mathematics 1",
    time: "Fr,12:00-11:30",
    program: "MedienInformatik",
  },
  {
    id: 4,
    name: "Web Application",
    time: "Fr,11:00-11:30",
    program: "MedienInformatik",
  },
];

const onEdit = (row: any) => {
  console.log(row);
};

export default {
  name: "MyCourses",
  components: {},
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
