<template>
  <q-drawer
    bordered
    show-if-above
    class="bg-grey-9"
    v-model="leftDrawerOpen"
    :mini="!leftDrawerOpen || miniState"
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
            :active="menuItem.link === route.path"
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
        <q-item clickable class="absolute-bottom">
          <q-item-section avatar>
            <q-avatar size="42px" class="q-mb-sm">
              <img :src="user.picture" />
            </q-avatar>
          </q-item-section>
          <q-item-section class="text-white">
            {{ user.name }}
          </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>

    <!-- collapse button -->
    <div class="collapse-nav-button absolute">
      <q-btn
        round
        dense
        color="white"
        text-color="grey-9"
        :icon="miniState ? 'r_chevron_right' : 'r_chevron_left'"
        @click="toggleLeftDrawer"
      />
    </div>
  </q-drawer>
</template>

<script lang="ts">
import { useRoute } from "vue-router";

export default {
  name: "sideNav",
  components: {},
  data() {
    return {
      route: useRoute(),
      leftDrawerOpen: false,
      miniState: false,
      menuList: [
        {
          title: "Dashboard",
          icon: "r_home",
          link: "/dashboard/overview",
          separator: true,
        },
        {
          title: "My Courses",
          icon: "r_folder",
          link: "/my-courses",
          separator: true,
        },
      ],
      user: {
        name: "John Doe",
        email: "john.doe@email.com",
        picture: "https://cdn.quasar.dev/img/boy-avatar.png",
      },
    };
  },

  methods: {
    toggleLeftDrawer: function () {
      this.miniState = !this.miniState;
    },
  },
};
</script>

<style scopded lang="scss">
.collapse-nav-button {
  top: 102px;
  right: -17px;
}
</style>
