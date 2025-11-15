<template>
  <div class="orders-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>下单明细</span>
          <div class="actions">
            <el-select v-model="query.lotteryId" placeholder="选择彩种" style="width: 180px" @change="reload">
              <el-option v-for="g in games" :key="g.id" :label="g.name" :value="g.id" />
            </el-select>
            <el-button type="primary" @click="reload">刷新</el-button>
          </div>
        </div>
      </template>

      <el-table :data="rows" v-loading="loading" border style="width: 100%">
        <el-table-column prop="issue" label="期号" width="120" />
        <el-table-column prop="play_type_name" label="玩法" min-width="120" />
        <el-table-column prop="bet_count" label="注数" width="80" />
        <el-table-column prop="single_bet_amount" label="单注金额" width="100" />
        <el-table-column prop="total_amount" label="下注金额" width="120" />
        <el-table-column prop="win_amount" label="中奖金额" width="120" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            {{ statusText(row.status) }}
          </template>
        </el-table-column>
        <el-table-column prop="create_time" label="下单时间" width="170" />
        <el-table-column prop="openCode" label="开奖号码" min-width="120" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-popconfirm title="确认撤销该注单？" @confirm="onCancel(row)">
              <template #reference>
                <el-button link type="danger" :disabled="!canCancel(row.status)">撤单</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <div class="pager">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :current-page="page"
          :page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          @current-change="onPageChange"
          @size-change="onSizeChange"
        />
      </div>
    </el-card>
  </div>
  
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, computed, watch } from 'vue';
import { lotteryBetHistory, lotteryCancelOrder } from '@/api/lotteryApi';
import { orderStatus } from '@/constants';
import { useGameStore } from '@/stores/game';
import type { BetHistoryItem } from '@/types/lottery';

const gameStore = useGameStore();
const games = computed(() => gameStore.list);

const loading = ref(false);
const rows = ref<BetHistoryItem[]>([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(20);

const query = reactive<{ lotteryId?: number }>({});

const load = async () => {
  loading.value = true;
  try {
    const params: any = { page: page.value, limit: pageSize.value };
    if (query.lotteryId) params.lotteryId = query.lotteryId;
    const res = await lotteryBetHistory(params);
    if ((res as any).code === 0 && res.data) {
      rows.value = res.data.list || [];
      total.value = res.data.total || 0;
      // 服务器可能返回当前页/每页
      page.value = (res.data as any).page || page.value;
      pageSize.value = (res.data as any).pageSize || pageSize.value;
    } else {
      rows.value = [];
      total.value = 0;
    }
  } finally {
    loading.value = false;
  }
};

const reload = () => {
  page.value = 1;
  load();
};

const onPageChange = (p: number) => {
  page.value = p;
  load();
};

const onSizeChange = (s: number) => {
  pageSize.value = s;
  reload();
};

const statusText = (s: number) => (orderStatus as any)[s] || s;
const canCancel = (s: number) => s === 1; // 待开奖可撤单

const onCancel = async (row: BetHistoryItem) => {
  if (!row || !row.id) return;
  try {
    loading.value = true;
    const lotteryId = row.lottery_id || query.lotteryId || gameStore.current?.id || 0;
    await lotteryCancelOrder(String(row.id), Number(lotteryId), row.issue);
  } finally {
    loading.value = false;
    load();
  }
};

onMounted(async () => {
  if (!gameStore.list.length) {
    await gameStore.load();
  }
  if (gameStore.current?.id && !query.lotteryId) {
    query.lotteryId = gameStore.current.id;
  }
  await load();
});

watch(() => gameStore.current?.id, (id) => {
  if (!query.lotteryId && id) {
    query.lotteryId = id;
    reload();
  }
});
</script>

<style scoped>
.orders-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.orders-page .actions {
  display: flex;
  gap: 12px;
}
.orders-page .pager {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
}
</style>

