import { loginView, dashboardView, projectFormView } from './views/templates.js';
import { mostrarToast } from './services/ui.js';

// Reimportamos las inicializaciones dinámicas que se configuran en el main.js
let initLoginListeners, initDashboardListeners, initFormListeners;

// Variables de control de estado que compartirá el enrutador
export const state = {
  currentProjectId: null,
  isReadOnlyMode: false,
  isStatusOnlyMode: false,
  API_URL: 'http://localhost:3000',
  currentStatusFilter: 'Todos' // <-- NUEVA: Estado inicial del filtro
};


// Función para inyectar las dependencias de los escuchadores desde main.js y evitar dependencias circulares
export function configurarListeners(login, dashboard, form) {
  initLoginListeners = login;
  initDashboardListeners = dashboard;
  initFormListeners = form;
}

export function router() {
  const app = document.getElementById('app');
  if (!app) return; 

  // Reiniciar el efecto fade-in suave en cada cambio de pantalla
  app.classList.remove('animate-fade-in');

  const user = JSON.parse(localStorage.getItem('currentUser'));

  // 1. Guardia de Autenticación (Usuario deslogueado)
  if (!user || !user.email) {
    localStorage.removeItem('currentUser');
    
    if (window.location.hash === '#dashboard' || window.location.hash === '#project-form') {
      setTimeout(() => {
        mostrarToast('Acceso denegado: Debes iniciar sesión primero.', 'error');
      }, 150);
    }

    window.location.hash = '#login';
    app.innerHTML = loginView;
    initLoginListeners(); 
  } else {
    // 2. Guardia de Autorización (Bloqueo de vistas al colaborador)
    if (window.location.hash === '#project-form') {
      if (user.role === 'collaborator' && !state.isReadOnlyMode && !state.isStatusOnlyMode) {
        window.location.hash = '#dashboard';
        setTimeout(() => {
          mostrarToast('Acceso denegado: No tienes permisos administrativos.', 'error');
        }, 150);
        return;
      }
      app.innerHTML = projectFormView;
      initFormListeners();
    } else {
      window.location.hash = '#dashboard';
      app.innerHTML = dashboardView;
      initDashboardListeners(); 
    }
  }

  // Activar la microanimación de transición SPA suave
  setTimeout(() => {
    app.classList.add('animate-fade-in');
  }, 10);
}
