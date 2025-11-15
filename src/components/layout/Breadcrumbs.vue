<template>
  <span class="layui-breadcrumb pull-left">
    <span class="layui-breadcrumb pull-left " style="visibility: visible;">
      <a><cite class="text-[12px]!">位置</cite></a>
      <span lay-separator="">/</span>
      <a>
        <cite class="text-[12px]! breadcrumb-current" id="menu-position">
          {{ currentTitle }}<template v-if="currentSubTitle">-{{ currentSubTitle }}</template>
        </cite>
      </a>
    </span>
  </span>

  <span id="sub_menus" class="layui-breadcrumb pull-right" lay-separator="|" style="visibility: visible;">
    <a class="cursor-pointer active text-[12px]!" v-if="!crumbs || !crumbs.length">
      {{ currentTitle }}
    </a>
    <template v-for="(m, idx) in crumbs" :key="idx">
      <a class="cursor-pointer text-[12px]!" @click="go(idx)" :class="{ 'active': isActive(m, idx) }">
        {{ m }}
      </a>
      <span v-if="idx < crumbs.length - 1" lay-separator="">|</span>
    </template>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMenuStore } from '@/stores/menu';
import type { MenuItem } from '@/api/menu';

const route = useRoute();
const router = useRouter();
const menuStore = useMenuStore();
// const children = (menuStore.current as any)?.children as any[] | undefined;
const children = computed(() => (menuStore.current as any)?.children || [])


const currentTitle = computed(() => (menuStore.current as any)?.title || (menuStore.current as any)?.name || '');
const currentSubTitle = computed(() => {
  // 優先使用路由名稱匹配，如果沒有則使用路徑匹配
  const routeName = route.name as string;
  const matched = children?.value.find((m: any) => {
    // 先嘗試用路由名稱匹配
    if (m.name && routeName === m.name) return true;
    // 如果路徑完全匹配
    if (m.path && route.path === m.path) return true;
    // 如果路徑包含參數，使用路徑模式匹配
    if (m.path && m.path.includes(':')) {
      const pathPattern = m.path.replace(/:[^/]+/g, '[^/]+');
      const regex = new RegExp(`^${pathPattern}$`);
      return regex.test(route.path);
    }
    return false;
  });
  return matched?.title || '';
});


const crumbs = computed(() => {
  // 過濾掉帶參數的路由（如 :userId），只顯示不帶參數的路由
  return children?.value
    .filter((m: any) => m?.path && !m.path.includes(':'))
    .map((m: any) => m?.title || m?.name)
    .filter(Boolean) || [];
});

function go(idx: number) {
  const submenu = (menuStore.current!.children![idx] as any);
  router.push({ path: submenu.path, query: route.query });
  menuStore.setCurrentSubmenu(submenu as unknown as MenuItem);
}

const isActive = (m: string, index: number) => route.path === children!.value[index].path;
</script>
