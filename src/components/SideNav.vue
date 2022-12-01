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
  email: "",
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
    <!-- drawer content -->
    <q-scroll-area
      class="fit"
      style="height: calc(100% - 150px); border-right: 1px solid #ddd"
    >
      <q-list>
        <q-item clickable to="/">
          <q-img
            src="../assets/logo-full.svg"
            style="width: 150px"
            class="q-my-xl q-ml-md"
          >
          </q-img>
        </q-item>

        <template v-for="(menuItem, index) in menuList" :key="index">
          <q-item
            clickable
            :active="menuItem.link === route.path"
            v-ripple
            active-class="bg-accent"
            class="q-mx-md rounded-borders"
            :to="menuItem.link"
          >
            <q-item-section avatar>
              <q-icon :name="menuItem.icon" color="white" />
            </q-item-section>
            <q-item-section class="text-white">
              {{ menuItem.title }}
            </q-item-section>
          </q-item>
          <!-- <q-separator :key="'sep' + index" v-if="menuItem.separator" /> -->
        </template>

        <q-item clickable v-ripple class="absolute-bottom">
          <q-item-section avatar>
            <q-avatar size="42px" class="q-mb-sm">
              <img :src="user.picture" />
              <!-- <q-icon name="person" color="white" /> -->
            </q-avatar>
          </q-item-section>
          <q-item-section class="text-white">
            {{ user.name }}
          </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>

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

  <q-page-container>
    <q-btn
      flat
      @click="toggleLeftDrawer"
      round
      dense
      icon="menu"
      color="black"
      v-if="!leftDrawerOpen"
    />
  </q-page-container>
</template>
