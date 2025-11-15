<template>
  <div id="page_div" class="pull-right">
    <div class="layui-box layui-laypage layui-laypage-default">
      <!-- 上一页 -->
      <a
        href="javascript:;"
        class="layui-laypage-prev"
        :class="{ 'layui-disabled': currentPage <= 1 }"
        @click="handlePrev"
      >
        上一页
      </a>

      <!-- 页码显示 -->
      <template v-for="page in displayPages" :key="page">
        <span v-if="page === '...'" class="layui-laypage-spr">…</span>
        <span v-else-if="page === currentPage" class="layui-laypage-curr">
          <em class="layui-laypage-em"></em>
          <em>{{ page }}</em>
        </span>
        <a v-else href="javascript:;" @click="handlePageClick(Number(page))">{{ page }}</a>
      </template>

      <!-- 下一页 -->
      <a
        href="javascript:;"
        class="layui-laypage-next"
        :class="{ 'layui-disabled': currentPage >= totalPages }"
        @click="handleNext"
      >
        下一页
      </a>

      <!-- 总条数 -->
      <span class="layui-laypage-count">共 {{ total }} 条</span>

      <!-- 每页条数选择 -->
      <span class="layui-laypage-limits">
        <select lay-ignore v-model="currentPageSize" @change="handlePageSizeChange">
          <option v-for="size in pageSizeOptions" :key="size" :value="size">
            {{ size }} 条/页
          </option>
        </select>
      </span>

      <!-- 跳转 -->
      <span class="layui-laypage-skip">
        到第
        <input
          type="text"
          min="1"
          :max="totalPages"
          class="layui-input"
          v-model.number="jumpPage"
          @keyup.enter="handleJump"
        >
        页
        <button type="button" class="layui-laypage-btn" @click="handleJump">确定</button>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

// 定义props
interface Props {
  total: number // 总条数
  pageSize?: number // 每页条数
  currentPage?: number // 当前页码
  pageSizeOptions?: number[] // 每页条数选项
  showPageCount?: number // 显示的页码按钮数量
}

const props = withDefaults(defineProps<Props>(), {
  pageSize: 20,
  currentPage: 1,
  pageSizeOptions: () => [10, 20, 30, 50, 100],
  showPageCount: 5
})

// 定义emits
const emit = defineEmits<{
  'update:currentPage': [page: number]
  'update:pageSize': [size: number]
  'pageChange': [page: number, pageSize: number]
}>()

// 响应式数据
const currentPage = ref(props.currentPage)
const currentPageSize = ref(props.pageSize)
const jumpPage = ref(props.currentPage)

// 计算总页数
const totalPages = computed(() => Math.ceil(props.total / currentPageSize.value))

// 计算要显示的页码
const displayPages = computed(() => {
  const pages: (number | string)[] = []
  const { showPageCount } = props
  const half = Math.floor(showPageCount / 2)

  let start = Math.max(1, currentPage.value - half)
  let end = Math.min(totalPages.value, start + showPageCount - 1)

  if (end - start + 1 < showPageCount) {
    start = Math.max(1, end - showPageCount + 1)
  }

  // 添加第一页
  if (start > 1) {
    pages.push(1)
    if (start > 2) {
      pages.push('...')
    }
  }

  // 添加中间页码
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  // 添加最后一页
  if (end < totalPages.value) {
    if (end < totalPages.value - 1) {
      pages.push('...')
    }
    pages.push(totalPages.value)
  }

  return pages
})

// 监听props变化
watch(() => props.currentPage, (newPage) => {
  currentPage.value = newPage
  jumpPage.value = newPage
})

watch(() => props.pageSize, (newSize) => {
  currentPageSize.value = newSize
})

// 事件处理函数
const handlePrev = () => {
  if (currentPage.value > 1) {
    changePage(currentPage.value - 1)
  }
}

const handleNext = () => {
  if (currentPage.value < totalPages.value) {
    changePage(currentPage.value + 1)
  }
}

const handlePageClick = (page: number) => {
  changePage(page)
}

const handlePageSizeChange = () => {
  // 页大小改变时，重置到第一页
  changePage(1, currentPageSize.value)
}

const handleJump = () => {
  const page = Number(jumpPage.value)
  if (page >= 1 && page <= totalPages.value && page !== currentPage.value) {
    changePage(page)
  } else {
    // 输入无效时重置为当前页
    jumpPage.value = currentPage.value
  }
}

// 统一的页面改变处理
const changePage = (page: number, pageSize?: number) => {
  currentPage.value = page
  if (pageSize !== undefined) {
    currentPageSize.value = pageSize
    emit('update:pageSize', pageSize)
  }
  emit('update:currentPage', page)
  emit('pageChange', page, currentPageSize.value)
}
</script>

<style scoped>
/* 保持原有的layui样式，可以在这里添加额外的样式 */
.layui-box {
  display: inline-block;
  vertical-align: middle;
}

.pull-right {
  float: right;
}
/* 添加省略号样式 */
.layui-laypage-spr {
  color: #999;
  font-weight: bold;
}
</style>