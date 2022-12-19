<script setup lang="ts">
import type { QTableProps } from "quasar";

const columns: QTableProps["columns"] = [
  {
    name: "name",
    label: "Name",
    field: "name",
    align: "left",
    headerStyle: "font-weight: bold",
  },
  {
    name: "time",
    label: "Time",
    field: "time",
    align: "left",
    headerStyle: "font-weight: bold",
  },
  {
    name: "rating",
    label: "Rating",
    field: "rating",
    align: "left",
    headerStyle: "font-weight: bold",
  },
];

const rows: QTableProps["rows"] = [
  {
    name: "Business and Social Aspects of Computing",
    time: "Fr, 11:00-11:30",
    rating: 10,
  },
  {
    name: "Didactics of Media",
    time: "Mo, 14:15-15:45",
    rating: -30,
  },
  {
    name: "Human Computer Interaction",
    time: "Tu, 09:00-12:30",
    rating: -15,
  },
];
</script>

<template>
  <div class="q-pa-md q-mx-auto">
    <div class="text-subtitle1">Last Courses</div>
    <q-table
      row-key="name"
      :rows="rows"
      :columns="columns"
      :hide-pagination="true"
    >
      <template v-slot:body-cell-rating="props">
        <q-td :props="props">
          <q-icon
            size="lg"
            style="vertical-align: middle"
            :name="
              props.row.rating > 0 ? 'r_arrow_drop_up' : 'r_arrow_drop_down'
            "
            :color="props.row.rating > 0 ? 'green' : 'red'"
          >
          </q-icon>
          {{
            props.row.rating > 0
              ? `+${props.row.rating}%`
              : `${props.row.rating}%`
          }}
        </q-td>
      </template>
    </q-table>
  </div>
</template>
