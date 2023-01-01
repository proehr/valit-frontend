<template>
  <HeaderLayout title="Profil" />

  <q-layout view="lHh LpR lFf">
    <!-- <SideNav /> -->
    <q-page-container>
      <q-form @submit="onSubmit">
        <div class="row items-end">
          <div class="column col">
            <div class="col row q-pb-md">
              <q-input
                outlined
                dense
                bg-color="white"
                class="col"
                v-model="fName"
                label="First name"
              />
              <q-input
                outlined
                dense
                bg-color="white"
                class="col offset-md-1"
                v-model="lName"
                label="Last name"
              />
            </div>

            <div class="col q-pb-md">
              <q-input
                outlined
                dense
                bg-color="white"
                v-model="email"
                label="Email"
              />
            </div>
            <div class="col">
              <q-input
                outlined
                dense
                bg-color="white"
                v-model="pass"
                label="Password"
              />
            </div>
          </div>

          <div class="column col offset-md-1">
            <div class="col">
              <q-btn round>
                <q-avatar size="167px">
                  <img :src="profilImage" />
                </q-avatar>
              </q-btn>
            </div>
            <div class="col-2">
              <q-file
                v-model="image"
                label="Edit"
                bg-color="white"
                outlined
                style="width: 100px"
                @update:model-value="updateFile()"
              />
            </div>
          </div>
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
