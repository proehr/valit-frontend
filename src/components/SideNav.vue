<!-- <script setup lang="ts">
import { ref, type Ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const leftDrawerOpen: Ref<boolean> = ref(false);
const menuList = [
  {
    title: "Dashboard",
    icon: "dashboard",
    link: "/dashboard",
    separator: true,
  },
  {
    title: "My Courses",
    icon: "folder",
    link: "/my-courses",
    separator: true,
  },
];

const user = {
  name: "John Doe",
  email: "john.doe@email.com",
  picture: "https://cdn.quasar.dev/img/boy-avatar.png",
};

const toggleLeftDrawer = (): void => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};
</script> -->

<template>
  <q-drawer bordered show-if-above side="left" class="bg-primary" v-model="leftDrawerOpen">
    <q-scroll-area class="scroll-area fit">
      <q-list>
        <!-- logo / root anchor -->
        <q-item clickable to="/" class="q-my-xl q-mx-md rounded-borders">
          <q-img style="width: 150px" src="../assets/logo-full.svg" />
        </q-item>

        <!-- map all nav buttons -->
        <template v-for="(menuItem, index) in menuList" :key="index">
          <q-item clickable active-class="bg-accent" class="q-mx-md rounded-borders q-my-sm q-pa-sm"
            :active="menuItem.link === route.path" :to="menuItem.link">
            <q-item-section avatar>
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
    <div class="q-mini-drawer-hide absolute" style="top: 15px; right: -17px">
      <q-btn round unelevated icon="chevron_left" color="grey-10" @click="toggleLeftDrawer" />
    </div>
  </q-drawer>

  <!-- expand button -->
  <div class="q-mini-drawer-hide absolute" style="top: 15px; left: -17px" v-if="!leftDrawerOpen">
    <q-btn round unelevated icon="chevron_right" color="grey-10" @click="toggleLeftDrawer" />
  </div>
</template>

<script lang="ts">
import { useRoute } from "vue-router";

export default {
  name: "sideNav",
  components: {
  },
  data () {
    return {
      route: useRoute(),
      leftDrawerOpen: false,
      menuList: [
        {
          title: "Dashboard",
          icon: "dashboard",
          link: "/dashboard",
          separator: true,
        },
        {
          title: "My Courses",
          icon: "folder",
          link: "/my-courses",
          separator: true,
        },
      ],
      user: {
        name: "John Doe",
        email: "john.doe@email.com",
        picture: "https://cdn.quasar.dev/img/boy-avatar.png",
      },

    }
  },

  methods: {

    toggleLeftDrawer: function () {
      // event.preventDefault();
      this.leftDrawerOpen = !this.leftDrawerOpen;
    },
    signUp: function () {
      console.log("signUp");
    }
  }
}
</script>

<style scoped>
.scroll-area {
  height: calc(100% - 150px);
  border-right: 1px solid #ddd;
}
</style>
