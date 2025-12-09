import api from './api'

const todoService = {
  getAllTodos() {
    return api.get('/todos')
  },

  getTodoById(id) {
    return api.get(`/todos/${id}`)
  },

  getTodosByStatus(completed) {
    return api.get(`/todos/completed/${completed}`)
  },

  createTodo(todoData) {
    return api.post('/todos', todoData)
  },

  updateTodo(id, todoData) {
    return api.put(`/todos/${id}`, todoData)
  },

  toggleTodoCompletion(id) {
    return api.patch(`/todos/${id}/toggle`)
  },

  deleteTodo(id) {
    return api.delete(`/todos/${id}`)
  },

  createBatchTodos(todos) {
    return api.post('/todos/batch', todos)
  }
}

export default todoService