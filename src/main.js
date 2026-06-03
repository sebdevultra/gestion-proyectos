import './style.css';
import { router, state, configurarListeners } from './router.js';
import { inicializarModoOscuro, mostrarToast } from './services/ui.js';

// ==========================================
// 1. INICIALIZACIÓN Y CONTROL DEL TEMA (PERSISTENCIA GLOBAL)
// ==========================================
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}

// ==========================================
// 2. ESCUCHADORES DE EVENTOS (LISTENERS - VISTA LOGIN)
// ==========================================
function initLoginListeners() {
  const form = document.getElementById('login-form');
  const errorMsg = document.getElementById('error-msg');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('email').value.trim();
    const passwordInput = document.getElementById('password').value;

    try {
      const response = await fetch(`${state.API_URL}/users`);
      const users = await response.json();
      const validUser = users.find(u => u.email === emailInput && u.password === passwordInput);

      if (validUser) {
        localStorage.setItem('currentUser', JSON.stringify(validUser));
        mostrarToast(`¡Bienvenido, ${validUser.name}!`, 'exito');
        router();
      } else {
        errorMsg.textContent = 'Correo o contraseña incorrectos.';
      }
    } catch (error) {
      console.error('Error en API:', error);
      errorMsg.textContent = 'Error de conexión con el servidor.';
    }
  });
}

// 3. ESCUCHADORES DE EVENTOS (LISTENERS - VISTA DASHBOARD)

