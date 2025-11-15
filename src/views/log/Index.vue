<template>
  <div class="logs-index">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>日志</span>
        </div>
      </template>

      <el-tabs v-model="active" @tab-change="onTab">
        <el-tab-pane label="我的账变" name="mine" />
        <el-tab-pane label="下级账变" name="lower" />
      </el-tabs>

      <router-view />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const active = computed({
  get: () => (route.path.includes('/log/lower') ? 'lower' : 'mine'),
  set: (val: string) => {
    const to = val === 'lower' ? '/log/lower' : '/log/mine';
    if (route.path !== to) router.push(to);
  },
});

const onTab = (name: string | number) => {
  const val = String(name);
  active.value = val;
};

onMounted(() => {
  if (route.path === '/log') {
    router.replace('/log/mine');
  }
});
</script>

<style scoped>
.logs-index .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Customize Element Plus tabs nav inside scoped SFC */
:deep(.el-tabs__nav) {
  padding-left: 8px; /* example tweak; adjust as needed */
}
</style>
