<template>
  <q-page-sticky
    class="mobile-only-button full-width z-top bg-grey-9"
    position="top-left"
  >
    <q-toolbar class="toolbar float-left">
      <q-btn
        class="text-grey-2"
        flat
        round
        @click="leftDrawerOpen = !leftDrawerOpen"
        icon="menu"
      />
    </q-toolbar>
  </q-page-sticky>
  <q-drawer
    bordered
    show-if-above
    class="bg-grey-9"
    v-model="leftDrawerOpen"
    :mini="!leftDrawerOpen || miniState"
    :breakpoint="999"
  >
    <q-scroll-area class="fit">
      <q-list>
        <!-- logo / root anchor -->
        <q-item class="q-my-xl">
          <q-img
            v-if="!miniState"
            style="width: 110px"
            class="q-mx-md"
            src="/src/assets/logo/logo-full.svg"
          />
          <q-icon v-else name="img:/src/assets/logo/brand_w.png" size="lg" />
        </q-item>

        <!-- map all nav buttons -->
        <template v-for="(menuItem, index) in menuList" :key="index">
          <q-item
            clickable
            active-class="bg-grey-8"
            class="rounded-borders q-my-sm"
            :class="miniState ? 'q-mx-xs' : 'q-mx-md'"
            :active="route.path.includes(menuItem.link)"
            :to="menuItem.link"
          >
            <q-item-section avatar class="q-pr-none">
              <q-icon :name="menuItem.icon" color="white" />
            </q-item-section>
            <q-item-section class="text-white">
              {{ menuItem.title }}
            </q-item-section>
          </q-item>
        </template>

        <!-- user profile at the bottom -->
        <q-item class="absolute-bottom" clickable>
          <!-- drawer-->
          <q-menu anchor="bottom middle" self="top left" :offset="[-20, 0]">
            <q-list style="width: 100%">
              <q-item
                clickable
                dense
                :active="profilLink.link === route.path"
                :to="profilLink.link"
              >
                <q-item-section>Edit Profile</q-item-section>
              </q-item>
              <q-separator />
              <q-item clickable dense>
                <q-item-section>Language</q-item-section>
                <q-item-section side>
                  <q-icon name="keyboard_arrow_right" />
                </q-item-section>

                <q-menu
                  anchor="top end"
                  self="top start"
                  :style="{ 'min-width': '120px' }"
                >
                  <q-list>
                    <q-item
                      class="row flex-center"
                      clickable
                      dense
                      @click="switchLangDE"
                    >
                      <q-item-section>Deutsch</q-item-section>
                      <div class="q-ml-sm">
                        <q-icon
                          v-if="locale === 'de-DE' || locale === 'de'"
                          name="done"
                          size="xs"
                        />
                      </div>
                    </q-item>

                    <q-item
                      class="row flex-center"
                      clickable
                      dense
                      @click="switchLangEN"
                    >
                      <q-item-section>English</q-item-section>
                      <div class="q-ml-sm">
                        <q-icon
                          v-if="locale === 'en-US'"
                          name="done"
                          size="xs"
                        />
                      </div>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-item>
              <q-separator />
              <q-item clickable dense @click="logout">
                <q-item-section>Logout</q-item-section>
              </q-item>
            </q-list>
          </q-menu>

          <q-item-section avatar v-if="imageByteArr">
            <q-avatar size="42px" class="q-mb-sm">
              <img :src="`data:image/png;base64,${imageByteArr}`" />
            </q-avatar>
          </q-item-section>
          <q-item-section class="text-white">
            {{ user.firstName }} {{ user.lastName }}
          </q-item-section>
          <q-item-section side>
            <q-icon name="more_vert" size="sm" class="text-white" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script lang="ts">
import { useRoute } from "vue-router";
import { User } from "../../models/user";
import { useI18n } from "vue-i18n";
import { useQuasar } from "quasar";
import { ref } from "vue";
import { useLanguageStore } from "stores/lang";
import { useUserStore } from "src/stores/user";
import { useCourseStore } from "src/stores/courses";
import axios from "axios";

export default {
  name: "sideNav",
  components: {},
  mounted() {
    const store = useUserStore();
    if (!store.user) {
      const userStringFromLocalStorage: string | null =
        localStorage.getItem("user");
      if (userStringFromLocalStorage) {
        this.user = JSON.parse(userStringFromLocalStorage);
        store.setUser(this.user);
      } else {
        this.$router.push("/login");
      }
    }
    this.$data.user = store.user;

    const config = {
      url: "http://localhost:8080/images/",
      method: "GET",
      headers: {
        Authorization: `Bearer ${store.user?.token}`,
      },
    };
    axios
      .request(config)
      .then((response: { data: any }) => {
        if (response.data) this.imageByteArr = response.data.image;
      })
      .catch((error: { message: any }) => {
        this.$q.notify({
          message: error.message,
        });
      });

  },
  data() {
    return {
      route: useRoute(),
      leftDrawerOpen: false,
      switchToMini: 1300,
      showMini: false,
      profilLink: {
        title: "Profile",
        link: "/profile",
        separator: true,
      },
      user: {} as User,
      imageByteArr: ""
    };
  },

  computed: {
    menuList() {
      return [
        {
          title: "Dashboard",
          icon: "r_home",
          link: "/dashboard",
          separator: true,
        },
        {
          title: this.$t("sidenavMycourses"),
          icon: "r_folder",
          link: "/courses",
          separator: true,
        },
      ];
    },
    miniState() {
      return this.$q.screen.width < this.switchToMini;
    },
  },

  setup() {
    const { locale } = useI18n({ useScope: "global" });
    const $q = useQuasar();
    const lang = ref($q.lang.isoName);
    const languageStore = useLanguageStore();
    const userStore = useUserStore();
    const courseStore = useCourseStore();

    return { locale, $q, lang, languageStore, userStore, courseStore };
  },

  methods: {
    switchLangDE() {
      this.locale = "de";
      this.languageStore.$patch({ language: "de" });

      import("quasar/lang/de").then((lang) => {
        this.$q.lang.set(lang.default);
      });
    },

    switchLangEN() {
      this.locale = "en-US";
      this.languageStore.$patch({ language: "en-US" });

      import("quasar/lang/en-US").then((lang) => {
        this.$q.lang.set(lang.default);
      });
    },

    logout() {
      // remove all localStorage data incl. users
      localStorage.clear();
      this.userStore.$reset;

      // courses
      this.courseStore.$reset;

      // return to login
      this.$router.push("/login");
    },
  },
};
</script>

<style scopded lang="scss">
.collapse-nav-button {
  top: 102px;
  right: -17px;
}
@media (min-width: 1000px) {
  .mobile-only-button {
    display: none;
  }
}
.q-page-sticky.row.flex-center.fixed-top-left.q-page-sticky--shrink.mobile-only-button.full-width.z-top.bg-grey-9 {
  justify-content: flex-start;
}

.toolbar {
  padding-left: 6px;

  @media (min-width: $breakpoint-xs) {
    padding-left: 20px;
  }
}
</style>