// 1. NUEVA FUNCIÓN: Se encarga exclusivamente de traer y renderizar los datos
async function renderDashboardData(terminoBusqueda = '') {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  const tableBody = document.getElementById('projects-table-body');
  const statsContainer = document.getElementById('manager-stats');
  
  try {
    // 1. Traemos TODOS los proyectos siempre de forma limpia
    const response = await fetch(`${state.API_URL}/projects`);
    let projects = await response.json();

    // 2. NUEVO: Si el usuario escribió algo, filtramos el array usando JavaScript en el cliente
    if (terminoBusqueda.trim() !== '') {
      const termino = terminoBusqueda.toLowerCase().trim();
      
      projects = projects.filter(project => {
        // Buscamos coincidencias en cualquiera de los campos principales
        const matchesName = project.name?.toLowerCase().includes(termino);
        const matchesDesc = project.description?.toLowerCase().includes(termino);
        const matchesStatus = project.status?.toLowerCase().includes(termino);
        const matchesResponsible = project.responsible?.toLowerCase().includes(termino);
        
        // Si coincide en alguno, se queda en el resultado
        return matchesName || matchesDesc || matchesStatus || matchesResponsible;
      });
    }
    if (state.currentStatusFilter !== 'Todos') {
      projects = projects.filter(project => {
        // Soporta tanto tus badges en español como en inglés
        const statusMatch = project.status === state.currentStatusFilter || 
                            (state.currentStatusFilter === 'En Progreso' && project.status === 'In Progress') ||
                            (state.currentStatusFilter === 'Completado' && project.status === 'Completed');
        return statusMatch;
      });
    }
    // --- SECCIÓN DE ESTADÍSTICAS (Tu código original intacto) ---
    if (statsContainer && user) {
      if (user.role === 'manager') {
        const totalProyectos = projects.length;
        const proyectosActivos = projects.filter(p => p.status === 'En Progreso' || p.status === 'In Progress').length;
        const proyectosFinalizados = projects.filter(p => p.status === 'Completado' || p.status === 'Completed').length;

        statsContainer.innerHTML = `
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Total de Proyectos</p>
            <p class="text-3xl font-bold text-slate-800 dark:text-zinc-100 mt-2">${totalProyectos}</p>
          </div>
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Proyectos Activos</p>
            <p class="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-2">${proyectosActivos}</p>
          </div>
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Proyectos Finalizados</p>
            <p class="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">${proyectosFinalizados}</p>
          </div>
        `;
      } else if (user.role === 'collaborator') {
        const misProyectos = projects.filter(project => project.responsible === user.name).length;
        const misActivos = projects.filter(project => project.responsible === user.name && (project.status === 'En Progreso' || project.status === 'In Progress')).length;
        const misCompletados = projects.filter(project => project.responsible === user.name && (project.status === 'Completado' || project.status === 'Completed')).length;

        statsContainer.innerHTML = `
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Mis Proyectos Asignados</p>
            <p class="text-3xl font-bold text-slate-800 dark:text-zinc-100 mt-2">${misProyectos}</p>
          </div>
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Mis Tareas en Progreso</p>
            <p class="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-2">${misActivos}</p>
          </div>
          <div class="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <p class="text-sm font-medium text-slate-500 dark:text-zinc-400">Mis Tareas Finalizadas</p>
            <p class="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">${misCompletados}</p>
          </div>
        `;
      }
      statsContainer.style.display = 'grid';
    }

    // --- SECCIÓN DE LA TABLA (Tu código original intacto) ---
    if (tableBody) {
      tableBody.innerHTML = ''; 

      if (user && user.role === 'collaborator') {
        projects = projects.filter(project => project.responsible === user.name);
      }

      projects.forEach(project => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors border-b border-zinc-200 dark:border-zinc-800";
        const isManager = user && user.role === 'manager';
        
        const fechaObjeto = new Date(project.createdAt);
        const fechaFormateada = !isNaN(fechaObjeto) 
          ? fechaObjeto.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
          : project.createdAt;

        let badgeColors = "bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
        if (project.status === "En Progreso" || project.status === "In Progress") {
          badgeColors = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50";
        }
        if (project.status === "Completado" || project.status === "Completed") {
          badgeColors = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50";
        }

        let actionButtons = isManager ? `
          <button class="view-btn text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 font-medium px-2 py-1 transition-colors cursor-pointer" data-id="${project.id}">Detalles</button>
          <button class="edit-btn text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 font-medium px-2 py-1 transition-colors cursor-pointer" data-id="${project.id}">Editar</button>
          <button class="delete-btn text-rose-600 hover:text-rose-500 dark:text-rose-400 dark:hover:text-rose-300 font-medium px-2 py-1 transition-colors cursor-pointer" data-id="${project.id}">Eliminar</button>
        ` : `
          <button class="view-btn text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 font-medium px-2 py-1 transition-colors cursor-pointer" data-id="${project.id}">Detalles</button>
          <button class="status-btn text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 font-medium px-2 py-1 transition-colors cursor-pointer" data-id="${project.id}">Cambiar Estado</button>
        `;

        tr.innerHTML = `
          <td class="px-6 py-4 font-semibold text-slate-900 dark:text-zinc-100 whitespace-nowrap">${project.name}</td>
          <td class="px-6 py-4 max-w-xs break-words text-slate-500 dark:text-zinc-400">${project.description}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeColors}">
              ${project.status}
            </span>
          </td>
          <td class="px-6 py-4 text-slate-500 dark:text-zinc-400 whitespace-nowrap">${fechaFormateada}</td>
          <td class="px-6 py-4 font-medium text-slate-700 dark:text-zinc-300 whitespace-nowrap">${project.responsible}</td>
          <td class="px-6 py-4 text-right space-x-1 whitespace-nowrap">${actionButtons}</td>
        `;
        tableBody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error("Error al renderizar los datos:", error);
  }
}

// 2. TU FUNCIÓN ORIGINAL MODIFICADA: Ahora solo inicializa los listeners fijos de la página
async function initDashboardListeners() {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  const userInfo = document.getElementById('user-info');
  if (userInfo && user) userInfo.textContent = user.name;

  inicializarModoOscuro();

  const managerActions = document.getElementById('manager-actions');
  if (user && user.role === 'manager') {
    if (managerActions) managerActions.style.display = 'block';
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('currentUser');
      window.location.hash = '#login';
      router();
    });
  }

  const createProjectBtn = document.getElementById('create-project-btn');
  if (createProjectBtn) {
    createProjectBtn.addEventListener('click', () => {
      state.currentProjectId = null;
      state.isReadOnlyMode = false;
      state.isStatusOnlyMode = false;
      window.location.hash = '#project-form';
    });
  }

  // --- ESCUCHADOR DEL BUSCADOR ---
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderDashboardData(e.target.value); // Llama a la carga con lo que escribe el usuario
    });
  }
    // --- AGREGA ESTO EN TU FUNCIÓN initDashboardListeners (Abajo del evento del buscador) ---
  const filtersContainer = document.getElementById('status-filters-container');
  if (filtersContainer && !filtersContainer.dataset.listenerAttached) {
    filtersContainer.dataset.listenerAttached = "true";
    
    filtersContainer.addEventListener('click', (e) => {
      const targetBtn = e.target.closest('.filter-btn');
      if (!targetBtn) return;

      // 1. Actualizar el estado global con el filtro seleccionado
      state.currentStatusFilter = targetBtn.getAttribute('data-status');

      // 2. Cambiar los estilos visuales de los botones (Activo vs Inactivo)
      filtersContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.className = "filter-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer bg-white text-slate-700 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/50";
      });
      // Pintamos el botón seleccionado de azul
      targetBtn.className = "filter-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500";

      // 3. Renderizar aplicando el buscador actual y el nuevo filtro de estado
      const actualSearch = document.getElementById('search-input')?.value || '';
      renderDashboardData(actualSearch);
    });
  }

  // Ejecutamos la carga inicial de datos al abrir la pantalla
  await renderDashboardData();

  // El listener de clicks en la tabla se queda igual (Tu código original)
  const tableBody = document.getElementById('projects-table-body');
  if (tableBody) {
    tableBody.addEventListener('click', async (e) => {
      const id = e.target.getAttribute('data-id');
      if (!id) return;

      if (e.target.classList.contains('delete-btn')) {
        const modal = document.getElementById('delete-modal');
        const modalContent = document.getElementById('delete-modal-content');
        const cancelBtn = document.getElementById('modal-cancel-btn');
        const confirmBtn = document.getElementById('modal-confirm-btn');
        // ... (Tu lógica del modal de eliminación continúa idéntica hacia abajo)

          if (modal && modalContent) {
            modal.classList.remove('opacity-0', 'pointer-events-none');
            setTimeout(() => modalContent.classList.remove('scale-95'), 10);

            const cerrarModal = () => {
              modalContent.classList.add('scale-95');
              modal.classList.add('opacity-0', 'pointer-events-none');
            };

            cancelBtn.onclick = cerrarModal;

            confirmBtn.onclick = async () => {
              cerrarModal();
              try {
                await fetch(`${state.API_URL}/projects/${id}`, { method: 'DELETE' });
                mostrarToast('Proyecto eliminado correctamente de la base de datos.', 'exito');
                router();
              } catch (err) {
                console.error(err);
                mostrarToast('Error al intentar eliminar el proyecto.', 'error');
              }
            };
          }
        }

        if (e.target.classList.contains('edit-btn')) {
          state.currentProjectId = id;
          state.isReadOnlyMode = false;
          state.isStatusOnlyMode = false;
          window.location.hash = '#project-form';
        }

        if (e.target.classList.contains('view-btn')) {
          state.currentProjectId = id;
          state.isReadOnlyMode = true;
          state.isStatusOnlyMode = false;
          window.location.hash = '#project-form';
        }

        if (e.target.classList.contains('status-btn')) {
          state.currentProjectId = id;
          state.isReadOnlyMode = false;
          state.isStatusOnlyMode = true;
          window.location.hash = '#project-form';
        }
      });
    }
  } 


