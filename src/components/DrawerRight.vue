<template>
  <q-layout view="hHr Lpr lff"   class=" rounded-borders">
       
         
          <q-btn  v-if="!drawerRight" class="toggle-btn" flat @click="drawerRight = !drawerRight" round dense icon="west" />
     
     <q-drawer
        side="right"
        v-model="drawerRight"
        show-if-above
        bordered
        :width="320"    
        class="drawer"
      >
        <q-scroll-area class="fit">
          <div class="q-pa-sm">
            <q-date
        v-model="date"
        minimal
         :events="events"
      />
          </div>
        </q-scroll-area>
      </q-drawer>

     
    </q-layout>
</template>

<script>
export default {
    name:"drawerRight",
    components:{

    },
   data(){
  return{
    drawerRight:false,
    events: [ '2022/12/10', '2022/12/10', '2022/12/5', '2022/12/30', '2022/12/13' ],
  }
},
methods:{
  // drawerClick(){
  //   this.drawerRight=!this.drawerRight
  // }
}
}
</script>

<style scoped>
.darwer-right{
  width: 200px;
}
.toggle-btn{
      float: right;
}
.q-pa-sm {
    padding-top: 30px;
}
.q-date {
    display: inline-flex;
    box-shadow: none;
        text-align-last: center;

}
 .fullscreen.q-drawer__backdrop{
     background-color: rgba(0, 0, 0, 0) !important;
}
</style>