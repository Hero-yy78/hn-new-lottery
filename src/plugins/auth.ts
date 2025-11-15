import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/userStore'

export function setupAuthGuard(router: Router) {
  router.beforeEach((to, from, next) => {
    const userStore = useUserStore()

    // 检查是否需要认证
    if (to.meta.requiresAuth && !userStore.isLogin) {
      // 如果用户未登录，跳转到登录页
      next('/login')
    } else if (to.path === '/logout') {
      // 处理退出路由
      userStore.logout()
      next('/')
    } else {
      next()
    }
  })
}

// 在main.ts中使用：
// import { setupAuthGuard } from '@/plugins/auth'
// app.use(router)
// setupAuthGuard(router)