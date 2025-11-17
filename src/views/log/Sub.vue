<template>
  <div class="layui-form text-[#000]">
    <div class="panel panel-default">
      <div class="panel-heading">
        <div class="panel-title">
          <b>查询条件</b>
        </div>
      </div>
      <div class="panel-body">
        <span class="filter-label">用户ID</span>
        <div class="layui-input-inline set-w90">
          <input type="text" maxlength="32" class="layui-input" v-model="searchUserId" @keyup.enter="handleSearch" />
        </div>
        <span class="filter-label">账户</span>
        <div class="layui-input-inline set-w90">
          <input type="text" maxlength="16" class="layui-input" v-model="searchAccount" @keyup.enter="handleSearch">
        </div>
        <span class="filter-label">IP地址</span>
        <div class="layui-input-inline set-w90">
          <input type="text" maxlength="32" class="layui-input" v-model="searchIp" @keyup.enter="handleSearch" />
        </div>
        <span class="filter-label">方案ID</span>
        <div class="layui-input-inline set-w90">
          <input type="text" maxlength="32" class="layui-input" v-model="searchReferenceId"
            @keyup.enter="handleSearch" />
        </div>
        <div class="layui-inline do-print" style="display: inline-flex; align-items: center;"> <span
            class="mr-[4px]">开始时间</span>
          <input type="text" class="layui-input text-[#000]" id="startDate" readonly placeholder="YYYY-MM-DD"
            lay-key="33" style="width: 120px; margin-right: 5px;" v-model="searchStartTime">
          <span class="mr-[4px]">结束时间</span>
          <input type="text" class="layui-input text-[#000] ml-[4px] w-[120px]" id="endDate" readonly
            placeholder="YYYY-MM-DD" lay-key="34" v-model="searchEndTime">
        </div>

        <button @click="handleSearch" type="button" class="layui-btn layui-btn-sm mgl15" lay-submit=""
          lay-filter="log_submitBtn">
          <small class="layui-icon layui-icon-search"></small> 搜索 </button>
      </div>
    </div>
  </div>
  <div class="mgt10 text-[#000]">
    <table class="table table-bd mg0 table-hover">
      <thead class="bg-default text-white">
        <tr>
          <th class="w-[250px]">操作账户</th>
          <th class="w-[150px]">操作时间</th>
          <th class="w-[150px]">操作IP</th>
          <th class="w-[150px]">方案ID</th>
          <th class="w-[150px]">操作动作</th>
          <th>操作内容</th>
        </tr>
      </thead>
      <tbody id="cd_tbody">
        <tr v-for="item in logData" :key="item.user_id + item.create_time">
          <td class="w-[250px]" style="font-weight: bold;">{{ item.account }} <span class="text-red">({{ item.nickname
          }})</span> </td>
          <td class="w-[150px]">{{ item.create_time }}</td>
          <td class="w-[150px]">{{ item.ip }}</td>
          <td class="w-[150px]">{{ item.reference_id ?? '' }}</td>
          <td class="w-[150px]">{{ item.action }}</td>
          <td class="content-cell">
            <!-- <a-tooltip :title="item.content">
              {{ item.content }}
            </a-tooltip> -->
          </td>
        </tr>
      </tbody>
    </table>
    <div class="bg-white clearfix pdl15 pdr15">
      <div id="page_div" class="pull-right">
        <Pagination :total="pagination.total" v-model:currentPage="pagination.currentPage"
          v-model:page-size="pagination.pageSize" @page-change="handleSearch" />
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { findLogs } from '@/api/agentApi';
import { useGameStore } from '@/stores/game';
import useUserStore from '@/stores/userStore';
import { storeToRefs } from 'pinia';
import { nextTick, onMounted, reactive, ref, watch } from 'vue';
import Pagination from '@/components/layout/Pagination.vue';
import { showAlert } from "@/composables/useAlert";
import dayjs from 'dayjs';
// import HoverTooltip from '@/components/common/HoverTooltip.vue';

const loading = ref(false)

// 搜索参数
const searchUserId = ref('')
const searchAccount = ref('')
const searchIp = ref('')
const searchStartTime = ref(dayjs().format('YYYY-MM-DD'))
const searchEndTime = ref(dayjs().format('YYYY-MM-DD'))
const searchReferenceId = ref('')

