<template>
  <div class="login-screen flex row items-center justify-center">
    <div class="col-6">
      <div class="login-form-wrapper">
        <img src="../assets/logo_black.svg" alt="logo_black.svg" />
        <h2>Sign in to your Account</h2>
        <form class="login-form">
          <q-input
            outlined
            label="Email"
            type="text"
            id="username"
            class="q-mb-md"
            v-model="email"
            :autofocus="true"
          />
          <q-input
            outlined
            label="Password"
            type="password"
            id="password"
            class="q-mb-md"
            v-model="password"
          />
          <div class="q-my-lg">
            <q-checkbox dense label="Remeber me" v-model="remeberMe" />
          </div>
          <q-btn
            no-caps
            width="100%"
            label="Login"
            @submit.prevent="login"
            class="bg-blue text-white full-width"
            @click="login"
          />
          <!--collusion?! no e.preventDefault  in fuction-->
        </form>
        <p class="q-my-lg q-mx-auto">
          Don't have an account?
          <span class="text-weight-bold cursor-pointer" @click="signUp">
            Sign up here
          </span>
        </p>
      </div>
    </div>
    <div
      v-if="$q.screen.gt.sm"
      class="right-half col-6 bg-primary full-height flex items-center justify-center"
    >
      <img class="logo" src="../assets/logo-full.svg" alt="logo-full.svg" />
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
      // event.preventDefault();
      console.log("login:", this.email, this.password, this.remeberMe);
    },
    signUp: function () {
      console.log("signUp");
    },
  },
};
</script>

<style scoped lang="scss">
.login-screen {
  height: 100vh;
  .login-form-wrapper {
    width: 60%;
    margin-inline: auto;
    .right-half {
      background-color: #8a8a8a;
      .logo {
        min-width: 80%;
        object-fit: contain;
      }
    }
  }
}
</style>
