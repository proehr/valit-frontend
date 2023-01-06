<template>
  <HeaderLayout title="Profile" />
  <q-form
    @submit="onSubmit"
    greedy
    ref="userForm"
    autocorrect="off"
    autocapitalize="off"
    autocomplete="off"
    spellcheck="false"
  >
    <div class="row items-end q-gutter-y-xl">
      <div class="column col-xs-12 col-sm-6">
        <div class="q-my-md text-subtitle1">Your Data</div>
        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            v-model="title"
            label="Title"
          />
        </div>
        <div class="col row q-pb-md justify-evenly">
          <q-input
            outlined
            dense
            input-class="text-black"
            bg-color="white"
            class="col q-pr-md"
            v-model="fName"
            label="First name"
          />
          <q-input
            outlined
            dense
            class="col"
            v-model="lName"
            label="Last name"
          />
        </div>

        <div class="col q-pb-md">
          <q-input outlined dense v-model="email" label="Email" />
        </div>
        <div class="col">
          <q-input
            outlined
            dense
            :type="isPwd ? 'password' : 'text'"
            v-model="password"
            label="Password"
          >
            <template v-slot:append>
              <q-icon
                color="grey-4"
                :name="isPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd = !isPwd"
              />
            </template>
          </q-input>
        </div>
      </div>

      <div
        class="column col-xs-12 col-sm"
        :class="{ 'order-first': $q.screen.lt.sm }"
      >
        <div class="col self-center">
          <q-btn color="grey-3" outline round>
            <q-avatar size="180px">
              <img :src="profilImage" />
            </q-avatar>
          </q-btn>
        </div>
        <div class="q-file col self-center file q-pt-md row q-gutter-x-sm">
          <q-file
            v-model="image"
            label="Edit"
            accept="image/*"
            @rejected="onRejected"
            outlined
            class="q-pr-md q-file-op hidden"
            style="width: 100px"
            @update:model-value="updateFile()"
          />
          <SecondaryButton label="Edit" @click="triggerQFile" />
          <q-btn
            dense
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
</template>

<script lang="ts">
import SecondaryButton from "../components/utils/SecondaryButton.vue";
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import { ref } from "vue";
export default {
  components: { HeaderLayout, SecondaryButton },
  name: "myProfil",
  data() {
    return {
      profilImage: ref(""),
      image: ref(null),
      title: "Prof.",
      fName: "Thomas",
      lName: "Jung",
      password: "",
      isPwd: true,
      email: "thomas@email.com",
    };
  },
  methods: {
    triggerQFile: function () {
      var filePickerelement = document.getElementsByClassName(
        "q-file"
      )[1] as HTMLElement;
      filePickerelement.click();
      console.log("ev");
    },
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
