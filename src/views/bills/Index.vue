<template>
  <div class="bills-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>历史账单</span>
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

      <el-table :data="rows" v-loading="loading" border>
        <el-table-column prop="label" label="角色" width="120" />
        <el-table-column prop="betAmount" label="总投注" min-width="120" />
        <el-table-column prop="betCount" label="总注数" width="120" />
        <el-table-column prop="winAmount" label="中奖金额" min-width="120" />
        <el-table-column prop="rebateAmount" label="返点金额" min-width="120" />
        <el-table-column prop="profitAmount" label="盈亏" min-width="120" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useGameStore } from '@/stores/game';
import dayjs from 'dayjs';
import { reportAll } from '@/api/agentApi';

type Amount = {
  betAmount?: string;
  betCount?: string | number;
  winAmount?: string;
  rebateAmount?: string;
  profitAmount?: string;
}

const gameStore = useGameStore();
const games = computed(() => gameStore.list);
const loading = ref(false);

const form = reactive<{ lotteryId?: number; type: number; startTime?: string; endTime?: string }>({
  lotteryId: undefined,
  type: 1,
});

const dateRange = ref<[Date, Date] | null>([new Date(), new Date()]);

const rows = ref<Array<Amount & { label: string }>>([]);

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
    const { code, data } = await reportAll({
      lotteryId: form.lotteryId!,
      type: form.type,
      startTime,
      endTime,
    } as any);
    if (code === 0 && data) {
      const labelMap: Record<string, string> = { hy: '会员', dl: '代理', zd: '总代', pt: '平台' };
      const r: Array<Amount & { label: string }> = [];
      for (const k of Object.keys(labelMap)) {
        const v = (data.result as any)?.[k] as Amount | undefined;
        if (v) r.push({ label: labelMap[k], ...v });
      }
      rows.value = r;
    } else {
      rows.value = [];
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
.bills-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mb-3 {
  margin-bottom: 12px;
}
</style>

