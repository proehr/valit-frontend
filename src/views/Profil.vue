<template>
  <HeaderLayout title="Profil" />

  <q-layout view="lHh LpR lFf">
    <!-- <SideNav /> -->
    <q-page-container>
      <q-form @submit="onSubmit">
        <div class="row items-end">
          <div class="column col-4">
            <div class="q-my-md text-subtitle1">Your Data</div>
            <div class="col q-pb-md">
              <q-input
                standout
                dense
                input-class="text-black"
                bg-color="white"
                v-model="title"
                label="Title"
              />
            </div>
            <div class="col row q-pb-md justify-evenly">
              <q-input
                standout
                dense
                input-class="text-black"
                bg-color="white"
                class="col q-pr-md"
                v-model="fName"
                label="First name"
              />
              <q-input
                standout
                dense
                input-class="text-black"
                bg-color="white"
                class="col"
                v-model="lName"
                label="Last name"
              />
            </div>

            <div class="col q-pb-md">
              <q-input
                standout
                dense
                input-class="text-black"
                bg-color="white"
                v-model="email"
                label="Email"
              />
            </div>
            <div class="col">
              <q-input
                standout
                dense
                input-class="text-black"
                :type="isPwd ? 'password' : 'text'"
                bg-color="white"
                v-model="pass"
                label="Password"
              >
                <template v-slot:append>
                  <q-icon
                    color="grey-3"
                    :name="isPwd ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer"
                    @click="isPwd = !isPwd"
                  />
                </template>
              </q-input>
            </div>
          </div>

          <div class="column col-3 offset-md-1 q-ml-sm">
            <div class="col self-center">
              <q-btn round>
                <q-avatar size="140px">
                  <img :src="profilImage" />
                </q-avatar>
              </q-btn>
            </div>
            <div class="col self-center file q-pt-md row">
              <q-file
                v-model="image"
                label="Edit"
                accept="image/*"
                @rejected="onRejected"
                bg-color="white"
                standout
                class="q-pr-md"
                input-class="text-black"
                style="width: 100px"
                @update:model-value="updateFile()"
              />
              <q-btn
                :class="{ disabled: !image }"
                no-caps
                color="primary"
                label="Delete"
                @click="deleteImage"
              />
            </div>
          </div>
        </div>
        <div class="q-pt-md">
          <q-btn label="Save" no-caps type="submit" color="primary" />
        </div>
      </q-form>
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
// import SideNav from "../components/SideNav.vue";
import SecondaryButton from "../components/utils/SecondaryButton.vue";
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import { ref } from "vue";
export default {
  components: { HeaderLayout, SecondaryButton },
  name: "myProfil",
  // components: { SideNav },
  data() {
    return {
      profilImage: ref(""),
      image: ref(null),
      title: "Prof.",
      fName: "Thomas",
      lName: "Jung",
      pass: "",
      isPwd: true,
      email: "thomas@email.com",
    };
  },
  methods: {
    onSubmit: function (evt: { target: any }) {
      console.log(evt.target);
      let data = [];
      for (let i = 0; i <= 6; i++) {
        if (evt.target[i].value) data.push(evt.target[i].value);
      }
    },
    updateFile: function () {
      if (this.image) this.profilImage = URL.createObjectURL(this.image);
    },
    onRejected: function () {},
    deleteImage: function () {
      this.profilImage = "";
      this.image = null;
    },
  },
};
</script>

<style scoped></style>
