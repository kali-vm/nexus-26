(function () {
  const style = document.createElement('style');
  style.textContent = `
    .nx-toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: calc(100vw - 48px);
    }
    .nx-toast {
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(14px);
      color: #0f172a;
      border: 1px solid rgba(15, 23, 42, 0.1);
      border-left: 4px solid #0284c7;
      padding: 14px 18px;
      border-radius: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);
      animation: nxSlideIn 0.25s ease forwards;
    }
    .nx-toast.success { border-left-color: #059669; }
    .nx-toast.error { border-left-color: #dc2626; }
    @keyframes nxSlideIn {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 640px) {
      .nx-toast-container { right: 16px; left: 16px; bottom: 16px; max-width: none; }
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement('div');
  container.className = 'nx-toast-container';
  document.body.appendChild(container);

  window.showToast = function (message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `nx-toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  };
})();