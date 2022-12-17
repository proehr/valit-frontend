<template>
  <q-layout view="lHh LpR lFf">
    <SideNav />
    <q-page-container>
      <q-input outlined v-model="fName" placeholder="First name" />
      <q-input outlined v-model="lName" placeholder="Last name" />
      <q-input outlined v-model="email" placeholder="Email" />
      <q-input outlined v-model="pass" placeholder="Passsword" />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import SideNav from "../components/SideNav.vue";

export default {
  name: "sideNav",
  components: { SideNav },
  data () {
    return {
      fName: "Thomas",
      lName: "Jung",
      pass: "",
      email: "thomas@email.com"
    }
  }
}
</script>

<style scoped>

</style>