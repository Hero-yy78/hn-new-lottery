import { ref } from 'vue'

export interface AlertOptions {
  title?: string
  message?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  icon?: string
  showCancel?: boolean
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  onCancel?: () => void
}

// 全局alert状态
export const alertVisible = ref(false)
export const alertOptions = ref<AlertOptions>({})

/**
 * 显示警告框
 * @param message 消息内容
 * @param options 配置选项
 */
export const showAlert = (message: string, options?: AlertOptions) => {
  alertVisible.value = true
  alertOptions.value = {
    message,
    type: 'info',
    title: '提示',
    ...options
  }
}

/**
 * 显示确认框
 * @param message 消息内容
 * @param options 配置选项
 */
export const showConfirm = (message: string, options?: AlertOptions): Promise<boolean> => {
  return new Promise((resolve) => {
    alertVisible.value = true
    alertOptions.value = {
      message,
      type: 'warning',
      title: '确认',
      showCancel: true,
      onConfirm: () => resolve(true),
      onCancel: () => resolve(false),
      ...options
    }
  })
}

/**
 * 自动隐藏的消息提示
 * @param message 消息内容
 * @param type 类型
 * @param duration 显示时长(ms)
 */
export const showToast = (message: string, type: AlertOptions['type'] = 'info', duration = 3000) => {
  alertVisible.value = true
  alertOptions.value = {
    message,
    type,
    showCancel: false,
    closable: false
  }

  setTimeout(() => {
    alertVisible.value = false
  }, duration)
}

// 导出弹框方法
export const alert = showAlert
export const confirm = showConfirm
export const toast = showToast