<script setup lang="ts">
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
</script>

<template>
  <div class="Login-Screen">
    <div class="Left-Half">
      <div class="Login-Form-Wrapper">
        <img src="../assets/logo_black.svg" alt="logo_black.svg" />
        <h2>Sign in to your Account</h2>
        <form class="Login-Form">
          <q-input
            class="q-mb-md"
            type="text"
            id="username"
            v-model="email"
            outlined
            label="Email"
            :autofocus="true"
          />

          <q-input
            class="q-mb-md"
            type="password"
            id="password"
            v-model="password"
            outlined
            label="Password"
          />

          <div class="q-my-lg">
            <q-checkbox
              v-model="remeberMe"
              dense
              label="Remeber me"
              color="secondary"
            />
          </div>

          <q-btn
            class="bg-primary text-white full-width"
            label="Login"
            @click="login"
            type="submit"
            no-caps
            width="100%"
          />
        </form>

        <p class="q-my-lg q-mx.auto">
          Don't have an account?
          <span
            class="text-weight-bold cursor-pointer q-hoverable"
            @click="signUp"
            >Sign up here</span
          >
        </p>
      </div>
    </div>

    <div class="Right-Half bg-grey-10">
      <img class="Logo" src="../assets/logo-full.svg" alt="logo-full.svg" />
    </div>
  </div>
</template>

<style scoped>
.Login-Screen {
  display: flex;
  height: 100vh;
  align-items: center;
  justify-items: center;
}

.Left-Half,
.Right-Half {
  flex: 1;
}

.Login-Form-Wrapper {
  width: 60%;
  margin-inline: auto;
}

.Right-Half {
  flex: 1;
  background-color: #8a8a8a;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.Logo {
  min-width: 80%;
  object-fit: contain;
}
</style>
