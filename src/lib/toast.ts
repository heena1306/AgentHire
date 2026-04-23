import ReactDOM from 'react-dom/client';
import { Toast } from '../ui/Toast';

type ToastType = 'success' | 'error' | 'info';

let timeoutId: ReturnType<typeof setTimeout>;

export function showToast(message: string, type: ToastType = 'success', duration = 4000) {
  // Clear previous toast
  if (timeoutId) clearTimeout(timeoutId);
  
  // Create toast container if not exists
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  container.appendChild(toast);

  const root = ReactDOM.createRoot(toast);
  root.render(React.createElement(Toast, { message, type, duration }));

  timeoutId = setTimeout(() => {
    container?.removeChild(toast);
    if (container && container.children.length === 0) {
      container.remove();
    }
  }, duration);
}

