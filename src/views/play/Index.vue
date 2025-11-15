<template>
  <div class="flex items-start w-full h-full">

    <Sidebar />
    <RouterView />
  </div>
</template>


<script setup lang="ts">
import Sidebar from '@/components/layout/Sidebar.vue';

</script>