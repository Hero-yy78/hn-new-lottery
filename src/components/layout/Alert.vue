<template>
  <Transition name="fade">
    <div v-if="visible" class="alert-overlay" @click="handleOverlayClick">
      <div class="alert-container" @click.stop>
        <!-- 关闭按钮 -->
        <button v-if="closable" class="alert-close" @click="close">×</button>

        <!-- 图标 -->
        <div v-if="icon || type" class="alert-icon">
          <i :class="iconClass" v-if="icon"></i>
          <component v-else-if="iconComponent" :is="iconComponent" />
        </div>

        <!-- 标题 -->
        <div v-if="title" class="alert-title">{{ title }}</div>

        <!-- 内容 -->
        <div class="alert-content">
          <slot>
            {{ message }}
          </slot>
        </div>

        <!-- 按钮组 -->
        <div class="alert-buttons">
          <button
            v-if="showCancel"
            @click="handleCancel"
            :class="['alert-btn', cancelButtonClass]"
          >
            {{ cancelText }}
          </button>
          <button
            @click="handleConfirm"
            :class="['alert-btn', 'alert-btn-primary', confirmButtonClass]"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'

interface Props {
  visible?: boolean
  title?: string
  message?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  icon?: string
  closable?: boolean
  maskClosable?: boolean
  showCancel?: boolean
  confirmText?: string
  cancelText?: string
  confirmButtonClass?: string
  cancelButtonClass?: string
}

interface Emits {
  (e: 'update:visible', visible: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'close'): void
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  type: 'info',
  closable: true,
  maskClosable: true,
  showCancel: false,
  confirmText: '确定',
  cancelText: '取消',
  icon: ''
})

const emit = defineEmits<Emits>()

// 图标映射
const iconMap = {
  info: 'icon-info-circle',
  success: 'icon-check-circle',
  warning: 'icon-exclamation-circle',
  error: 'icon-close-circle'
}

// 图标颜色
const iconColorMap = {
  info: '#1890ff',
  success: '#52c41a',
  warning: '#faad14',
  error: '#ff4d4f'
}

const iconClass = computed(() => {
  return props.icon || iconMap[props.type]
})

const iconComponent = computed(() => {
  const iconMapComponent = {
    info: 'InfoCircle',
    success: 'CheckCircle',
    warning: 'ExclamationCircle',
    error: 'CloseCircle'
  }
  return iconMapComponent[props.type]
})

const close = () => {
  emit('update:visible', false)
  emit('close')
}

const handleConfirm = () => {
  emit('confirm')
  close()
}

const handleCancel = () => {
  emit('cancel')
  close()
}

const handleOverlayClick = () => {
  if (props.maskClosable) {
    close()
  }
}

// 键盘事件
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.visible) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.alert-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.alert-container {
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 20px;
  min-width: 300px;
  max-width: 500px;
  position: relative;
}

.alert-close {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 20px;
  width: 24px;
  height: 24px;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;
}

.alert-close:hover {
  color: #666;
}

.alert-icon {
  text-align: center;
  margin-bottom: 12px;
}

.alert-icon i {
  font-size: 32px;
  line-height: 1;
}

.alert-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  text-align: center;
  color: #333;
}

.alert-content {
  color: #666;
  margin-bottom: 20px;
  text-align: center;
  line-height: 1.5;
}

.alert-buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.alert-btn {
  padding: 6px 20px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
  color: #666;
}

.alert-btn:hover {
  border-color: #40a9ff;
  color: #40a9ff;
}

.alert-btn-primary {
  background: #1890ff;
  border-color: #1890ff;
  color: #fff;
}

.alert-btn-primary:hover {
  background: #40a9ff;
  border-color: #40a9ff;
  color: #fff;
}

/* 动画效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 内层动画 */
.fade-enter-active .alert-container,
.fade-leave-active .alert-container {
  transition: transform 0.3s;
}

.fade-enter-from .alert-container {
  transform: scale(0.9);
}

.fade-leave-to .alert-container {
  transform: scale(0.9);
}
</style>