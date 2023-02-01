<template>
  {{ user }}
  <HeaderLayout :title="$t('profileProfile')" />
  <q-form
    @submit="update"
    greedy
    ref="profileForm"
    autocorrect="off"
    autocapitalize="off"
    autocomplete="off"
    spellcheck="false"
  >
    <div class="row items-end q-gutter-y-xl">
      <div class="column col-xs-12 col-sm-6">
        <div class="q-mb-md text-subtitle1">{{ $t("profileData") }}</div>
        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            :label="$t('profileTitle')"
            v-model="user.title"
          />
        </div>
        <div class="col row q-pb-md justify-evenly">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col q-pr-md"
            :label="$t('profileFirstName')"
            v-model="user.firstName"
          />
          <q-input
            outlined
            dense
            bg-color="white"
            class="col"
            :label="$t('profileLastName')"
            v-model="user.lastName"
          />
        </div>

        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            :label="$t('profileEmail')"
            v-model="user.username"
          />
        </div>
        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            :label="$t('profilePassword')"
            :type="isPwd ? 'password' : 'text'"
            v-model="password"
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
          <q-avatar class="profile-image" v-if="user.picture" size="180px">
            <img :src="user.picture" />
          </q-avatar>
          <q-avatar
            v-else
            icon="person"
            size="180px"
            color="grey-3"
            text-color="grey-7"
            class="profile-image"
          />
        </div>
        <div class="q-file col self-center file q-pt-md row q-gutter-x-sm">
          <q-file
            class="hidden"
            :label="$t('profileEdit')"
            accept="image/*"
            v-model="image"
            @rejected="onRejected"
            @update:model-value="updateFile()"
          />
          <SecondaryButton :label="$t('profileEdit')" @click="triggerQFile" />
          <q-btn
            no-caps
            color="primary"
            :label="$t('profileRemove')"
            :class="{ disabled: !image }"
            @click="deleteImage"
          />
        </div>
      </div>
    </div>
    <div class="q-pt-md">
      <q-btn :label="$t('profileSave')" no-caps type="submit" color="primary" />
    </div>
  </q-form>
</template>

<script lang="ts">
import SecondaryButton from "../components/utils/SecondaryButton.vue";
import HeaderLayout from "../components/layout/HeaderLayout.vue";
import { useUserStore } from "src/stores/user";
import { User } from "../models/user";
import { useFetch } from "src/hooks/useFetch";
import { useQuasar } from "quasar";
import { ref } from "vue";

export default {
  components: { HeaderLayout, SecondaryButton },
  name: "myProfil",

  data() {
    return {
      store: useUserStore(),
      nf: useQuasar(),
      userModel: {} as User,
      profilImage: ref(""),
      image: ref(null),
      isLoading: false,
      password: "",
      isPwd: true,
      email: "thomas@email.com",
    };
  },
  created() {
    if (this.store.user) {
      this.userModel = this.store.user;
      return;
    }

    const userStringFromLocalStorage: string | null =
      localStorage.getItem("user");
    if (userStringFromLocalStorage) {
      this.userModel = JSON.parse(userStringFromLocalStorage);
      return;
    }
    return this.userModel;
  },
  computed: {
    user: function () {
      if (this.store.user) {
        this.userModel = this.store.user;
      }
      return this.userModel;
    },
  },
  methods: {
    update: async function (evt: { target: any }) {
      this.isLoading = true;
      debugger;
      const { isError: isRegisterError, errorMessage: updateErrormessage } =
        await useFetch<User>("http://localhost:8080/api/lecturer", {
          method: "POST",
          mode: "no_cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: this.user.title,
            firstName: this.user.firstName,
            lastName: this.user.lastName,
            username: this.user.username,
            password: this.password,
            picture: this.user.picture,
          }),
        });

      if (isRegisterError.value) {
        this.isLoading = false;

        // store.setUser(data.value as User);
        // console.log(store.user);
        return;
      }
    },
    triggerQFile: function () {
      var filePickerelement = document.getElementsByClassName(
        "q-file"
      )[1] as HTMLElement;
      filePickerelement.click();
    },
    onSubmit: function (evt: { target: any }) {
      console.log(evt.target);
      let data = [];
      for (let i = 0; i <= 5; i++) {
        if (evt.target[i].value) data.push(evt.target[i].value);
      }
      console.log(data);
    },
    updateFile: function () {
      if (this.image) this.user.picture = URL.createObjectURL(this.image);
    },
    onRejected: function () {},
    deleteImage: function () {
      this.profilImage = "";
      this.image = null;
    },
  },
};
</script>

<style scoped lang="scss">
.profile-image {
  border: 1px solid $grey-3;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
