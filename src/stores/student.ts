import { defineStore } from "pinia";


export const useStudentStore = defineStore("student", {
  state: () => ({
    token: null as string | undefined | null,
    shortCode: null as string | undefined | null
  }),
  getters: {},
  actions: {
    setStudentToken(token: any) {
      this.token = token;

    },
    setShortCode(shortCode: any) {
      this.shortCode = shortCode;

    },
  },
});
