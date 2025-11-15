<template>
  <div class="subnav">

    <ul class="ws-subnav" id="WS-subnav">
      <a v-for="item in navs" :key="item.path" href="javascript:;" @click="go(item as MenuItem)"
        :class="{ 'ws-active': isActive }">{{ item.title }}</a>
    </ul>
  </div>

</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useMenuStore } from '@/stores/menu';
import { useAuthStore } from '@/stores/auth';
import { MenuItem } from '@/api/menu';
import { routes } from '@/router/index'
const router = useRouter();
const store = useMenuStore();
const fullPath = useRoute().fullPath;

const navs = computed(() => routes.find(x => x.path === '/play')?.children || []);

const go = (item: MenuItem) => {
  if (item.path) {
    router.push(item.path);
  }
}

const isActive = (item: MenuItem) => {
  if (item.path) {
    fullPath.includes(item.path || '');
  }
  return false
}

</script>