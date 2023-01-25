<template>
  <div class="register-screen flex row items-center justify-center">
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
      <div class="register-form-wrapper">
        <q-icon
          name="img:src/assets/logo/brand_b.png"
          alt="logo_black.svg"
          size="xl"
        />
        <h1 class="q-mt-lg text-bold">{{ $t("registerSignUp") }}</h1>
        <form class="register-form q-pt-md column q-gutter-y-lg">
          <!-- title -->
          <q-input
            outlined
            dense
            type="text"
            v-model="title"
            :label="$t('title')"
            :autofocus="true"
          />
          <div class="row q-gutter-lg">
            <!-- firstName -->
            <q-input
              outlined
              dense
              type="text"
              class="col"
              :label="$t('firstName')"
              v-model="firstName"
              :error="v$.firstName.$error"
              :error-message="
                v$.firstName.$error ? v$.firstName.$errors[0].$message : ''
              "
            />
            <!-- lastName -->
            <q-input
              outlined
              dense
              type="text"
              class="col"
              :label="$t('lastName')"
              v-model="lastName"
              :error="v$.lastName.$error"
              :error-message="
                v$.lastName.$error ? v$.lastName.$errors[0].$message : ''
              "
            />
          </div>
          <!-- email -->
          <q-input
            outlined
            dense
            type="text"
            :label="$t('email')"
            v-model="email"
            :error="v$.email.$error"
            :error-message="v$.email.$error ? v$.email.$errors[0].$message : ''"
          />
          <!-- password -->
          <q-input
            outlined
            dense
            type="password"
            :label="$t('password')"
            v-model="password"
            :error="v$.password.$error"
            :error-message="
              v$.password.$error ? v$.password.$errors[0].$message : ''
            "
          />
          <!-- passwordRepeat -->
          <q-input
            outlined
            dense
            type="password"
            :label="$t('passwordRepeat')"
            v-model="passwordRepeat"
            :error="v$.passwordRepeat.$error"
            :error-message="
              v$.passwordRepeat.$error
                ? v$.passwordRepeat.$errors[0].$message
                : ''
            "
          />
          <q-btn
            no-caps
            color="primary"
            :label="$t('register')"
            :loading="isLoading"
            @submit.prevent="register"
            @click="register"
          />
        </form>
        <div class="q-mt-lg q-mx-auto flex justify-center">
          {{ $t("registerSignIn") }}&nbsp;
          <span class="text-weight-bold cursor-pointer" @click="signIn">
            {{ $t("registerSignInClick") }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useUserStore } from "../stores/user";
import { useQuasar } from "quasar";
import useValidate from "@vuelidate/core";
import {
  required,
  minLength,
  email,
  sameAs,
  helpers,
} from "@vuelidate/validators";
import { User, USER_TYPE } from "./models";
import { useFetch } from "src/hooks/useFetch";

export default {
  name: "register",
  components: {},
  setup() {
    const store = useUserStore();
    const nf = useQuasar();
    return {
      store,
      nf,
    };
  },
  data() {
    const title: string | null = null;
    const firstName: string | null = null;
    const lastName: string | null = null;
    const email: string | null = null;
    const password: string | null = null;
    const passwordRepeat: string | null = null;

    return {
      v$: useValidate(),
      isLoading: false,
      title,
      firstName,
      lastName,
      email,
      password,
      passwordRepeat,
    };
  },
  validations() {
    return {
      firstName: {
        required: helpers.withMessage(this.$t("formErrorRequired"), required),
      },
      lastName: {
        required: helpers.withMessage(this.$t("formErrorRequired"), required),
      },
      email: {
        required: helpers.withMessage(this.$t("formErrorRequired"), required),
        email: helpers.withMessage(this.$t("formErrorEmail"), email),
      },
      password: {
        required: helpers.withMessage(this.$t("formErrorRequired"), required),
        minLength: helpers.withMessage(
          this.$t("formErrorMinLength"),
          minLength(6)
        ),
        sameAsPassword: helpers.withMessage(
          this.$t("formErrorPasswordMatch"),
          sameAs(this.passwordRepeat)
        ),
      },
      passwordRepeat: {
        required: helpers.withMessage(this.$t("formErrorRequired"), required),
        minLength: helpers.withMessage(
          this.$t("formErrorMinLength"),
          minLength(6)
        ),
        sameAsPassword: helpers.withMessage(
          this.$t("formErrorPasswordMatch"),
          sameAs(this.password)
        ),
      },
    };
  },

  methods: {
    register: async function () {
      this.v$.$validate();
      if (this.v$.$error) return;

      this.isLoading = true;
      const { isError: isRegisterError, errorMessage: registerErrorMessage } =
        await useFetch<User>("http://localhost:8080/api/auth/full-register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: this.title,
            firstName: this.firstName,
            lastName: this.lastName,
            username: this.email,
            password: this.password,
            accountType: USER_TYPE.LECTURER,
          }),
        });

      if (isRegisterError.value) {
        this.isLoading = false;
        this.nf.notify({
          type: "negative",
          message: this.$t(registerErrorMessage.value ?? "errorUnknown"),
        });
        return;
      }

      const {
        data,
        isError: isLoginError,
        errorMessage: loginErrorMessage,
      } = await useFetch<User>(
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

      this.isLoading = false;
      if (isLoginError.value) {
        this.nf.notify({
          type: "negative",
          message: this.$t(loginErrorMessage.value ?? "errorUnknown"),
        });
        return;
      }

      this.store.setUser(data.value as User);
      console.log(this.store.user);
      this.$router.push("/dashboard/overview");
    },
    validateIsEmpty: function (answer: string): boolean {
      if (answer.trim().length <= 0) return true;
      return false;
    },
    validatePassword: function (password: string, passwordRepeat: string) {
      if (password.trim().length < 8)
        return {
          message: "Password has to be at least 8 characters long",
          isError: true,
        };
      if (password !== passwordRepeat)
        return {
          message: "Passwords do not match",
          isError: true,
        };
      return {
        message: undefined,
        isError: false,
      };
    },
    signIn: function () {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped lang="scss">
h1 {
  font-size: 2.3rem;
}

.register-screen {
  height: 100vh;
  .login-image {
    border-radius: 40px;
  }
}

.register-form-wrapper {
  width: 60%;
  margin-inline: auto;
}
</style>
