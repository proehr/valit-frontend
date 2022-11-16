<script setup lang="ts">
import { ref } from "vue";

const username = ref("");
const password = ref("");

const login = () => {
  console.log("login:", username.value, password.value);
};
</script>

<template>
  <div class="Login-Screen">
    <div class="Login-Form">
      <div class="Login-Form-Input">
        <label for="username">Username</label>
        <input type="text" id="username" v-model="username" />
      </div>

      <div class="Login-Form-Input">
        <label for="password">Password</label>
        <input type="password" id="password" v-model="password" />
      </div>

      <div class="Login-Form-Submit">
        <button @click="login">Login</button>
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
