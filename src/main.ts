import { createApp } from "vue";
import App from "./App.vue";
import "./css/main.scss";
import { Quasar } from "quasar";
import "@quasar/extras/material-icons/material-icons.css";
import "@quasar/extras/material-icons-round/material-icons-round.css";
import "@quasar/extras/material-icons-outlined/material-icons-outlined.css";
import "quasar/src/css/index.sass"; // Import Quasar css
import router from "./router";
import VueApexCharts from "vue3-apexcharts";


const app = createApp(App);

app.use(Quasar, {
  plugins: {}, // import Quasar plugins and add here
  app,
});
app.use(router);
app.use(VueApexCharts);
app.mount("#app");
