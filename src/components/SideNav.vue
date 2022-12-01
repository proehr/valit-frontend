<script setup lang="ts">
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
</script>

<template>
  <q-drawer
    show-if-above
    v-model="leftDrawerOpen"
    side="left"
    bordered
    class="bg-primary"
  >
    <q-scroll-area
      class="fit"
      style="height: calc(100% - 150px); border-right: 1px solid #ddd"
    >
      <q-list>
        <!-- logo / root anchor -->
        <q-item clickable to="/" class="q-my-xl q-mx-md rounded-borders">
          <q-img src="../assets/logo-full.svg" style="width: 150px"> </q-img>
        </q-item>

        <!-- map all nav buttons -->
        <template v-for="(menuItem, index) in menuList" :key="index">
          <q-item
            clickable
            :active="menuItem.link === route.path"
            v-ripple
            active-class="bg-accent"
            class="q-mx-md rounded-borders q-my-sm q-pa-sm"
            :to="menuItem.link"
          >
            <q-item-section avatar>
              <q-icon :name="menuItem.icon" color="white" />
            </q-item-section>
            <q-item-section class="text-white">
              {{ menuItem.title }}
            </q-item-section>
          </q-item>
        </template>

        <!-- user profile at the bottom -->
        <q-item clickable v-ripple class="absolute-bottom">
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
      <q-btn
        round
        unelevated
        icon="chevron_left"
        color="primary"
        @click="toggleLeftDrawer"
      />
    </div>
  </q-drawer>

  <!-- expand button -->
  <div
    class="q-mini-drawer-hide absolute"
    style="top: 15px; left: -17px"
    v-if="!leftDrawerOpen"
  >
    <q-btn
      round
      unelevated
      icon="chevron_right"
      color="primary"
      @click="toggleLeftDrawer"
    />
  </div>
</template>
