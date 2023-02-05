<template>
  <BackgroundLayout>
    <Login />
  </BackgroundLayout>
</template>

<script lang="ts">
import Login from "../../components/student/Login.vue";
import BackgroundLayout from "../../components/student/layout/BackgroundLayout.vue";

export default { components: { Login, BackgroundLayout } };
</script>
