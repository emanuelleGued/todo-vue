<template>
  <div class="todo-list">
    <!-- Filtros -->
    <div class="row mb-4">
      <div class="col">
        <div class="btn-group" role="group">
          <button 
            class="btn" 
            :class="filter === 'all' ? 'btn-primary' : 'btn-outline-primary'"
            @click="setFilter('all')"
          >
            Todas ({{ stats.total }})
          </button>
          <button 
            class="btn" 
            :class="filter === 'pending' ? 'btn-primary' : 'btn-outline-primary'"
            @click="setFilter('pending')"
          >
            Pendentes ({{ stats.pending }})
          </button>
          <button 
            class="btn" 
            :class="filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'"
            @click="setFilter('completed')"
          >
            Concluídas ({{ stats.completed }})
          </button>
        </div>
      </div>
      
      <div class="col-auto">
        <div class="progress" style="width: 150px; height: 30px;">
          <div 
            class="progress-bar" 
            :class="completionClass"
            role="progressbar" 
            :style="{ width: stats.completionRate + '%' }"
            :aria-valuenow="stats.completionRate" 
            aria-valuemin="0" 
            aria-valuemax="100"
          >
            {{ stats.completionRate }}%
          </div>
        </div>
      </div>
    </div>
    
    <!-- Loading State -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando...</span>
      </div>
      <p class="mt-2">Carregando tarefas...</p>
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="alert alert-danger">
      <i class="bi bi-exclamation-triangle me-2"></i>
      {{ error }}
      <button class="btn btn-sm btn-outline-danger ms-2" @click="fetchTodos">
        Tentar novamente
      </button>
    </div>
    
    <!-- Empty State -->
    <div v-else-if="filteredTodos.length === 0" class="text-center my-5">
      <i class="bi bi-inbox display-1 text-muted"></i>
      <h5 class="mt-3">Nenhuma tarefa encontrada</h5>
      <p class="text-muted">
        {{ filter === 'all' ? 'Comece criando sua primeira tarefa!' : 
           filter === 'completed' ? 'Nenhuma tarefa concluída ainda' : 
           'Todas as tarefas estão concluídas!' }}
      </p>
    </div>
    
    <!-- Todo Items -->
    <div v-else>
      <TodoItem 
        v-for="todo in filteredTodos" 
        :key="todo.id"
        :todo="todo"
        @toggle="handleToggle"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import TodoItem from './TodoItem.vue'

export default {
  name: 'TodoList',
  components: {
    TodoItem
  },
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: null
    }
  },
  emits: ['toggle', 'edit', 'delete', 'filter'],
  setup(props, { emit }) {
    const store = useStore()
    
    const filteredTodos = computed(() => store.getters.filteredTodos)
    const stats = computed(() => store.getters.stats)
    const filter = computed(() => store.state.filter)
    
    const completionClass = computed(() => {
      if (stats.value.completionRate < 30) return 'bg-danger'
      if (stats.value.completionRate < 70) return 'bg-warning'
      return 'bg-success'
    })
    
    const setFilter = (filterValue) => {
      store.dispatch('setFilter', filterValue)
      emit('filter', filterValue)
    }
    
    const handleToggle = (id) => {
      emit('toggle', id)
    }
    
    const handleEdit = (todo) => {
      emit('edit', todo)
    }
    
    const handleDelete = (id) => {
      emit('delete', id)
    }
    
    const fetchTodos = () => {
      store.dispatch('fetchTodos')
    }
    
    return {
      filteredTodos,
      stats,
      filter,
      completionClass,
      setFilter,
      handleToggle,
      handleEdit,
      handleDelete,
      fetchTodos
    }
  }
}
</script>

<style scoped>
.progress {
  border-radius: 15px;
  overflow: hidden;
}

.progress-bar {
  font-size: 0.8rem;
  line-height: 30px;
}

.btn-group .btn {
  border-radius: 20px;
  margin-right: 5px;
}
</style>