<template>
  <div class="about">
    <div class="row">
      <div class="col-lg-8 mx-auto">
        <h2 class="mb-4">Sobre o Todo List</h2>
        
        <div class="card mb-4">
          <div class="card-body">
            <h5 class="card-title">Sobre o Projeto</h5>
            <p class="card-text">
              Esta é uma aplicação de lista de tarefas desenvolvida com Vue.js 3 no frontend
              e Spring Boot no backend. O projeto demonstra o uso de tecnologias modernas
              para criar uma aplicação web completa e responsiva.
            </p>
          </div>
        </div>
        
        <div class="card mb-4">
          <div class="card-body">
            <h5 class="card-title">Tecnologias Utilizadas</h5>
            <div class="row">
              <div class="col-md-6">
                <h6>Frontend</h6>
                <ul>
                  <li>Vue.js 3 (Composition API)</li>
                  <li>Vue Router</li>
                  <li>Vuex (State Management)</li>
                  <li>Axios (HTTP Client)</li>
                  <li>Bootstrap 5</li>
                  <li>Sass/SCSS</li>
                </ul>
              </div>
              <div class="col-md-6">
                <h6>Backend</h6>
                <ul>
                  <li>Spring Boot 3</li>
                  <li>Spring Data JPA</li>
                  <li>H2 Database (Dev)</li>
                  <li>PostgreSQL (Prod)</li>
                  <li>Lombok</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Funcionalidades</h5>
            <ul>
              <li>✅ CRUD completo de tarefas</li>
              <li>✅ Filtro por status (todas/pendentes/concluídas)</li>
              <li>✅ Estatísticas de progresso</li>
              <li>✅ Interface responsiva</li>
              <li>✅ Validação de formulários</li>
              <li>✅ Feedback visual para usuário</li>
              <li>✅ Tratamento de erros</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  min-height: 70vh;
}

.card {
  border: none;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>