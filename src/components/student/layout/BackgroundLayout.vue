<template>
  <div
    class="background-container relative-position row items-start justify-center q-px-lg q-py-xl"
  >
    <div class="backround-image absolute-top"></div>
    <div class="background absolute-bottom"></div>
    <slot></slot>
  </div>
</template>

<script lang="ts">
export default { components: {} };
</script>

<style scoped lang="scss">
.background-container {
  flex: 1 1 auto;
  min-height: 100vh;
}
.backround-image {
  width: 100%;
  min-height: 20vh;
  // background-image: url("../../assets/images/login-image-student.png");
  // background-repeat: no-repeat;
  // background-size: cover;
  background: linear-gradient(rgba(0, 0, 0, 0), $grey-1),
    url("/src/assets/images/login-image-student.png") no-repeat center;
  background-size: cover;
}

.background {
  top: 19.6vh;
  background-color: $grey-1;
}
</style>
