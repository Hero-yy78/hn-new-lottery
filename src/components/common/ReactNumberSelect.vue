<template>
  <div class="react-number-select" ref="selectRef" :class="{ 'is-editing': isOpen }">
    <div
      class="select-input-wrapper"
      @click="toggleDropdown"
      :class="{ 'is-open': isOpen, 'is-disabled': disabled }"
    >
      <input
        ref="inputRef"
        type="number"
        class="select-input"
        :value="displayValue"
        @input="handleInput"
        @blur="handleBlur"
        @keydown="handleKeydown"
        :step="step"
        :min="min"
        :max="max"
        :disabled="disabled"
        :placeholder="placeholder"
      />
      <span class="select-arrow" :class="{ 'is-open': isOpen }">
        <svg width="12" height="8" viewBox="0 0 12 8">
          <path d="M6 8L0 0h12z" fill="currentColor"/>
        </svg>
      </span>
    </div>

    <transition name="dropdown">
      <div v-if="isOpen" class="select-dropdown" @click.stop>
        <div class="dropdown-options">
          <div
            v-for="option in filteredOptions"
            :key="option"
            class="dropdown-option"
            :class="{ 'is-selected': Math.abs(option - currentValue) < 0.001 }"
            @click="selectOption(option)"
          >
            {{ formatNumber(option) }}
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'

interface Props {
  modelValue: number
  options?: number[]
  min?: number
  max?: number
  step?: number
  precision?: number
  disabled?: boolean
  placeholder?: string
  generateOptions?: (max: number) => number[]
  remainEat?: number // 新增属性，用于接收剩余可吃值
}

interface Emits {
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number): void
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  min: 0,
  max: Infinity,
  step: 0.001,
  precision: 3,
  disabled: false,
  placeholder: '请输入',
  remainEat: 0
})

const emit = defineEmits<Emits>()

const isOpen = ref(false)
const inputRef = ref<HTMLInputElement>()
const selectRef = ref<HTMLElement>()
const currentValue = ref(props.modelValue)

// 生成选项
const generatedOptions = computed(() => {
  if (props.generateOptions) {
    return props.generateOptions(props.remainEat)
  }

  if (props.options.length > 0) {
    return props.options
  }

  // 默认生成选项
  const max = Number(props.remainEat) || 100
  const options: number[] = []
  const step = max / 100
  for (let i = 0; i <= 100; i++) {
    options.push(parseFloat((i * step).toFixed(props.precision)))
  }
  return options
})

// 过滤选项
const filteredOptions = computed(() => {
  return generatedOptions.value
})

// 显示值
const displayValue = computed(() => {
  // 始终显示值，包括0
  return currentValue.value === 0 ? '0.000' : formatNumber(currentValue.value)
})

// 格式化数字
const formatNumber = (num: number): string => {
  return num.toFixed(props.precision)
}

// 切换下拉菜单
const toggleDropdown = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      inputRef.value?.focus()
    })
  }
}

// 选择选项
const selectOption = (value: number) => {
  currentValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
  isOpen.value = false
}

// 处理输入
const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  let value = parseFloat(target.value)

  // 接受空值作为0的情况
  if (isNaN(value) || target.value === '') {
    currentValue.value = 0
    emit('update:modelValue', 0)
    emit('change', 0)
    return
  }

  // 限制在最小值和最大值之间
  if (value < props.min) value = props.min
  if (value > props.max) value = props.max

  // 保留指定精度
  value = parseFloat(value.toFixed(props.precision))

  currentValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}

// 处理失焦
const handleBlur = () => {
  setTimeout(() => {
    isOpen.value = false
  }, 200)
}

// 处理键盘事件
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === 'Escape') {
    isOpen.value = false
    inputRef.value?.blur()
  }
}

// 点击外部关闭下拉菜单
watch(isOpen, (open) => {
  if (open) {
    const handleClickOutside = (e: MouseEvent) => {
      if (!selectRef.value?.contains(e.target as Node)) {
        isOpen.value = false
        document.removeEventListener('click', handleClickOutside)
      }
    }
    setTimeout(() => {
      document.addEventListener('click', handleClickOutside)
    }, 0)
  }
})

// 监听外部值变化
watch(() => props.modelValue, (newValue) => {
  currentValue.value = newValue
})
</script>

<style scoped lang="scss">
.react-number-select {
  position: relative;
  width: 100%;
  user-select: none;
  text-align: center; // 保证组件内部居中
}

.select-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover:not(.is-disabled) {
    border-color: #4a90e2;
  }

  &.is-open {
    border-color: #4a90e2;
    border-width: 2px;
  }

  &.is-disabled {
    cursor: not-allowed;
    background-color: #f5f5f5;
    opacity: 0.6;
  }
}

.select-input {
  flex: 1;
  width: 100%;
  height: 100%;
  padding: 1px 20px 1px 4px;
  border: none;
  background: transparent;
  font-size: 13px;
  text-align: center;
  outline: none;

  &[disabled] {
    cursor: not-allowed;
    background-color: transparent;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  -moz-appearance: textfield;
}

.select-arrow {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  color: #333;
  transition: transform 0.3s ease;
  pointer-events: none;

  &.is-open {
    transform: translateY(-50%) rotate(180deg);
  }
}

.select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: 200px;
  overflow: auto;
  background: #fff;
  border: 1px solid #d0ddec;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  margin-top: 2px;
}

.dropdown-options {
  .dropdown-option {
    padding: 4px 8px;
    font-size: 13px;
    text-align: center;
    cursor: pointer;
    transition: background-color 0.2s ease;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      background-color: #e6f3ff;
    }

    &.is-selected {
      background-color: #4a90e2;
      color: #fff;
    }
  }
}

// 下拉动画
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>