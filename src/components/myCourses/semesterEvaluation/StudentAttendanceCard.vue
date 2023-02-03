<template>
  <q-card class="full-height">
    <q-card-section class="row justify-between no-wrap">
      <div>
        <div class="text-subtitle2">{{ $t("semesterStudentAttendance") }}</div>
        <h1 class="attendance-percentage q-ma-none">
          {{ attendance ? `${attendance}%` : "0" }}
        </h1>
      </div>
      <div
        class="attendance-icon q-pa-md bg-indigo-1 rounded-borders flex items-center justify-center"
      >
        <q-icon name="r_group" size="lg" color="primary" />
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none text-grey-6">
      {{ attendance ? $t("semesterStudentAttendanceText") : "" }}
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {
  props: {
    attendance: {
      type: Number,
      require: true,
    },
  },
};
</script>

<style scoped lang="scss">
.attendance-percentage {
  font-size: 2.3rem;
}
.attendance-icon {
  width: 72px;
  height: 72px;
}
</style>
