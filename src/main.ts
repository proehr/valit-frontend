import { createApp } from "vue";
import App from "./App.vue";
import "./css/main.scss";
import { Quasar } from "quasar";
import "@quasar/extras/material-icons/material-icons.css"; // Import icon libraries
import "quasar/src/css/index.sass"; // Import Quasar css
import router from "./router";

const app = createApp(App);

app.use(Quasar, {
  plugins: {}, // import Quasar plugins and add here
  app,
});
app.use(router);
app.mount("#app");
