// ==========================================
// VISTAS EN TEXTO PLANO (SLATE/ZINC + DARK MODE)
// ==========================================

export const loginView = `
  <div class="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 transition-colors duration-300">
    <div class="max-w-md w-full bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800 p-8 space-y-6">
      <div class="text-center">
        <h2 class="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">¡Bienvenido de vuelta!</h2>
        <p class="text-sm text-slate-500 dark:text-zinc-400 mt-2">Ingresa tus credenciales corporativas</p>
      </div>
      
      <form id="login-form" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Correo Corporativo</label>
          <input type="email" id="email" placeholder="ejemplo@empresa.com" required 
            class="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100">
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Contraseña</label>
          <input type="password" id="password" placeholder="••••••••" required 
            class="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100">
        </div>
        
        <button type="submit" 
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer">
          Iniciar Sesión
        </button>
      </form>
      
      <p id="error-msg" class="text-sm text-rose-600 font-medium text-center h-5"></p>
    </div>
  </div>
`;
export const dashboardView = `
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
    <nav class="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-xs sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        <div class="flex items-center space-x-3">
          <div class="bg-blue-600 text-white p-2 rounded-lg font-bold shadow-sm shadow-blue-500/30">GP</div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Gestión de Proyectos</h1>
        </div>
        <div class="flex items-center space-x-4">
          <button id="theme-toggle" class="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 hover:opacity-90 transition-all cursor-pointer text-sm">
            <span class="hidden dark:inline">☀️ Claro</span>
            <span class="inline dark:hidden">🌙 Oscuro</span>
          </button>
          
          <div class="text-right hidden sm:block">
            <p id="user-info" class="text-sm font-semibold text-slate-700 dark:text-zinc-300"></p>
            <p class="text-xs text-slate-400 dark:text-zinc-500">Sesión Activa</p>
          </div>
          <button id="logout-btn" 
            class="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-300 text-sm font-medium py-2 px-4 rounded-lg transition-all cursor-pointer">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>

        <!-- Contenido Principal -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <!-- 🌟 NUEVO: Contenedor dinámico para las estadísticas del Manager -->
      <div id="manager-stats" class="grid grid-cols-1 md:grid-cols-3 gap-5" style="display: none;"></div>

      <!-- Sección Manager (Botón crear) -->
      <div id="manager-actions" style="display: none;">
        <button id="create-project-btn" 
 
          class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-5 rounded-lg shadow-sm shadow-blue-500/10 transition-all flex items-center space-x-2 cursor-pointer">
          <span>+ Crear Nuevo Proyecto</span>
        </button>
      </div>

      <div class="bg-white dark:bg-zinc-900 rounded-xl shadow-xs border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div class="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">Panel de Control Interno</h3>
          <p class="text-sm text-slate-400 dark:text-zinc-400 mt-1">Listado dinámico de asignaciones y estados.</p>
        </div>
        
        <div class="overflow-x-auto w-full block">
        <div class="mb-4">
  <input 
    type="text" 
    id="search-input" 
    placeholder="Buscar proyectos..." 
    class="w-full max-w-md mt-5 px-4 py-2 m text-sm text-slate-900 bg-white border border-zinc-200 rounded-lg shadow-xs focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 dark:bg-zinc-900 dark:border-zinc-800"
  />
  <div class="flex items-center gap-2 my-5 " id="status-filters-container">
  <button data-status="Todos" class="filter-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500">
    Todos
  </button>
  <button data-status="En Progreso" class="filter-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer bg-white text-slate-700 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/50">
    En Progreso
  </button>
  <button data-status="Completado" class="filter-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer bg-white text-slate-700 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/50">
    Completado
  </button>
</div>

</div>

          <table class="w-full text-left border-collapse table-auto">
            <thead>
              <tr class="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                <th class="px-6 py-4">Proyecto</th>
                <th class="px-6 py-4">Descripción</th>
                <th class="px-6 py-4">Estado</th>
                <th class="px-6 py-4">Creación</th>
                <th class="px-6 py-4">Responsable</th>
                <th class="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="projects-table-body" class="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm text-slate-600 dark:text-zinc-300">
              <!-- JS dinámico -->
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
    <!-- Modal de Confirmación de Borrado Estilo Slate/Zinc -->
    <div id="delete-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs opacity-0 pointer-events-none transition-opacity duration-200">
      <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl max-w-sm w-full p-6 shadow-xl scale-95 transition-transform duration-200" id="delete-modal-content">
        <div class="flex items-center space-x-3 text-rose-600">
          <span class="text-2xl">🗑️</span>
          <h4 class="text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">¿Eliminar proyecto?</h4>
        </div>
        <p class="text-sm text-slate-500 dark:text-zinc-400 mt-2">Esta acción no se puede deshacer. El proyecto se borrará permanentemente de la base de datos corporativa.</p>
        <div class="mt-6 flex justify-end space-x-3">
          <button id="modal-cancel-btn" class="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-300 transition-colors cursor-pointer">
            Cancelar
          </button>
          <button id="modal-confirm-btn" class="px-4 py-2 text-sm font-medium rounded-lg bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors cursor-pointer">
            Eliminar
          </button>
        </div>
      </div>
    </div>

`;
export const projectFormView = `
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center py-12 px-4 transition-colors duration-300">
    <div class="max-w-xl w-full bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
      <div class="bg-zinc-900 dark:bg-black px-6 py-4 text-white">
        <h2 id="form-title" class="text-xl font-bold tracking-tight">Formulario de Proyecto</h2>
      </div>
      
      <form id="project-form" class="p-6 space-y-4">
        <div>
          <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Nombre del Proyecto</label>
          <input type="text" id="p-name" required 
            class="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100">
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Descripción Breve</label>
          <textarea id="p-desc" required rows="3"
            class="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100 resize-none"></textarea>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Estado Operativo</label>
            <select id="p-status" 
              class="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100">
              <option value="Pendiente">Pendiente</option>
              <option value="En Progreso">En Progreso</option>
              <option value="Completado">Completado</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-semibold text-slate-700 dark:text-zinc-300 mb-1">Responsable Especialista</label>
            <select id="p-responsible" required 
              class="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-slate-100">
              <!-- JS Dinámico -->
            </select>
          </div>
        </div>
        
        <div class="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end space-x-3">
          <button type="button" id="cancel-btn" 
            class="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-300 font-medium py-2 px-4 rounded-lg transition-all cursor-pointer">
            Volver al Panel
          </button>
          <button type="submit" id="save-btn" 
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded-lg shadow-sm shadow-blue-500/10 transition-all cursor-pointer">
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  </div>
`;