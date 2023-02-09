<template>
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
            v-model="userModel.title"
          />
        </div>
        <div class="col row q-pb-md justify-evenly">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col q-pr-md"
            :label="$t('profileFirstName')"
            v-model="userModel.firstName"
          />
          <q-input
            outlined
            dense
            bg-color="white"
            class="col"
            :label="$t('profileLastName')"
            v-model="userModel.lastName"
          />
        </div>

        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            readonly
            :label="$t('profileEmail')"
            v-model="userModel.username"
          />
        </div>
        <!-- <div class="col">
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
        </div> -->
      </div>

      <div
        class="column col-xs-12 col-sm"
        :class="{ 'order-first': $q.screen.lt.sm }"
      >
        <div class="col self-center">
          <q-avatar
            class="profile-image"
            v-if="imageByteArr && !image"
            size="180px"
          >
            <img :src="`data:image/png;base64,${imageByteArr}`" />
          </q-avatar>
          <q-avatar
            v-else-if="!image"
            icon="person"
            size="180px"
            color="grey-3"
            text-color="grey-7"
            class="profile-image"
          />
          <q-avatar class="profile-image" v-else-if="image" size="180px">
            <img :src="uploadedPic" />
          </q-avatar>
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
            :class="{ disabled: !imageByteArr }"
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
import { DataFile } from "../models/dataFile";
import { useFetch } from "src/hooks/useFetch";
import { useQuasar } from "quasar";
import { ref } from "vue";
import axios from "axios";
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
      uploadedPic: "",
      isLoading: false,
      // password: "",
      avatar: "",
      isPwd: true,
      token: "",
      deleted: false,
      imageByteArr: "",
      imageFormData: {} as FormData,
    };
  },
  async mounted() {
    // if (this.store.user) {
    //   this.userModel = this.store.user;
    // }
    // return this.userModel;

    if (!this.store.user) {
      return;
    }
    this.token = `Bearer ${this.store.user.token}`;
    // this.userModel = data.value as User;
    const url = `http://localhost:8080/api/profile`;
    const { data, isError, errorMessage } = await useFetch<User>(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: this.token,
      },
    });
    this.userModel = data.value as User;
    if (isError.value) {
      console.log(errorMessage.value);
      return;
    }
    const config = {
      url: "http://localhost:8080/images/",
      method: "GET",
      headers: {
        Authorization: this.token,
      },
    };
    axios
      .request(config)
      .then((response: { data: string }) => {
        console.log(response.data);
        if (response.data) this.imageByteArr = response.data.image;
      })
      .catch((error: { message: any }) => {
        this.$q.notify({
          message: error.message,
        });
      });
  },

  methods: {
    update: async function (evt: { target: any }) {
      if (!this.store.user) {
        return;
      }
      const token = `Bearer ${this.store.user.token}`;
      this.isLoading = true;
      const { isError: isUpdateError, errorMessage: updateErrormessage } =
        await useFetch<User>("http://localhost:8080/api/lecturer", {
          method: "POST",
          // mode: "no_cors",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            title: this.userModel.title,
            firstName: this.userModel.firstName,
            lastName: this.userModel.lastName,
            username: this.userModel.username,
            // password: this.password,
          }),
        });
      if (this.deleted) {
        const {
          isError: isUpdateProfilError,
          errorMessage: updateProfilErrormessage,
        } = await useFetch<DataFile>("http://localhost:8080/images/", {
          method: "DELETE",
          // mode: "no_cors",
          headers: {
            Authorization: token,
          },
        });

        if (isUpdateError.value) {
          this.isLoading = false;

          // store.setUser(data.value as User);
          // console.log(store.user);
          return;
        }
      } else {
        const {
          isError: isUpdateProfilError,
          errorMessage: updateProfilErrormessage,
        } = await useFetch<DataFile>("http://localhost:8080/images/", {
          method: "POST",
          // mode: "no_cors",
          headers: {
            Authorization: token,
          },
          body: this.imageFormData,
        });

        if (isUpdateError.value) {
          this.isLoading = false;

          // store.setUser(data.value as User);
          // console.log(store.user);
          return;
        }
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
      console.log(this.image);
      this.imageFormData = new FormData();
      if (this.image) {
        this.deleted = false;
        this.imageFormData.append("image", this.image);
        this.uploadedPic = URL.createObjectURL(this.image);
      }
    },
    onRejected: function () {},
    deleteImage: function () {
      this.image = null;
      this.imageByteArr = "";
      this.deleted = true;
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
