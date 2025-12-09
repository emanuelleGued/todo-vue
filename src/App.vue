<template>
  <div id="app">
    <!-- Header melhorado -->
    <nav class="navbar navbar-expand-lg navbar-dark sticky-top" style="background: linear-gradient(45deg, #4361ee, #3a0ca3);">
      <div class="container">
        <router-link class="navbar-brand d-flex align-items-center" to="/">
          <i class="bi bi-check2-all fs-3 me-2"></i>
          <span class="fw-bold">TodoMaster</span>
        </router-link>
        
        <div class="navbar-nav">
          <router-link class="nav-link" to="/">
            <i class="bi bi-house-door me-1"></i> Home
          </router-link>
          <router-link class="nav-link" to="/todos">
            <i class="bi bi-list-check me-1"></i> Minhas Tarefas
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Conteúdo principal -->
    <main class="container py-4">
      <router-view />
    </main>

    <!-- Footer melhorado -->
    <footer class="mt-5 py-4 text-white" style="background: linear-gradient(45deg, #3a0ca3, #4361ee);">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <h5 class="fw-bold mb-3">
              <i class="bi bi-lightning-charge me-2"></i>TodoMaster
            </h5>
            <p class="mb-0">Gerencie suas tarefas de forma inteligente e produtiva.</p>
          </div>
          <div class="col-md-6 text-md-end">
            <p class="mb-0">
              <i class="bi bi-c-circle me-1"></i> {{ currentYear }} TodoMaster. Todos os direitos reservados.
            </p>
            <small class="text-light opacity-75">
              Desenvolvido com Vue.js 3 e Spring Boot
            </small>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  }
}
</script>

<style>
/* Estilos globais */
:root {
  --primary-color: #4361ee;
  --secondary-color: #3a0ca3;
  --success-color: #4cc9f0;
  --danger-color: #f72585;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
  color: #212529;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.navbar {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.nav-link {
  font-weight: 500;
  padding: 8px 16px !important;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: rgba(255, 255, 255, 0.9) !important;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
  color: white !important;
}

.nav-link.router-link-active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: 600;
  color: white !important;
}

/* Cards */
.card {
  border: none;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* Botões */
.btn-primary {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(67, 97, 238, 0.4);
}

.btn-outline-primary {
  color: var(--primary-color);
  border-color: var(--primary-color);
  border-radius: 8px;
}

.btn-outline-primary:hover {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

/* Formulários */
.form-control {
  border-radius: 8px;
  padding: 12px 16px;
  border: 1px solid #dee2e6;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(67, 97, 238, 0.25);
}

/* Animações */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.4s ease forwards;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
}

/* Responsividade */
@media (max-width: 768px) {
  .container {
    padding-left: 15px;
    padding-right: 15px;
  }
  
  .navbar-nav {
    margin-top: 10px;
  }
  
  .nav-link {
    margin-bottom: 5px;
  }
}

.text-decoration-line-through {
  text-decoration: line-through !important;
  color: #6c757d;
}

.text-muted {
  opacity: 0.8;
}
</style>
