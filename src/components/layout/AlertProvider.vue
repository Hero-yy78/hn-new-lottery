<template>
  <Alert
    v-model:visible="alertVisible"
    :title="alertOptions.title"
    :message="alertOptions.message"
    :type="alertOptions.type"
    :icon="alertOptions.icon"
    :showCancel="alertOptions.showCancel"
    :confirmText="alertOptions.confirmText"
    :cancelText="alertOptions.cancelText"
    @confirm="alertOptions.onConfirm"
    @cancel="alertOptions.onCancel"
  />
</template>

<script setup lang="ts">
import Alert from './Alert.vue'
import { alertVisible, alertOptions } from '@/composables/useAlert'
</script>