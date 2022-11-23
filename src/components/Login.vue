<script setup lang="ts">
import { QInput, QBtn, QCheckbox } from "quasar";
import { ref, type Ref } from "vue";

const username: Ref<string> = ref("");
const password: Ref<string> = ref("");
const remeberMe: Ref<boolean> = ref(false);

const login = (): void => {
  console.log("login:", username.value, password.value, remeberMe.value);
};
</script>

<template>
  <div class="Login-Screen">
    <div class="Login-Form">
      <div class="Login-Form-Input">
        <q-input
          type="text"
          id="username"
          v-model="username"
          outlined
          label="Username"
          :autofocus="true"
        />
      </div>

      <div class="Login-Form-Input">
        <q-input
          type="password"
          id="password"
          v-model="password"
          outlined
          label="Password"
        />
      </div>

      <div class="Login-Form-Submit">
        <q-checkbox v-model="remeberMe" label="Remeber me" />
      </div>

      <div class="Login-Form-Submit">
        <q-btn label="Login" @click="login" />
      </div>
    </div>

    <div class="Logo">
      <img src="../assets/placeholder.png" alt="Placeholder logo" />
    </div>
  </div>
</template>

<style scoped>
.Login-Screen {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr min-content;
  height: 100vh;
  align-items: center;
  justify-items: center;
}

.Login-Form {
  background-color: #f5f5f5;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.Login-Form-Input {
  margin-bottom: 1rem;
}

.Login-Form-Input input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
}

.Login-Form-Submit button {
  background-color: #f5f5f5;
  border: 1px solid #000;
  border-radius: 0.25rem;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  cursor: pointer;
}

.Logo {
  background-color: #f5f5f5;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.Logo img {
  max-width: 100%;
  object-fit: contain;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 1.15rem;
}
</style>
