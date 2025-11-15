<template>
  <div class="change-password-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>修改密码</span>
        </div>
      </template>

      <el-alert
        title="密码需至少 8 位，包含至少 2 个英文字母，且需包含数字或符号；不得包含 4 个连续相同字符或连续数字（如 1234、4321）。"
        type="info"
        show-icon
        class="mb-3"
      />

      <el-form :model="formData" label-width="120px" @submit.prevent style="max-width: 520px">
        <el-form-item label="原始密码">
          <el-input v-model="formData.password" type="password" show-password placeholder="请输入原始密码" maxlength="50" />
        </el-form-item>
        <el-form-item label="新设密码">
          <el-input v-model="formData.newPassword" type="password" show-password placeholder="请输入新密码" maxlength="50" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="formData.confirmPassword" type="password" show-password placeholder="请再次输入新密码" maxlength="50" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleSubmit">确认修改</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import { changePassword } from '@/api/userApi';
import { showAlert } from '@/composables/useAlert';

const loading = ref(false);
const formData = reactive({
  password: '',
  newPassword: '',
  confirmPassword: ''
});

// 统一消息提示（优先 Element Plus）
const showMessage = (msg: string, type: 'error' | 'success' = 'error') => {
  try { (type === 'success' ? ElMessage.success : ElMessage.error)(msg); } catch { showAlert(msg, { type }); }
};

// 密码规则验证
const validatePassword = (password: string): boolean => {
  // 长度
  if (password.length < 8) {
    showMessage('密码长度至少为 8 位');
    return false;
  }

  // 至少包含 2 个英文字母
  const letterCount = (password.match(/[a-zA-Z]/g) || []).length;
  if (letterCount < 2) {
    showMessage('至少包含 2 个英文字母');
    return false;
  }

  // 必须包含数字或符号
  if (!/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    showMessage('需包含数字或符号');
    return false;
  }

  // 禁止 4 位及以上相同字符连续
  for (let i = 0; i < password.length - 3; i++) {
    if (password[i] === password[i + 1] && password[i] === password[i + 2] && password[i] === password[i + 3]) {
      showMessage('不得包含 4 个及以上连续相同字符');
      return false;
    }
  }

  // 禁止连续升序/降序数字
  const sequences = ['0123', '1234', '2345', '3456', '4567', '5678', '6789', '7890'];
  for (const seq of sequences) {
    if (password.includes(seq) || password.includes(seq.split('').reverse().join(''))) {
      showMessage('不得包含连续数字（如 1234 或 4321）');
      return false;
    }
  }

  return true;
};

const handleSubmit = async () => {
  // 基础校验
  if (!formData.password) {
    showMessage('请输入原始密码');
    return;
  }

  if (!formData.newPassword) {
    showMessage('请输入新密码');
    return;
  }

  if (!formData.confirmPassword) {
    showMessage('请确认新密码');
    return;
  }

  // 一致性校验
  if (formData.newPassword !== formData.confirmPassword) {
    showMessage('两次输入的新密码不一致');
    return;
  }

  // 不能与原密码相同
  if (formData.password === formData.newPassword) {
    showMessage('新密码不能与原密码相同');
    return;
  }

  // 规则校验
  if (!validatePassword(formData.newPassword)) {
    return;
  }

  loading.value = true;

  try {
    const result = await changePassword({
      password: formData.password,
      newPassword: formData.newPassword
    });

    if (result && result.code === 0) {
      showMessage('密码修改成功', 'success');
      // 清空表单
      formData.password = '';
      formData.newPassword = '';
      formData.confirmPassword = '';
    } else {
      showMessage(result?.msg || '密码修改失败');
    }
  } catch (error: any) {
    // axios 返回的错误信息
    const errorMsg = error?.message || error?.response?.data?.msg || '请求失败，请稍后再试';
    showMessage(errorMsg);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.change-password-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mb-3 { margin-bottom: 12px; }
</style>

