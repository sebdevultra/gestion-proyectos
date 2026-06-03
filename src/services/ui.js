
export function inicializarModoOscuro() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// NOTIFICACIÓN CORPORATIVA (TOAST)
// =====================================
export function mostrarToast(mensaje, tipo = 'error') {
  // Configurar colores dinámicos según el tipo de mensaje
  const esExito = tipo === 'exito';
  const colorBorde = esExito ? 'border-emerald-600' : 'border-rose-600';
  const icono = esExito ? '✅' : '⚠️';

  const toast = document.createElement('div');
  toast.className = `fixed bottom-5 right-5 z-50 max-w-sm w-full bg-white dark:bg-zinc-900 border-l-4 ${colorBorde} rounded-r-xl shadow-lg border border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between opacity-0 translate-y-4 transition-all duration-300 ease-out`;

  toast.innerHTML = `
    <div class="flex items-center space-x-3">
      <span class="text-lg">${icono}</span>
      <p class="text-sm font-medium text-slate-800 dark:text-zinc-200">${mensaje}</p>
    </div>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('opacity-0', 'translate-y-4');
  }, 10);

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
