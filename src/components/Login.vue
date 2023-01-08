<template>
  <div class="login-screen flex row items-center justify-center">
    <div
      v-if="$q.screen.gt.xs"
      class="col-md-6 col-xs-4 full-height flex items-center justify-center"
    >
      <img
        class="login-image full-width full-height q-pa-sm"
        src="../assets/images/login-image.png"
      />
    </div>
    <div class="col">
      <div class="login-form-wrapper">
        <q-icon
          name="img:src/assets/logo/brand_b.png"
          alt="logo_black.svg"
          size="xl"
        />
        <h1 class="q-mt-lg text-bold">{{ $t("loginSignin") }}</h1>
        <form class="login-form q-pt-md column q-gutter-y-lg">
          <div>
            <q-input
              outlined
              dense
              :label="$t('loginEmail')"
              type="text"
              id="username"
              class="q-mb-lg"
              v-model="email"
              :autofocus="true"
            />
            <q-input
              outlined
              dense
              :label="$t('loginPassword')"
              type="password"
              id="password"
              v-model="password"
            />
          </div>
          <div class="q-py-sm">
            <q-checkbox
              dense
              color="secondary"
              :label="$t('loginRememberme')"
              v-model="remeberMe"
            />
          </div>
          <q-btn
            no-caps
            color="primary"
            label="Login"
            @submit.prevent="login"
            @click="login"
          />
          <!--collusion?! no e.preventDefault  in fuction-->
        </form>
        <div class="q-mt-lg q-mx-auto flex justify-center">
          {{ $t("loginSignup") }}&nbsp;
          <span class="text-weight-bold cursor-pointer" @click="signUp">
            {{ $t("loginSignupclick") }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "login",
  components: {},
  data() {
    return {
      email: "",
      password: "",
      remeberMe: false,
    };
  },

  methods: {
    login: function () {
      console.log("login:", this.email, this.password, this.remeberMe);
    },
    signUp: function () {
      console.log("signUp");
    },
  },
};
</script>

<style scoped lang="scss">
h1 {
  font-size: 2.3rem;
}

.login-screen {
  height: 100vh;
  .login-image {
    border-radius: 40px;
  }
}

.login-form-wrapper {
  width: 60%;
  margin-inline: auto;
}
</style>
