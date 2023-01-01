<template>
  <HeaderLayout title="Profil" />

  <q-layout view="lHh LpR lFf">
    <!-- <SideNav /> -->
    <q-page-container>
      <q-form class="q-pa-md" @submit="onSubmit">
        <div class="row">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col-4"
            v-model="fName"
            label="First name"
          />
          <q-input
            outlined
            dense
            bg-color="white"
            class="col-4"
            v-model="lName"
            label="Last name"
          />
        </div>
        <div class="row">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col-8"
            v-model="email"
            label="Email"
          />
        </div>
        <div class="row">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col-8"
            v-model="email"
            label="Email"
          />
        </div>
        <div class="row">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col-8"
            v-model="pass"
            label="Passsword"
          />
        </div>
        <div class="row">
          <q-btn round>
            <q-avatar size="160px">
              <img :src="profilImage" />
            </q-avatar>
          </q-btn>
          <q-file
            v-model="image"
            label="Edit"
            bg-color="white"
            outlined
            style="max-width: 150px"
            @update:model-value="updateFile()"
          />
        </div>
      </q-form>
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
// import SideNav from "../components/SideNav.vue";
import HeaderLayout from "../components/layout/HeaderLayout.vue";
export default {
  components: { HeaderLayout },
  name: "myProfil",
  // components: { SideNav },
  data() {
    return {
      profilImage: "https://cdn.quasar.dev/logo-v2/svg/logo.svg",
      image: [],
      fName: "Thomas",
      lName: "Jung",
      pass: "",
      email: "thomas@email.com",
    };
  },
  methods: {
    onSubmit: function () {},
    updateFile: function () {
      console.log("xx");
      // imageUrl.value = URL.createObjectURL(image.value);
    },
  },
};
</script>

<style scoped></style>