const logData = ref<LogItem[]>([])

// 獲取當前彩種
const gameStore = useGameStore();
const { current, list } = storeToRefs(gameStore);

// 当前登录用户
const { _uid } = useUserStore()

const pagination = reactive({
  currentPage: 1,
  pageSize: 20,
  total: 0,
  totalPages: 0
});

const fetchData = async (page?: number, limit?: number) => {
  // 防止重複請求
  if (loading.value) {
    return;
  }

  loading.value = true;

  const params: LogRequestParams = {
    page: page ?? pagination.currentPage,
    limit: limit ?? pagination.pageSize,
    lotteryId: current.value?.id,
  };

  if (searchUserId.value) params.userId = Number(searchUserId.value);
  if (searchAccount.value) params.account = searchAccount.value;
  if (searchIp.value) params.ip = searchIp.value;
  if (searchStartTime.value) params.startTime = dayjs(searchStartTime.value).format('YYYY-MM-DD 00:00:00');
  if (searchEndTime.value) params.endTime = dayjs(searchEndTime.value).format('YYYY-MM-DD 23:59:59');
  if (searchReferenceId.value) params.referenceId = searchReferenceId.value;

  // 調用 API
  const { code, data } = await findLogs(params);
  if (code === 0) {
    logData.value = data.list;
    pagination.total = Number(data.total);
  }

  loading.value = false;

}

// 处理搜索事件
const handleSearch = async () => {
  // 保存搜索参数
  // searchParams.value = params;
  // 重置到第一页
  // pagination.currentPage = 1;
  // 重置页码並保持當前每頁顯示數量
  if (searchStartTime.value && searchEndTime.value) {
    const start = new Date(searchStartTime.value)
    const end = new Date(searchEndTime.value)
    if (end.getTime() < start.getTime()) {
      showAlert('结束时间不能小于开始时间！', { type: 'error' });
      return;
    }
  }

  await fetchData(pagination.currentPage, pagination.pageSize);
};

// 初始化layui日期选择器
let layDateStartInstance: any, layDateEndInstance: any; // 存储layDate实例

// 初始化日期选择
const initDatePicker = () => {
  if (window.layui && window.layui.laydate) {
    try {
      // 初始化开始日期选择器
      layDateStartInstance = window.layui.laydate.render({
        elem: '#startDate',
        type: 'date',
        format: 'yyyy-MM-dd',
        value: searchStartTime.value,
        btns: ['now', 'confirm'],
        isPreview: false,
        done: function (value: string) {
          console.log('选择了开始日期：', value);
          searchStartTime.value = value;
        }
      });
      console.log('开始日期选择器初始化完成');

      // 初始化结束日期选择器
      layDateEndInstance = window.layui.laydate.render({
        elem: '#endDate',
        type: 'date',
        format: 'yyyy-MM-dd',
        value: searchEndTime.value,
        btns: ['now', 'confirm'],
        isPreview: false,
        done: function (value: string) {
          console.log('选择了结束日期：', value);
          searchEndTime.value = value;
        }
      });
      console.log('结束日期选择器初始化完成');
    } catch (error) {
      console.error('初始化layDate时出错：', error);
    }
  } else {
    console.error('窗口数据定义或 laydate 模块未定义');
  }
}

onMounted(async () => {
  await nextTick();
  // 確保彩種列表已加載
  if (list.value.length === 0) {
    await gameStore.load();
  }
  // 不自動加載數據，等待用戶點擊搜索按鈕
  // 只初始化分頁組件（空狀態）
  if (window.layui) {
    nextTick(() => {
      initDatePicker();
    });
  }
  await fetchData(pagination.currentPage, pagination.pageSize)
});

watch(() => current.value?.id, async (newId) => {
  if (newId) {
    await handleSearch();
  }
});
</script>


<style lang="scss" scoped>
.content-cell {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

/* 統一篩選器標籤間距 */
.filter-label {
  color: #000;
  margin-right: 5px;
  display: inline-block;
  vertical-align: middle;
}
</style>