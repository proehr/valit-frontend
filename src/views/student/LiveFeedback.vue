<template>
  <HeaderLayout>
    <LiveFeedback />
  </HeaderLayout>
</template>

<script lang="ts">
import HeaderLayout from "../../components/student/layout/HeaderLayout.vue";
import LiveFeedback from "../../components/student/LiveFeedback.vue";

export default {
  name: "LiveFeedbackView",
  components: { HeaderLayout, LiveFeedback },
  setup() {},
  data() {
    return {};
  },
  methods: {},
};
</script>

<style scoped lang="scss"></style>
