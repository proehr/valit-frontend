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
          <div>
            <div v-for="(input, index) in registerInputs" :key="index">
              <div
                v-if="Array.isArray(input)"
                class="row justify-between q-gutter-lg"
              >
                <q-input
                  v-for="inpt in input"
                  outlined
                  dense
                  :label="$t(inpt.label)"
                  type="text"
                  class="col q-mb-lg"
                  v-model="inpt.answer"
                  :error="inpt.isError"
                />
              </div>
              <div v-else>
                <div v-if="input.isPassword">
                  <q-input
                    outlined
                    dense
                    :label="$t(input.label)"
                    type="password"
                    class="q-mb-lg"
                    v-model="input.answer"
                    :error="input.isError"
                    :error-message="input.errorMessage"
                  />
                  <q-input
                    outlined
                    dense
                    :label="$t('passwordRepeat')"
                    type="password"
                    class="q-mb-lg"
                    v-model="passwordRepeat.answer"
                    :error="passwordRepeat.isError"
                    :error-message="passwordRepeat.errorMessage"
                  />
                </div>
                <q-input
                  v-else
                  outlined
                  dense
                  :label="$t(input.label)"
                  type="text"
                  class="q-mb-lg"
                  v-model="input.answer"
                  :error="input.isError"
                />
              </div>
            </div>
          </div>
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
import { RegisterInput } from "./models";
import { useQuasar } from "quasar";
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
    const registerInputs: (RegisterInput | RegisterInput[])[] = [
      {
        type: "input",
        isPassword: false,
        label: "title",
        answer: null,
        isError: false,
        required: false,
      },
      [
        {
          type: "input",
          isPassword: false,
          label: "firstName",
          answer: null,
          isError: false,
          required: true,
        },
        {
          type: "input",
          isPassword: false,
          label: "lastName",
          answer: null,
          isError: false,
          required: true,
        },
      ],
      {
        type: "input",
        isPassword: false,
        label: "email",
        answer: null,
        isError: false,
        required: true,
      },
      {
        type: "input",
        isPassword: true,
        label: "password",
        answer: null,
        isError: false,
        errorMessage: undefined,
        required: true,
      },
    ];

    const passwordRepeat: RegisterInput = {
      type: "input",
      isPassword: true,
      label: "passwordRepeat",
      answer: null,
      isError: false,
      errorMessage: undefined,
      required: true,
    };

    return {
      isLoading: false,
      registerInputs,
      passwordRepeat,
    };
  },

  methods: {
    register: async function () {
      console.log("register:", {
        registerInputs: this.registerInputs,
      });

      // let isFormError = false;
      // this.registerInputs.map((input) => {
      //   if (!Array.isArray(input)) {
      //     if (!input.required) return;
      //     if (input.label === "password") {
      //       const validation = this.validatePassword(
      //         input.answer ?? "",
      //         this.passwordRepeat.answer ?? ""
      //       );

      //       input.isError = validation.isError;
      //       this.passwordRepeat.isError = input.isError;

      //       input.errorMessage = validation.message;
      //       this.passwordRepeat.errorMessage = input.errorMessage;

      //       if (input.isError) {
      //         isFormError = true;
      //       }
      //       return;
      //     }
      //     input.isError = this.validateIsEmpty(input.answer ?? "");
      //     if (input.isError) isFormError = true;
      //   } else {
      //     // check if first name & last name is empty
      //     input.map((inpt) => {
      //       inpt.isError = this.validateIsEmpty(inpt.answer ?? "");
      //       if (inpt.isError) isFormError = true;
      //     });
      //   }
      // });
      // if (isFormError) return;

      // this.isLoading = true;
      // this.isError = false;
      // const response = await fetch("http://localhost:8080/api/auth/signin", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({
      //     username: this.email,
      //     password: this.password,
      //   }),
      // });
      // console.log(response);
      // this.isLoading = false;
      // if (!response.ok) {
      //   console.log("error");
        this.nf.notify({
          type: "negative",
          message: this.$t("errorInternalServer"),
        });
      //   return;
      // }
      // const data = await response.json();
      // this.store.setUser(data);
      // this.$router.push("/dashboard/overview");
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
