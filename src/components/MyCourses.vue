<template>
  <div class="q-pa-md">
    <div class="Courses-head">
      <div >
        <h4>My Courses</h4>
      </div>
      
      <div >
         <q-btn 
            class="bg-primary text-white "
            align="right"
            label="New Course"
            type="submit"
            no-caps
            width="20%" 
          />
      </div>
    </div>
        
        <div class="filtre">
          <q-input outlined  style="width : 40%" borderless dense debounce="300" v-model="filter" placeholder="Search">
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>

  <q-select 
          v-model="visibleColumns"
          multiple
          outlined
          dense
          options-dense
          :display-value="$q.lang.table.columns"
          emit-value
          map-options
          :options="columns"
          option-value="name"
          options-cover
          style="width : 25%"
        />
        <q-select
          v-model="visibleColumns"
          multiple
          outlined
          dense
          options-dense
          :display-value="$q.lang.table.columns"
          emit-value
          map-options
          :options="columns"
          option-value="name"
          options-cover
          style="width : 25%"
        />
       
</div>
  
    <q-table
      ref="tableRef"
      :class="tableClass"
      tabindex="0"
      :rows="rows"
      :columns="columns"
      row-key="name"
      v-model:pagination="pagination"
      :filter="filter"
      @focusin="activateNavigation"
      @focusout="deactivateNavigation"
      @keydown="onKey"
    >  
    </q-table>
  </div>
</template>
<style scoped>
.Courses-head{display: flex;justify-content: space-between;align-items: center;}
.filtre{display:flex;width:100%;justify-content: space-between;margin-bottom: 3%;}
</style>

<script>
import { ref, computed, nextTick } from 'vue'

const columns = [
  {
    name: 'desc',
    required: true,
    label: 'Name',
    align: 'left',
    field: row => row.name,
    format: val => `${val}`,
    sortable: true
  },

  { name: 'Time ', label: 'Time', field: 'Time', sortable: true },
  { name: 'Program', label: 'Program', field: 'Program' },
   {name :'Action '}

]

const rows = [
  { id: 1, name: 'Media Programming', Time:'Fr,11:00-11:30' ,Program: 'MedienInformatik'},
  { id: 2, name: 'Didactics of Media', Time:'Tu,11:00-11:30' ,Program: 'MedienInformatik'},
  { id: 3, name: 'Mathematics 1', Time:'Fr,12:00-11:30' ,Program: 'MedienInformatik'},
  { id: 4, name: 'Web Application', Time:'Fr,11:00-11:30' ,Program: 'MedienInformatik'},

]

export default {
  setup () {
    const tableRef = ref(null)

    const navigationActive = ref(false)
    const pagination = ref({})
 

    return {
      tableRef,

      navigationActive,
      filter: ref(''),
     
      pagination,

      columns,
      rows,

      tableClass: computed(() => navigationActive.value === true ? 'shadow-8 no-outline' : null),

      activateNavigation () {
        navigationActive.value = true
      },

      deactivateNavigation () {
        navigationActive.value = false
      },

      onKey (evt) {
        if (
          navigationActive.value !== true ||
          [ 33, 34, 35, 36, 38, 40 ].indexOf(evt.keyCode) === -1 ||
          tableRef.value === null
        ) {
          return
        }

        evt.preventDefault()

        const { computedRowsNumber, computedRows } = tableRef.value

        if (computedRows.length === 0) {
          return
        }

        const currentIndex = selected.value.length > 0 ? computedRows.indexOf(selected.value[ 0 ]) : -1
        const currentPage = pagination.value.page
        const rowsPerPage = pagination.value.rowsPerPage === 0 ? computedRowsNumber : pagination.value.rowsPerPage
        const lastIndex = computedRows.length - 1
        const lastPage = Math.ceil(computedRowsNumber / rowsPerPage)

        let index = currentIndex
        let page = currentPage

        switch (evt.keyCode) {
          case 36: // Home
            page = 1
            index = 0
            break
          case 35: // End
            page = lastPage
            index = rowsPerPage - 1
            break
          case 33: // PageUp
            page = currentPage <= 1 ? lastPage : currentPage - 1
            if (index < 0) {
              index = 0
            }
            break
          case 34: // PageDown
            page = currentPage >= lastPage ? 1 : currentPage + 1
            if (index < 0) {
              index = rowsPerPage - 1
            }
            break
          case 38: // ArrowUp
            if (currentIndex <= 0) {
              page = currentPage <= 1 ? lastPage : currentPage - 1
              index = rowsPerPage - 1
            }
            else {
              index = currentIndex - 1
            }
            break
          case 40: // ArrowDown
            if (currentIndex >= lastIndex) {
              page = currentPage >= lastPage ? 1 : currentPage + 1
              index = 0
            }
            else {
              index = currentIndex + 1
            }
            break
        }

        if (page !== pagination.value.page) {
          pagination.value.page = page

          nextTick(() => {
            const { computedRows } = tableRef.value
            selected.value = [computedRows[ Math.min(index, computedRows.length - 1) ]]
          })
        }
        else {
          selected.value = [computedRows[ index ]]
        }
      }
    }
  }
}
</script>
