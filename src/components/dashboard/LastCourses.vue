<template>
  <div class="q-mx-auto">
    <div class="q-my-md text-subtitle1">{{ $t("lastcoursesLastcourses") }}</div>
    <q-table
      row-key="name"
      :rows="courses"
      :columns="columnsTable"
      :hide-pagination="true"
      @row-click="handleRowClick"
    />
  </div>
</template>

<script lang="ts">
import { QTableProps } from "quasar";
import { Course, formatCourseTime } from "src/models/course";

export default {
  props: {
    courses: {
      type: Array as () => Course[],
      required: true,
    },
  },
  computed: {
    columnsTable(): QTableProps["columns"] {
      return [
        {
          name: "name",
          label: "Name",
          align: "left",
          field: (row: Course) => row.name,
          sortable: true,
          headerStyle: "font-weight: 700",
          style: "width: 600px; font-weight: 600",
        },

        {
          name: "timeStart",
          label: "Time",
          align: "left",
          field: (row: Course) => row,
          format: (val: Course) => formatCourseTime(val, true),
          headerStyle: "font-weight: 700",
          style: "width: 360px; color: #4B5563",
        },
      ];
    },
  },
  methods: {
    handleRowClick(_evt: Event, row: { id: any }, _index: number) {
      this.$router.push(`/courses/${row.id}`);
    },
  },
};
</script>
