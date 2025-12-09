<template>
  <div class="card mb-4">
    <div class="card-header bg-light">
      <h5 class="mb-0">
        <i class="bi bi-plus-circle me-2"></i>
        Nova Tarefa
      </h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="title" class="form-label">Título *</label>
          <input
            type="text"
            class="form-control"
            id="title"
            v-model="form.title"
            placeholder="Digite o título da tarefa"
            required
          />
          <div class="form-text text-danger" v-if="errors.title">
            {{ errors.title }}
          </div>
        </div>
        
        <div class="mb-3">
          <label for="description" class="form-label">Descrição</label>
          <textarea
            class="form-control"
            id="description"
            v-model="form.description"
            rows="3"
            placeholder="Digite uma descrição detalhada"
          ></textarea>
        </div>
        
        <div class="d-flex justify-content-between">
          <button type="button" class="btn btn-outline-secondary" @click="resetForm">
            Limpar
          </button>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
            {{ editing ? 'Atualizar' : 'Adicionar' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, watch } from 'vue'

export default {
  name: 'TodoForm',
  props: {
    todo: {
      type: Object,
      default: null
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['submit', 'cancel'],
  setup(props, { emit }) {
    const form = ref({
      title: '',
      description: '',
      completed: false
    })
    
    const errors = ref({})
    const editing = ref(false)
    
    // Se receber um todo para editar
    watch(() => props.todo, (newTodo) => {
      if (newTodo) {
        form.value = { ...newTodo }
        editing.value = true
      } else {
        resetForm()
      }
    }, { immediate: true })
    
    const validateForm = () => {
      errors.value = {}
      
      if (!form.value.title.trim()) {
        errors.value.title = 'O título é obrigatório'
        return false
      }
      
      if (form.value.title.length > 100) {
        errors.value.title = 'O título deve ter no máximo 100 caracteres'
        return false
      }
      
      if (form.value.description && form.value.description.length > 500) {
        errors.value.description = 'A descrição deve ter no máximo 500 caracteres'
        return false
      }
      
      return true
    }
    
    const handleSubmit = () => {
      if (validateForm()) {
        emit('submit', form.value)
      }
    }
    
    const resetForm = () => {
      form.value = {
        title: '',
        description: '',
        completed: false
      }
      errors.value = {}
      editing.value = false
      emit('cancel')
    }
    
    return {
      form,
      errors,
      editing,
      handleSubmit,
      resetForm
    }
  }
}
</script>

<style scoped>
.form-control:focus {
  border-color: #4a6fa5;
  box-shadow: 0 0 0 0.25rem rgba(74, 111, 165, 0.25);
}
</style>