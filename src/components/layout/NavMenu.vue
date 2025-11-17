<template>
  <el-menu mode="horizontal" class="el-menu-top" @select="onSelect" :default-active="defaultActive">
    <template v-for="item in list" :key="item.id">
      <li class="el-menu-item" :class="{ 'bg-[#EDF5FE]': current && current.name === item.name }" @click="selectGame(item)"
        :index="item.id || ''">{{
          item.name }}</li>
    </template>

    <template v-for="item in regularMenus" :key="item.id">
      <el-menu-item :index="item.path || ''">
        {{ item.title || item.name }}
      </el-menu-item>
    </template>
    <el-menu-item v-if="logoutMenu" :index="logoutMenu.path || '/logout'" class="nav-item-logout">
      {{ logoutMenu.title || logoutMenu.name }}
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, watch } from 'vue';
import { ElMessageBox } from 'element-plus';
import { useRouter, useRoute } from 'vue-router';
import { useMenuStore } from '@/stores/menu';
import type { MenuItem } from '@/api/menu';
import { useUserStore } from '@/stores/userStore';

import { useGameStore } from '@/stores/game';
import { GameItem } from '@/types/games';
import { storeToRefs } from 'pinia';

const { userInfo } = useUserStore();
const { setCurrent: setCurrentGame } = useGameStore();
const { current, list } = storeToRefs(useGameStore())


const router = useRouter();
const route = useRoute();
const store = useMenuStore();
const userStore = useUserStore();

// Ensure the top-level active item matches current route
const setCurrent = () => {
  const fullPath = route.fullPath || route.path;
  const hashPath = fullPath.startsWith('#') ? fullPath.slice(1) : fullPath;
  const currentPath = hashPath || (typeof location !== 'undefined' ? location.hash.slice(1) : '') || '/';

  for (let i = 0; i < store.menus.length; i++) {
    const menu = store.menus[i];
    if (!menu.path) continue;
    if (currentPath === menu.path || currentPath.startsWith(menu.path + '/')) {

      store.setCurrent(menu);
      if (menu.children && menu.children.length > 0) {
        store.setCurrentSubmenu(menu.children[0] as MenuItem);
      }
      return true;
    }
  }
  return false;
};

onMounted(async () => {
  await store.load();
  await nextTick();
  selectGame(list.value[0])
});

watch(
  () => route.path,
  (p) => {
    // 当进入非玩法页面时，清空二级玩法选中
    if (!p.startsWith('/play/')) {
      store.setCurrentSubmenu(null);
    }
  },
  { immediate: true }
);

const menus = computed(() => store.menus);
const defaultActive = computed(() => {
  // 当处于游戏二级菜单（/play/*）时，取消 regularMenus 的选中样式
  return route.path.startsWith('/play/') ? '' : (store.current?.path || '/');
});

// Filter regular menus and logout
const regularMenus = computed(() => (menus.value as MenuItem[]).filter(item => item.path !== '/logout' && !item.isGame));
const logoutMenu = computed(() => (menus.value as MenuItem[]).find(item => item.path === '/logout'));

function go(item: { path?: string }) {
  if (item.path === '/logout') {
    userStore.logout();
    location.replace('/');
    return;
  }
  if (!item.path) return;
  const _item = item as MenuItem;
  store.setCurrent(_item);
  // 非游戏菜单被选中时，取消 SubMenu 的选中
  if (!_item.isGame) {
    store.setCurrentSubmenu(null);
  } else {
    if (!_item.children) {
      store.setCurrentSubmenu(null);
    } else {
      store.setCurrentSubmenu(_item.children[0] as MenuItem);
    }
  }
  router.push(item.path);
}

// Active index for ElMenu
const activePath = computed(() => store.current?.path || route.path || '/');

// Handle ElMenu selection
async function onSelect(index: string) {
  if (index === '/logout') {
    try {
      await ElMessageBox.confirm('确定退出登录吗？', '提示', { type: 'warning', confirmButtonText: '退出', cancelButtonText: '取消' });
      userStore.logout();
      location.replace('/');
    } catch { }
    return;
  }
  const target = (menus.value as MenuItem[]).find(m => m.path === index);
  if (target) {
    go(target);
  } else {
    router.push(index);
  }
}

const selectGame = (game: GameItem) => {
  setCurrentGame(game);
}
</script>

<style scoped>
.el-menu-top {
  border-bottom: none;
}
</style>
