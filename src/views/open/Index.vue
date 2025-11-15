<template>
  <div class="open-numbers-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>开奖号码</span>
          <div class="actions">
            <el-select v-model="lotteryId" placeholder="选择彩种" style="width: 200px" @change="reload">
              <el-option v-for="g in games" :key="g.id" :label="g.name" :value="g.id" />
            </el-select>
            <el-button @click="reload" :loading="loading">刷新</el-button>
          </div>
        </div>
      </template>

      <div class="current-box" v-if="current">
        <el-descriptions title="最新开奖" :column="3" border>
          <el-descriptions-item label="期号">{{ current.issue || '-' }}</el-descriptions-item>
          <el-descriptions-item label="开奖号码">{{ current.openCode || '-' }}</el-descriptions-item>
          <el-descriptions-item label="开奖时间">{{ current.openTime || '-' }}</el-descriptions-item>
        </el-descriptions>
      </div>

      <el-table :data="list" v-loading="loading" border class="mt-3">
        <el-table-column prop="issue" label="期号" width="140" />
        <el-table-column prop="openCode" label="开奖号码" min-width="160" />
        <el-table-column prop="openTime" label="开奖时间" width="180" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useGameStore } from '@/stores/game';
import { lotteryOpenResult, lotteryHistory } from '@/api/lotteryApi';

type Item = { issue: string; openCode: string; openTime: string };

const gameStore = useGameStore();
const games = computed(() => gameStore.list);

const lotteryId = ref<number | undefined>(undefined);
const loading = ref(false);
const current = ref<Item | null>(null);
const list = ref<Item[]>([]);

const load = async () => {
  if (!lotteryId.value) return;
  loading.value = true;
  try {
    const cur = await lotteryOpenResult(Number(lotteryId.value));
    const curData = (cur?.data || cur) as any;
    if (curData) {
      current.value = {
        issue: curData.issue || curData.currentIssue || curData.no || '',
        openCode: curData.openCode || curData.code || '',
        openTime: curData.openTime || curData.time || '',
      } as Item;
    }

    const his = await lotteryHistory(Number(lotteryId.value), 30);
    const hisData = (his?.data || his) as any;
    const rows: Item[] = (hisData?.list || hisData || []).map((x: any) => ({
      issue: x.issue || x.no || '',
      openCode: x.openCode || x.code || '',
      openTime: x.openTime || x.time || '',
    }));
    list.value = rows;
  } finally {
    loading.value = false;
  }
};

const reload = () => load();

onMounted(async () => {
  if (!gameStore.list.length) {
    await gameStore.load();
  }
  lotteryId.value = gameStore.current?.id || games.value[0]?.id;
  await load();
});

watch(() => gameStore.current?.id, (id) => {
  if (!lotteryId.value && id) {
    lotteryId.value = id;
    load();
  }
});
</script>

<style scoped>
.open-numbers-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mt-3 { margin-top: 12px; }
.actions { display: flex; gap: 12px; }
</style>

