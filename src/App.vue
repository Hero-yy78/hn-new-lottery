<template>
  <el-container class="app" v-if="isLogin">
    <el-header class="app-header" height="64px">
      <HeaderBar />
    </el-header>
    <el-main class="app-main bg-[#fff]">
      <SubMenus />

      <RouterView />
    </el-main>
  </el-container>

  <Login v-if="!isLogin" @login-success="handleLoginSuccess" />
  <AlertProvider />

</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import HeaderBar from '@/components/layout/HeaderBar.vue';
import Login from './views/Login.vue'
import AlertProvider from '@/components/layout/AlertProvider.vue';
import SubMenus from './components/layout/SubMenus.vue';
import { useUserStore } from './stores/userStore';
import { useGameStore } from './stores/game';
import { useMenuStore } from './stores/menu';

const userStore = useUserStore()
const { isLogin } = storeToRefs(userStore)
function handleLoginSuccess() {
  // 登录成功后根据用户类型更新菜单
  const menuStore = useMenuStore();
  if (userStore.userInfo.userType)
    menuStore.updateMenusForUserType(userStore.userInfo.userType);
}

onMounted(() => {
  useGameStore().load()
})

</script>

<style>
.app {
  min-height: 100vh;
}

.app-main {
  padding: 0;
}

.app-header {
  --el-header-padding: 0 16px;
  background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light, #ebeef5);
  box-shadow: 0 2px 8px rgba(0, 0, 0, .06);
  position: sticky;
  top: 0;
  z-index: 100;
}

.app-breadcrumb {
  padding: 8px 16px;
  border-bottom: 1px solid var(--el-border-color-lighter, #f2f6fc);
  background: var(--el-bg-color);
}
</style>
