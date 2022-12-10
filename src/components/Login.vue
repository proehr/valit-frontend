<!-- <script setup lang="ts">
import { ref, type Ref } from "vue";

const email: Ref<string> = ref("");
const password: Ref<string> = ref("");
const remeberMe: Ref<boolean> = ref(false);

const login = (e: Event): void => {
  e.preventDefault();
  console.log("login:", email.value, password.value, remeberMe.value);
};

const signUp = () => {
  console.log("signUp");
};
</script> -->

<template>
  <div class="login-screen">
    <div class="left-half">
      <div class="login-form-wrapper">
        <img src="../assets/logo_black.svg" alt="logo_black.svg" />
        <h2>Sign in to your Account</h2>
        <form class="login-form">
          <q-input outlined label="Email" type="text" id="username" class="q-mb-md" v-model="email" :autofocus="true" />

          <q-input outlined label="Password" type="password" id="password" class="q-mb-md" v-model="password" />

          <div class="q-my-lg">
            <q-checkbox dense label="Remeber me" v-model="remeberMe" />
          </div>

          <q-btn no-caps width="100%" label="Login" type="button" class="bg-blue text-white full-width"
            @click="login" />
          <!-- changed type of submit to type=button, no e.preventDefault -->
        </form>

        <p class="q-my-lg q-mx-auto">
          Don't have an account?
          <span class="text-weight-bold cursor-pointer q-hoverable" @click="signUp">
            Sign up here
          </span>
        </p>
      </div>
    </div>

    <div v-if="$q.screen.gt.sm" class="right-half bg-primary">
      <img class="logo" src="../assets/logo-full.svg" alt="logo-full.svg" />
    </div>
  </div>
</template>


<script lang="ts">
export default {
  name: "login",
  components: {
  },
  data () {
    return {
      email: "",
      password: "",
      remeberMe: false
    }
  },

  methods: {
    login: function () {
      // event.preventDefault();
      console.log("login:", this.email, this.password, this.remeberMe);
    },
    signUp: function () {
      console.log("signUp");
    }
  }
}
</script>

<style scoped>
.login-screen {
  display: flex;
  height: 100vh;
  align-items: center;
  justify-items: center;
}

.left-half,
.right-half {
  flex: 1;
}

.login-form-wrapper {
  width: 60%;
  margin-inline: auto;
}

.right-half {
  flex: 1;
  background-color: #8a8a8a;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo {
  min-width: 80%;
  object-fit: contain;
}
</style>
