import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core'

export const useLanguageStore = defineStore('language', {
  state: () => ({
    language: useStorage('language', navigator.language)
  }),
  actions: {
    reset () {
      this.language = "";
    },
  },
});
