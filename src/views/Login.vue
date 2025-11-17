<template>


  <div class="login-container">
    <el-card class="login-card">
      <div class="login-header">
        <div class="ep-logo">永旺</div>
        <h2 class="title">代理后台</h2>
      </div>

      <el-form ref="loginFormRef" :model="form" :rules="loginRules" class="login-form" @keyup.enter="handleLogin">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" clearable />
        </el-form-item>

        <el-form-item prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码" :prefix-icon="Lock" show-password />
        </el-form-item>


        <el-form-item class="login-button-item">
          <el-button type="primary" :loading="loading" @click="handleLogin" class="login-btn">
            登录
          </el-button>
        </el-form-item>

      </el-form>
    </el-card>
  </div>
</template>


<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/userStore'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const emit = defineEmits<{ 'login-success': [] }>()

const form = reactive({ username: '', password: '' })
const loading = ref(false)

// ----------------------
// 表单校验规则
// ----------------------
const loginRules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码必须至少6位', trigger: 'blur' },
  ],
});

const handleLogin = async () => {
  if (!form.username) { ElMessage.error('请输入用户名'); return }
  if (!form.password) { ElMessage.error('请输入密码'); return }
  loading.value = true
  try {
    const { code, msg } = await useUserStore().fetchUserInfo(form.username, form.password)
    if (code === 0) {
      emit('login-success')
      router.replace('/play/plw/one')
    } else {
      ElMessage.error(msg || '登录失败')
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* ----------------------
 * 容器和整体布局
 * ---------------------- */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  /* 确保占据整个视口 */
  height: 100vh;
  width: 100vw;
  /* 背景颜色或图片可以根据需要调整 */
  background-color: #f0f2f5;
  /* 模拟图片中的柔和阴影和背景效果 */
}

/* ----------------------
 * 登录卡片样式
 * ---------------------- */
.login-card {
  width: 400px;
  max-width: 90%;
  padding: 20px;
  border-radius: 8px;
  /* 轻微圆角 */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 柔和阴影 */
}

/* ----------------------
 * 头部样式 (Logo 和 Title)
 * ---------------------- */
.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.ep-logo {
  display: inline-block;
  font-size: 24px;
  font-weight: bold;
  color: var(--el-color-primary);
  /* Element Plus 主题蓝 */
  padding: 5px 10px;
  /* 简单模拟 logo 效果，实际应用中替换为图片 */
}

.title {
  font-size: 22px;
  font-weight: 500;
  color: #333;
  margin-top: 10px;
}

/* ----------------------
 * 表单样式
 * ---------------------- */
.login-form {
  margin-top: 20px;
}

/* 调整输入框和按钮的大小，使其更大气 */
.login-form :deep(.el-input__inner) {
  height: 40px;
}

.login-form :deep(.el-input__wrapper) {
  padding: 8px 15px;
}

/* 登录按钮样式 */
.login-button-item {
  margin-top: 30px;
  margin-bottom: 0;
}

.login-btn {
  width: 100%;
  height: 45px;
  font-size: 16px;
  letter-spacing: 1px;
}

/* 记住我/忘记密码 布局 */
.form-actions {
  margin-bottom: 20px;
  /* 确保 ElRow 内部对齐 */
  display: flex;
  align-items: center;
}

/* ----------------------
 * 社交登录样式
 * ---------------------- */
.social-login {
  text-align: center;
  margin-top: 20px;
}

.social-icons {
  margin-top: 15px;
}

.social-icons .el-button {
  margin: 0 5px;
}
</style>
