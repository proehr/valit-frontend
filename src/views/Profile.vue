<template>
  <HeaderLayout :title="$t('profileProfile')" />
  <q-form
    @submit="onSubmit"
    greedy
    ref="profileForm"
    autocorrect="off"
    autocapitalize="off"
    autocomplete="off"
    spellcheck="false"
  >
    <div class="row items-end q-gutter-y-xl">
      <div class="column col-xs-12 col-sm-6">
        <div class="q-mb-md text-subtitle1">{{ $t('profileData') }}</div>
        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            :label="$t('profileTitle')"
            v-model="title"
          />
        </div>
        <div class="col row q-pb-md justify-evenly">
          <q-input
            outlined
            dense
            bg-color="white"
            class="col q-pr-md"
            :label="$t('profileFirstName')"
            v-model="fName"
          />
          <q-input
            outlined
            dense
            bg-color="white"
            class="col"
            :label="$t('profileLastName')"
            v-model="lName"
          />
        </div>

        <div class="col q-pb-md">
          <q-input
            outlined
            dense
            bg-color="white"
            :label="$t('profileEmail')"
            v-model="email"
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
        <div class="col">
          <q-select
            v-model="locale"
            :options="localeOptions"
            label="Language"
            dense
            outlined
            bg-color="white"
            emit-value
            map-options
            options-dense
            style="min-width: 150px"
          />
        </div>
      </div>

      <div
        class="column col-xs-12 col-sm"
        :class="{ 'order-first': $q.screen.lt.sm }"
      >
        <div class="col self-center">
          <q-avatar class="profile-image" v-if="profilImage" size="180px">
            <img :src="profilImage" />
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
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";

export default {
  components: { HeaderLayout, SecondaryButton },
  name: "myProfil",

  setup() {
    const { locale } = useI18n({ useScope: "global" });
    return {
      locale,
      localeOptions: [
        { value: "en-US", label: "English" },
        { value: "de", label: "German" },
      ],
    };
  },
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
    },
    onSubmit: function (evt: { target: any }) {
      console.log(evt.target);

      watch(this.locale, (val) => {
          import(
            /* @vite-ignore */
            "quasar/lang/" + val
          ).then((lang) => {
            this.$q.lang.set(lang.default);
          });
          });

      let data = [];
      for (let i = 0; i <= 5; i++) {
        if (evt.target[i].value) data.push(evt.target[i].value);
      }
      console.log(data);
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

<style scoped lang="scss">
.profile-image {
  border: 1px solid $grey-3;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