// ==========================================
// 4. ESCUCHADORES DE EVENTOS (LISTENERS - VISTA FORMULARIO)
// ==========================================
async function initFormListeners() {
  const form = document.getElementById('project-form');
  const cancelBtn = document.getElementById('cancel-btn');
  const formTitle = document.getElementById('form-title');
  const saveBtn = document.getElementById('save-btn');
  const responsibleSelect = document.getElementById('p-responsible');

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => window.location.hash = '#dashboard');
  }

  try {
    const userResp = await fetch(`${state.API_URL}/users`);
    const allUsers = await userResp.json();
    const collaborators = allUsers.filter(u => u.role === 'collaborator');

    if (responsibleSelect) {
      responsibleSelect.innerHTML = '<option value="">-- Seleccione un responsable --</option>';
      collaborators.forEach(colab => {
        const option = document.createElement('option');
        option.value = colab.name;
        option.textContent = colab.name;
        responsibleSelect.appendChild(option);
      });
    }
  } catch (err) {
    console.error('Error al cargar colaboradores:', err);
  }

  if (state.currentProjectId) {
    try {
      const response = await fetch(`${state.API_URL}/projects/${state.currentProjectId}`);
      const project = await response.json();

      document.getElementById('p-name').value = project.name;
      document.getElementById('p-desc').value = project.description;
      document.getElementById('p-status').value = project.status;
      
      if (responsibleSelect) responsibleSelect.value = project.responsible;

      const baseDisabledClasses = ["disabled:opacity-60", "disabled:bg-zinc-100", "dark:disabled:bg-zinc-800", "disabled:cursor-not-allowed"];

      if (state.isReadOnlyMode) {
        formTitle.textContent = "Detalles del Proyecto";
        if (saveBtn) saveBtn.style.display = 'none'; 
        form.querySelectorAll('input, textarea, select').forEach(el => {
          el.disabled = true;
          el.classList.add(...baseDisabledClasses);
        });
      } else if (state.isStatusOnlyMode) {
        formTitle.textContent = "Actualizar Estado del Proyecto";
        
        const nameEl = document.getElementById('p-name');
        const descEl = document.getElementById('p-desc');
        
        nameEl.disabled = true;
        nameEl.classList.add(...baseDisabledClasses);
        
        descEl.disabled = true;
        descEl.classList.add(...baseDisabledClasses);
        
        if (responsibleSelect) {
          responsibleSelect.disabled = true;
          responsibleSelect.classList.add(...baseDisabledClasses);
        }
        document.getElementById('p-status').disabled = false;
      } else {
        formTitle.textContent = "Editar Proyecto";
      }
    } catch (err) {
      console.error(err);
    }
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.isReadOnlyMode) return;

      try {
        const origResp = await fetch(`${state.API_URL}/projects/${state.currentProjectId}`);
        let original = null;
        if (origResp.ok) original = await origResp.json();

        const defaultDate = new Date().toISOString().split('T')[0];

        const projectData = {
          name: state.isStatusOnlyMode ? original.name : document.getElementById('p-name').value,
          description: state.isStatusOnlyMode ? original.description : document.getElementById('p-desc').value,
          status: document.getElementById('p-status').value,
          responsible: state.isStatusOnlyMode ? original.responsible : responsibleSelect.value,
          createdAt: original ? original.createdAt : defaultDate
        };

        if (state.currentProjectId) {
          await fetch(`${state.API_URL}/projects/${state.currentProjectId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(projectData)
          });
          mostrarToast('Los cambios del proyecto se guardaron con éxito.', 'exito');
        } else {
          await fetch(`${state.API_URL}/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(projectData)
          });
          mostrarToast('Nuevo proyecto creado y asignado correctamente.', 'exito');
        }
        window.location.hash = '#dashboard';
      } catch (err) {
        console.error('Error al guardar datos:', err);
      }
    });
  }
}

// ==========================================
// 5. ORQUESTACIÓN GLOBAL Y ARRANQUE DE LA SPA
// ==========================================
// Inyectamos las funciones locales de inicialización en el módulo del router
configurarListeners(initLoginListeners, initDashboardListeners, initFormListeners);

window.addEventListener('hashchange', router);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', router);
} else {
  router();
}

