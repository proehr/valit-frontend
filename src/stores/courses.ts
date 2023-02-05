import { defineStore } from "pinia";
import { Courses } from "src/models/courses";

export const useUserStore = defineStore("courses", {
  state: () => ({
    courses: null as Courses | null | undefined,
  }),
  getters: {},
  actions: {
    setCourses(courses: Courses) {
      this.courses = courses;
    },
  },
});