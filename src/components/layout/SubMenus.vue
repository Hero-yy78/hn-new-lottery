<template>
  <div class="text-[#000]" :class="{ 'subtabs-no-active': !currentSubmenu }">
    <el-tabs v-model="active" @tab-change="onTab">
      <el-tab-pane v-for="item in current.playTypes" :key="item.name" :label="item.title" :name="item.name" />
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>

import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/stores/game';
import { useMenuStore } from '@/stores/menu';
import type { MenuItem } from '@/api/menu';

const router = useRouter()

// 将 active 与菜单仓库的 currentSubmenu 进行双向绑定
const menuStore = useMenuStore()
const { currentSubmenu } = storeToRefs(menuStore)
const { setCurrentSubmenu } = menuStore

const active = computed<string | number>({
  get: () => currentSubmenu.value?.name ?? '',
  set: (name) => {
    // 根据 name 同步选中的子菜单到 store
    const playType = (current.value?.playTypes as RouteItem[] | undefined)?.find((p) => p.name === name)
      || (typeof name === 'string' && /^\d+$/.test(name)
          ? (current.value?.playTypes as RouteItem[] | undefined)?.[Number(name)]
          : undefined)
    if (playType) setCurrentSubmenu(playType as unknown as MenuItem)
  }
})

const { current, list } = storeToRefs(useGameStore())

const onTab = (name: string | number) => {
  const playType = (current.value?.playTypes as RouteItem[] | undefined)?.find((p) => p.name === name)
    || (typeof name === 'string' && /^\d+$/.test(name)
        ? (current.value?.playTypes as RouteItem[] | undefined)?.[Number(name)]
        : undefined)
  if (playType?.path) router.push(playType.path)
}


</script>

<style lang="scss" scoped>
:deep(.el-tabs__nav) {
  margin-left: 36px;
}

/* 当 regularMenus 选中时（currentSubmenu 为空），取消子菜单的激活样式 */
.subtabs-no-active {
  :deep(.el-tabs__item.is-active) {
    color: var(--el-text-color-regular);
    font-weight: normal;
  }
  :deep(.el-tabs__active-bar) {
    width: 0 !important;
    transform: translateX(0) !important;
  }
}
</style>
