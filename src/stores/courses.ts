import { defineStore } from "pinia";
import { Course } from "src/models/course";

export const useCourseStore = defineStore("courses", {
  state: () => ({
    courses: null as Course | null | undefined,
  }),
  getters: {},
  actions: {
    setCourses(courses: Course) {
      this.courses = courses;
    },
    reset() {
      this.courses = null;
    },
  },
});
