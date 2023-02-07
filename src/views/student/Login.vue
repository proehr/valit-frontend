<template>
  <BackgroundLayout>
    <Login />
  </BackgroundLayout>
</template>

<script lang="ts">
import axios from "axios";
import { useStudentStore } from "../../stores/student";
import Login from "../../components/student/Login.vue";
import BackgroundLayout from "../../components/student/layout/BackgroundLayout.vue";

export default {
  components: { Login, BackgroundLayout },
  setup() {
    const store = useStudentStore();
    return {
      store,
    };
  },
  methods: {
    loginStudent() {
      axios.get("https://api.ipify.org?format=json").then((response) => {
        const studentIP = response.data.ip;
        const data = {
          username: studentIP,
          password: "",
          accountType: "STUDENT",
        };

        axios
          .post("http://localhost:8080/api/auth/register", data)
          .catch((error) => {
            if (error.response.data.message === "errorEmailTaken")
              console.log("User already exists");
          })
          .finally(() => {
            const data = {
              username: studentIP,
              password: "",
            };
            axios
              .post("http://localhost:8080/api/auth/signin-as-student", data)
              .then((response) => {
                this.store.setStudentToken(response.data.token);
              })
              .catch((error) => {
                console.log(error);
                this.$q.notify({
                  message: error.message,
                  color: "red-7",
                });
              });
          });
      });
    },
  },
  created() {
    this.loginStudent();
  },
};
</script>
