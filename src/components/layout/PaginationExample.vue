<template>
  <div class="panel panel-default">
    <div class="panel-body">
      <table class="table table-bd mg0 table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>名称</th>
            <th>状态</th>
            <th>创建时间</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in tableData" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.status }}</td>
            <td>{{ item.createTime }}</td>
          </tr>
          <tr v-if="tableData.length === 0">
            <td colspan="4" class="text-center">暂无数据</td>
          </tr>
        </tbody>
      </table>

      <!-- 分页组件 -->
      <Pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Pagination from './Pagination.vue'

// 分页相关数据
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const tableData = ref<any[]>([])

// 模拟数据加载
const loadData = async () => {
  // 模拟API调用
  console.log(`加载第 ${currentPage.value} 页，每页 ${pageSize.value} 条`)

  // 模拟异步加载
  setTimeout(() => {
    // 模拟总数据量
    total.value = 156

    // 计算当前页数据
    const start = (currentPage.value - 1) * pageSize.value
    const mockData = []

    for (let i = 0; i < pageSize.value; i++) {
      if (start + i < total.value) {
        mockData.push({
          id: start + i + 1,
          name: `用户${start + i + 1}`,
          status: Math.random() > 0.5 ? '启用' : '禁用',
          createTime: new Date().toLocaleString()
        })
      }
    }

    tableData.value = mockData

    // 滚动到顶部
    window.scrollTo(0, 0)
  }, 300)
}

// 页码改变事件
const handlePageChange = (page: number, pageSize: number) => {
  console.log('页码改变:', page, '每页条数:', pageSize)
  loadData()
}

// 监听页码变化（可选）
// watch([currentPage, pageSize], () => {
//   loadData()
// })

// 初始化加载数据
onMounted(() => {
  loadData()
})
</script>

<style scoped>
.panel {
  margin-bottom: 20px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 1px 1px rgba(0,0,0,.05);
}

.panel-default {
  border-color: #ddd;
}

.panel-body {
  padding: 15px;
}

.table {
  width: 100%;
  max-width: 100%;
  margin-bottom: 20px;
}

.table-bd {
  border: 1px solid #ddd;
}

.table th {
  padding: 8px;
  line-height: 1.42857143;
  vertical-align: top;
  border-top: 1px solid #ddd;
  border-bottom: 2px solid #ddd;
}

.table td {
  padding: 8px;
  line-height: 1.42857143;
  vertical-align: top;
  border-top: 1px solid #ddd;
}

.text-center {
  text-align: center;
}
</style>