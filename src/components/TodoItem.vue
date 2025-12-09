<template>
  <div class="todo-item card mb-3" :class="{ 'border-success': todo.completed }">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start">
        <div class="flex-grow-1">
          <h5 class="card-title" :class="{ completed: todo.completed }">
            {{ todo.title }}
          </h5>
          <p class="card-text text-muted" v-if="todo.description">
            {{ todo.description }}
          </p>
          <div class="small text-muted">
            <i class="bi bi-calendar me-1"></i>
            Criado em: {{ formatDate(todo.createdAt) }}
          </div>
        </div>
        
        <div class="btn-group ms-3" role="group">
          <button 
            class="btn btn-sm" 
            :class="todo.completed ? 'btn-outline-success' : 'btn-outline-secondary'"
            @click="toggleCompletion"
            :title="todo.completed ? 'Marcar como pendente' : 'Marcar como concluída'"
          >
            <i class="bi" :class="todo.completed ? 'bi-check-circle-fill' : 'bi-circle'"></i>
          </button>
          
          <button 
            class="btn btn-sm btn-outline-primary"
            @click="editTodo"
            title="Editar"
          >
            <i class="bi bi-pencil"></i>
          </button>
          
          <button 
            class="btn btn-sm btn-outline-danger"
            @click="deleteTodo"
            title="Excluir"
          >
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoItem',
  props: {
    todo: {
      type: Object,
      required: true
    }
  },
  emits: ['toggle', 'edit', 'delete'],
  setup(props, { emit }) {
    const formatDate = (dateString) => {
      if (!dateString) return 'N/A'
      const date = new Date(dateString)
      return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR')
    }
    
    const toggleCompletion = () => {
      emit('toggle', props.todo.id)
    }
    
    const editTodo = () => {
      emit('edit', props.todo)
    }
    
    const deleteTodo = () => {
      if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
        emit('delete', props.todo.id)
      }
    }
    
    return {
      formatDate,
      toggleCompletion,
      editTodo,
      deleteTodo
    }
  }
}
</script>

<style scoped>
.todo-item {
  transition: all 0.3s ease;
}

.todo-item:hover {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.btn-group .btn {
  padding: 0.25rem 0.5rem;
}

.completed {
  text-decoration: line-through;
  color: #6c757d;
}
</style>