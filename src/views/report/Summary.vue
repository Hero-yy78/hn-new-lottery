<template>
  <div class="report-summary-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>（总）报表</span>
        </div>
      </template>

      <el-form :inline="true" :model="form" class="mb-3">
        <el-form-item label="彩种">
          <el-select v-model="form.lotteryId" placeholder="选择彩种" style="width: 200px">
            <el-option v-for="g in games" :key="g.id" :label="g.name" :value="g.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type" style="width: 120px">
            <el-option :value="1" label="日报" />
            <el-option :value="2" label="周报" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期范围">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            unlink-panels
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 300px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch" :loading="loading">查询</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-descriptions title="汇总" :column="5" border v-if="summary">
        <el-descriptions-item label="总投注">{{ summary.betAmount || '-' }}</el-descriptions-item>
        <el-descriptions-item label="总注数">{{ summary.betCount || '-' }}</el-descriptions-item>
        <el-descriptions-item label="中奖金额">{{ summary.winAmount || '-' }}</el-descriptions-item>
        <el-descriptions-item label="返点金额">{{ summary.rebateAmount || '-' }}</el-descriptions-item>
        <el-descriptions-item label="盈亏">{{ summary.profitAmount || '-' }}</el-descriptions-item>
      </el-descriptions>

      <el-table :data="rows" v-loading="loading" border row-key="userId" class="mt-3">
        <el-table-column type="expand">
          <template #default="{ row }">
            <el-table :data="row.details || []" border size="small">
              <el-table-column prop="username" label="用户名" width="140" />
              <el-table-column prop="userId" label="用户ID" width="110" />
              <el-table-column prop="betAmount" label="总投注" min-width="120" />
              <el-table-column prop="betCount" label="总注数" width="120" />
              <el-table-column prop="winAmount" label="中奖金额" min-width="120" />
              <el-table-column prop="rebateAmount" label="返点金额" min-width="120" />
              <el-table-column prop="profitAmount" label="盈亏" min-width="120" />
            </el-table>
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" width="160" />
        <el-table-column prop="userId" label="用户ID" width="120" />
        <el-table-column prop="betAmount" label="总投注" min-width="120" />
        <el-table-column prop="betCount" label="总注数" width="120" />
        <el-table-column prop="winAmount" label="中奖金额" min-width="120" />
        <el-table-column prop="rebateAmount" label="返点金额" min-width="120" />
        <el-table-column prop="profitAmount" label="盈亏" min-width="120" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="loadChildren(row)">查看下级</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import dayjs from 'dayjs';
import { useGameStore } from '@/stores/game';
import useUserStore from '@/stores/userStore';
import { reportGroupBetByDay } from '@/api/agentApi';

type Sum = {
  betAmount?: string;
  betCount?: number | string;
  profitAmount?: string;
  rebateAmount?: string;
  winAmount?: string;
}

type Row = Sum & { username: string; userId: number; details?: Row[] };

const gameStore = useGameStore();
const games = computed(() => gameStore.list);
const userStore = useUserStore();

const loading = ref(false);
const summary = ref<Sum | null>(null);
const rows = ref<Row[]>([]);

const form = reactive<{ lotteryId?: number; type: number }>({
  lotteryId: undefined,
  type: 1,
});

const dateRange = ref<[Date, Date] | null>([new Date(), new Date()]);

const toRangeStrings = (range: [Date, Date] | null) => {
  if (!range) return { startTime: undefined, endTime: undefined } as const;
  const [start, end] = range;
  return {
    startTime: dayjs(start).format('YYYY-MM-DD 00:00:00'),
    endTime: dayjs(end).format('YYYY-MM-DD 23:59:59'),
  } as const;
};

const fetchData = async () => {
  if (!form.lotteryId) return;
  loading.value = true;
  try {
    const { startTime, endTime } = toRangeStrings(dateRange.value);
    const { code, data } = await reportGroupBetByDay({
      lotteryId: form.lotteryId!,
      uid: Number(userStore._uid),
      type: form.type,
      startTime,
      endTime,
    } as any);
    if (code === 0 && data) {
      summary.value = data.results as Sum;
      rows.value = (data.details || []) as Row[];
    } else {
      summary.value = null;
      rows.value = [];
    }
  } finally {
    loading.value = false;
  }
};

const loadChildren = async (row: Row) => {
  if (row.details && row.details.length) return; // 已有数据
  loading.value = true;
  try {
    const { startTime, endTime } = toRangeStrings(dateRange.value);
    const { code, data } = await reportGroupBetByDay({
      lotteryId: form.lotteryId!,
      uid: row.userId,
      type: form.type,
      startTime,
      endTime,
    } as any);
    if (code === 0 && data) {
      row.details = (data.details || []) as Row[];
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => fetchData();
const onReset = () => {
  form.type = 1;
  dateRange.value = [new Date(), new Date()];
  if (gameStore.current?.id) form.lotteryId = gameStore.current.id;
  fetchData();
};

onMounted(async () => {
  if (!gameStore.list.length) {
    await gameStore.load();
  }
  form.lotteryId = gameStore.current?.id || games.value[0]?.id;
  await fetchData();
});

watch(() => gameStore.current?.id, (id) => {
  if (id && !form.lotteryId) {
    form.lotteryId = id;
  }
});
</script>

<style scoped>
.report-summary-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mb-3 { margin-bottom: 12px; }
.mt-3 { margin-top: 12px; }
</style>

