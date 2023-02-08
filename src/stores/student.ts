import { defineStore } from "pinia";
import { ShortEvaluation } from "src/models/evaluation";

export const useStudentStore = defineStore("student", {
  state: () => ({
    token: null as string | undefined | null,
    shortCode: null as string | undefined | null,
    currentEvaluation: null as ShortEvaluation | undefined | null,
  }),
  getters: {},
  actions: {
    setStudentToken(token: string) {
      this.token = token;
    },
    setShortCode(shortCode: string) {
      this.shortCode = shortCode;
    },
    setCurrentEvaluation(currentEvaluation: ShortEvaluation) {
      this.currentEvaluation = currentEvaluation;
    },
  },
});
