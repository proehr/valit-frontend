<template>
  <q-card>
    <q-card-section class="row justify-between">
      <div>
        <div class="text-subtitle2">Student Attendance</div>
        <h1 class="attendance-percentage q-ma-none">90%</h1>
      </div>
      <div
        class="attendance-icon q-pa-md bg-indigo-1 rounded-borders flex items-center justify-center"
      >
        <q-icon name="r_group" size="lg" color="primary" />
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none text-grey-6">
      of the registered students attended the course Media Programming regularly
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
export default {};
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
