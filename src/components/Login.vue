<template>
  <div class="login-screen flex row items-center justify-center full-width">
    <div
      v-if="$q.screen.gt.xs"
      class="col-md-6 col-xs-4 full-height flex items-center justify-center"
    >
      <img
        class="login-image full-width full-height q-pa-sm"
        src="../assets/images/login-image.png"
      />
    </div>
    <div class="col full-height flex flex-center relative-position">
      <div class="login-form-wrapper">
        <q-icon
          name="img:src/assets/logo/brand_b.png"
          alt="logo_black.svg"
          size="xl"
        />
        <h1 class="q-mt-lg text-bold">{{ $t("loginSignIn") }}</h1>
        <form class="login-form q-pt-md column q-gutter-y-lg">
          <div>
            <q-input
              outlined
              dense
              :label="$t('email')"
              type="text"
              id="username"
              class="q-mb-lg"
              v-model="email"
              :autofocus="true"
              :error="isError"
              @keyup.enter="login"
            />
            <q-input
              outlined
              dense
              :label="$t('password')"
              type="password"
              id="password"
              v-model="password"
              :error="isError"
              @keyup.enter="login"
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
            :loading="isLoading"
            @submit.prevent="login"
            @click="login"
          />
          <!--collusion?! no e.preventDefault  in fuction-->
        </form>
        <div class="q-mt-lg q-mx-auto flex justify-center">
          {{ $t("loginSignUp") }}&nbsp;
          <span class="text-weight-bold cursor-pointer" @click="signUp">
            {{ $t("loginSignUpClick") }}
          </span>
        </div>
        <router-link
          to="/"
          style="text-decoration: none"
          class="absolute-bottom q-mb-lg flex flex-center text-weight-medium"
        >
          To students view
          <q-icon name="trending_flat" size="sm" class="q-ml-xs" />
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useQuasar } from "quasar";
import { useUserStore } from "../stores/user";
import { useFetch } from "../hooks/useFetch";
import { User } from "../models/user";
export default {
  name: "login",
  components: {},
  beforeMount() {
    const user = localStorage.getItem("user");
    if (!user) return;
    this.$router.push("/dashboard/overview");
  },
  setup() {
    const store = useUserStore();
    const nf = useQuasar();
    return {
      store,
      nf,
    };
  },
  data() {
    return {
      email: "",
      password: "",
      remeberMe: false,
      isLoading: false,
      isError: false,
    };
  },

  methods: {
    login: async function () {
      console.log("login:", this.email, this.password, this.remeberMe);

      this.isLoading = true;
      const { data, isLoading, isError, errorMessage } = await useFetch<User>(
        "http://localhost:8080/api/auth/signin-as-lecturer",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: this.email,
            password: this.password,
          }),
        }
      );

      this.isLoading = isLoading.value;
      this.isError = isError.value;
      if (isError.value) {
        this.nf.notify({
          type: "negative",
          message: this.$t(errorMessage.value!),
        });
        return;
      }

      if (this.remeberMe) {
        localStorage.setItem("user", JSON.stringify(data.value));
      }

      this.store.setUser(data.value as User);
      console.log(this.store.user);
      this.$router.push("/dashboard/overview");
    },
    signUp: function () {
      this.$router.push("/register");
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
