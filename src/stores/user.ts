import { defineStore } from "pinia";
import type { User } from "src/components/models";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null as User | null | undefined,
  }),
  getters: {},
  actions: {
    setUser(user: User) {
      this.user = user;
    },
  },
});
