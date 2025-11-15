<template>
  <div class="rules-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>规则</span>
          <div class="actions">
            <el-select v-model="lotteryId" placeholder="选择彩种" style="width: 220px" @change="onGameChange">
              <el-option v-for="g in games" :key="g.id" :label="g.name" :value="g.id" />
            </el-select>
          </div>
        </div>
      </template>

      <el-alert type="info" show-icon class="mb-3"
        title="以下为通用规则说明，具体以您的账号实际配置与系统页面提示为准。" />

      <el-descriptions :column="2" border class="mb-3">
        <el-descriptions-item label="当前彩种">{{ currentGameName }}</el-descriptions-item>
        <el-descriptions-item label="适用对象">所有会员</el-descriptions-item>
      </el-descriptions>

      <el-collapse v-model="active">
        <el-collapse-item name="basic">
          <template #title>
            <span class="section-title">基本规则</span>
          </template>
          <div class="content">
            <p>1. 所有投注以系统最终确认记录为准，下注成功后不可更改或撤回（特殊撤单规则以页面按钮和提示为准）。</p>
            <p>2. 结算依据官方或系统开奖号码，如遇延迟、缺失或特殊情况，以平台公告为准。</p>
            <p>3. 如遇网络或系统因素导致的异常情况，平台保留修正或取消相关注单的权利。</p>
          </div>
        </el-collapse-item>

        <el-collapse-item name="play">
          <template #title>
            <span class="section-title">玩法说明</span>
          </template>
          <div class="content">
            <el-table :data="playRows" border size="small">
              <el-table-column prop="name" label="玩法名称" width="160" />
              <el-table-column prop="desc" label="说明" />
            </el-table>
          </div>
        </el-collapse-item>

        <el-collapse-item name="odds">
          <template #title>
            <span class="section-title">赔率与返点</span>
          </template>
          <div class="content">
            <p>1. 赔率与返点以当前账号的实际设置为准；不同彩种、不同玩法可能不同。</p>
            <p>2. 如显示“赔率说明”或“查看赔率”的入口，请以该入口显示的信息为准。</p>
          </div>
        </el-collapse-item>

        <el-collapse-item name="settle">
          <template #title>
            <span class="section-title">开奖与结算</span>
          </template>
          <div class="content">
            <p>1. 开奖时间以实际开奖为准；系统会在开奖号码更新后尽快完成结算。</p>
            <p>2. 如遇官方号码延迟或异常，结算时间将相应顺延；若出现无效号码，平台将作废当期注单或按公告处理。</p>
          </div>
        </el-collapse-item>
      </el-collapse>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useGameStore } from '@/stores/game';

const gameStore = useGameStore();
const games = computed(() => gameStore.list);
const lotteryId = ref<number | undefined>(undefined);

const currentGameName = computed(() => {
  const id = lotteryId.value;
  const g = games.value.find(x => x.id === id);
  return g?.name || '-';
});

const active = ref(['basic', 'play']);

const playRows = computed(() => [
  { name: '一定位', desc: '在指定的单个位置选择号码，号码与相应位置完全一致即为中奖。' },
  { name: '二定位', desc: '在两个指定位置选择号码，同时匹配两个位置的号码即为中奖。' },
  { name: '三定位', desc: '在三个指定位置选择号码，同时匹配三个位置的号码即为中奖。' },
  { name: '四定位', desc: '在四个指定位置选择号码，同时匹配四个位置的号码即为中奖。' },
  { name: '字现', desc: '在对应的“字现/现字”玩法中，号码位置不固定，按玩法规则判断。' },
]);

const onGameChange = () => {
  // 这里预留按彩种切换玩法说明或展示差异化内容的能力
};

onMounted(async () => {
  if (!gameStore.list.length) {
    await gameStore.load();
  }
  lotteryId.value = gameStore.current?.id || games.value[0]?.id;
});
</script>

<style scoped>
.rules-page .card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mb-3 { margin-bottom: 12px; }
.section-title { font-weight: 600; }
.content { line-height: 1.7; color: #333; }
</style>

