import { createStore } from 'vuex'
import todoService from '@/services/todoService'

export default createStore({
  state: {
    todos: [],
    loading: false,
    error: null,
    filter: 'all' 
  },
  
  mutations: {
    SET_TODOS(state, todos) {
      state.todos = todos
    },
    
    ADD_TODO(state, todo) {
      state.todos.unshift(todo)
    },
    
    UPDATE_TODO(state, updatedTodo) {
      const index = state.todos.findIndex(todo => todo.id === updatedTodo.id)
      if (index !== -1) {
        state.todos.splice(index, 1, updatedTodo)
      }
    },
    
    REMOVE_TODO(state, id) {
      state.todos = state.todos.filter(todo => todo.id !== id)
    },
    
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    },
    
    SET_FILTER(state, filter) {
      state.filter = filter
    }
  },
  
  actions: {
    async fetchTodos({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await todoService.getAllTodos()
        commit('SET_TODOS', response.data)
        commit('SET_ERROR', null)
      } catch (error) {
        commit('SET_ERROR', 'Erro ao carregar tarefas')
        console.error(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async createTodo({ commit }, todoData) {
      commit('SET_LOADING', true)
      try {
        const response = await todoService.createTodo(todoData)
        commit('ADD_TODO', response.data)
        commit('SET_ERROR', null)
        return response.data
      } catch (error) {
        commit('SET_ERROR', 'Erro ao criar tarefa')
        console.error(error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async updateTodo({ commit }, { id, todoData }) {
      commit('SET_LOADING', true)
      try {
        const response = await todoService.updateTodo(id, todoData)
        commit('UPDATE_TODO', response.data)
        commit('SET_ERROR', null)
        return response.data
      } catch (error) {
        commit('SET_ERROR', 'Erro ao atualizar tarefa')
        console.error(error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async toggleTodo({ commit }, id) {
      commit('SET_LOADING', true)
      try {
        const response = await todoService.toggleTodoCompletion(id)
        commit('UPDATE_TODO', response.data)
        commit('SET_ERROR', null)
        return response.data
      } catch (error) {
        commit('SET_ERROR', 'Erro ao alternar status')
        console.error(error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async deleteTodo({ commit }, id) {
      commit('SET_LOADING', true)
      try {
        await todoService.deleteTodo(id)
        commit('REMOVE_TODO', id)
        commit('SET_ERROR', null)
      } catch (error) {
        commit('SET_ERROR', 'Erro ao excluir tarefa')
        console.error(error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    setFilter({ commit }, filter) {
      commit('SET_FILTER', filter)
    }
  },
  
  getters: {
    filteredTodos: (state) => {
      switch (state.filter) {
        case 'completed':
          return state.todos.filter(todo => todo.completed)
        case 'pending':
          return state.todos.filter(todo => !todo.completed)
        default:
          return state.todos
      }
    },
    
    stats: (state) => {
      const total = state.todos.length
      const completed = state.todos.filter(todo => todo.completed).length
      const pending = total - completed
      
      return {
        total,
        completed,
        pending,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
      }
    }
  }
})