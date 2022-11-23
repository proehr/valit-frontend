import { createApp } from "vue";
import App from "./App.vue";
import "./assets/main.css";
import { Quasar } from "quasar";
import "@quasar/extras/material-icons/material-icons.css"; // Import icon libraries
import "quasar/src/css/index.sass"; // Import Quasar css

const feedbackApp = createApp(App);

feedbackApp.use(Quasar, {
  plugins: {}, // import Quasar plugins and add here
});

feedbackApp.mount("#app");
