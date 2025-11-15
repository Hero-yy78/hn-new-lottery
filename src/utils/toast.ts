export interface ToastOptions {
  message: string;
  duration?: number;
  type?: 'error' | 'warning' | 'success' | 'info';
}

// 简单的toast实现，可以根据需要替换为UI库的toast组件
class Toast {
  private container: HTMLDivElement | null = null;
  private timer: number | null = null;

  private createContainer() {
    if (this.container) return;

    this.container = document.createElement('div');
    this.container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      max-width: 300px;
    `;
    document.body.appendChild(this.container);
  }

  private createToastElement(options: ToastOptions): HTMLDivElement {
    const toast = document.createElement('div');
    const bgColor = this.getBackgroundColor(options.type);

    toast.style.cssText = `
      padding: 12px 16px;
      margin-bottom: 10px;
      background: ${bgColor};
      color: white;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      animation: toast-in 0.3s ease;
      border: 1px solid rgba(255,255,255,0.1);
    `;

    toast.textContent = options.message;

    // 添加动画样式
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        @keyframes toast-in {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes toast-out {
          from { opacity: 1; transform: translateX(0); }
          to { opacity: 0; transform: translateX(100%); }
        }
      `;
      document.head.appendChild(style);
    }

    return toast;
  }

  private getBackgroundColor(type?: string): string {
    switch (type) {
      case 'error': return '#f5222d';
      case 'warning': return '#faad14';
      case 'success': return '#52c41a';
      case 'info': return '#1890ff';
      default: return '#666';
    }
  }

  show(options: ToastOptions) {
    this.createContainer();
    if (!this.container) return;

    const toastElement = this.createToastElement(options);
    this.container.appendChild(toastElement);

    // 自动移除
    const duration = options.duration || 3000;
    setTimeout(() => {
      toastElement.style.animation = 'toast-out 0.3s ease';
      setTimeout(() => {
        toastElement.remove();
        if (this.container && this.container.children.length === 0) {
          this.container.remove();
          this.container = null;
        }
      }, 300);
    }, duration);
  }

  success(message: string, duration?: number) {
    this.show({ message, type: 'success', duration });
  }

  error(message: string, duration?: number) {
    this.show({ message, type: 'error', duration });
  }

  warning(message: string, duration?: number) {
    this.show({ message, type: 'warning', duration });
  }

  info(message: string, duration?: number) {
    this.show({ message, type: 'info', duration });
  }
}

export const toast = new Toast();

// 导出快捷方法
export const showError = (message: string) => toast.error(message);
export const showSuccess = (message: string) => toast.success(message);