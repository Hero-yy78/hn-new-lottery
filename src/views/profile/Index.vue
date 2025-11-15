<template>
  <div class="profile-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>会员资料</span>
          <div class="actions">
            <el-button type="primary" @click="goChangePwd">修改密码</el-button>
          </div>
        </div>
      </template>

      <el-descriptions :column="2" border class="mb-3">
        <el-descriptions-item label="账户">{{ user.account || '-' }}</el-descriptions-item>
        <el-descriptions-item label="UID">{{ user.uid || '-' }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ user.nickname || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户类型">{{ user.userType || '-' }}</el-descriptions-item>
        <el-descriptions-item label="余额">{{ (user.balance ?? 0).toString() }}</el-descriptions-item>
      </el-descriptions>

      <el-form :model="form" label-width="100px" style="max-width: 520px">
        <el-form-item label="修改昵称">
          <el-input v-model="form.nickname" maxlength="20" show-word-limit placeholder="请输入新昵称" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="saving" @click="onSave">保存</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import useUserStore from '@/stores/userStore';
import { editAgentNickname } from '@/api/agentApi';

const router = useRouter();
const store = useUserStore();
const user = computed(() => store.userInfo);

const form = reactive<{ nickname: string }>({ nickname: user.value.nickname || '' });
const saving = ref(false);

const goChangePwd = () => router.push('/change-password');

const onReset = () => { form.nickname = user.value.nickname || ''; };

const onSave = async () => {
  const newName = form.nickname?.trim();
  if (!newName) return;
  if (newName === user.value.nickname) return;
  saving.value = true;
  try {
    const uid = Number(store._uid || user.value.uid || 0);
    const { code, msg } = await editAgentNickname({ nickname: newName, userId: uid });
    if (code === 0) {
      // 更新本地 userStore 昵称
      store.setUserInfo({ ...user.value, nickname: newName } as UserInfo);
    } else {
      console.error('修改昵称失败', msg);
    }
  } finally {
    saving.value = false;
  }
};
</script>

<style scoped>
.profile-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mb-3 { margin-bottom: 12px; }
</style>

