<template>
  <el-container class="header" direction="vertical">
    <div class="layui-main clearfix">
      
      <div class="layout-left">
        <div class="nav-box">
          <NavMenu />
        </div>
      </div>
    </div>

  </el-container>

</template>

<script setup lang="ts">
import NavMenu from './NavMenu.vue';
import Breadcrumbs from './Breadcrumbs.vue';
import { onMounted } from 'vue';
import { useHeaderStore } from '@/stores/header';
import useUserStore from '@/stores/userStore';
import { useGameStore } from '@/stores/game';
import { GameItem } from '@/types/games';
import { storeToRefs } from 'pinia';

const header = useHeaderStore();
const { userInfo } = useUserStore();
// const { setCurrent } = useGameStore();
const { current, list } = storeToRefs(useGameStore())

// const setCurrentGame = (gameItem: GameItem) => {
//   const currentItem = current.value;
//   if (currentItem && currentItem.id === gameItem.id) {
//     return
//   }

//   setCurrent(gameItem)
// };

onMounted(() => {
  // header.loadAll();
});
</script>

<style scoped>
.breadcrumb-box { display: none; }
</style>
