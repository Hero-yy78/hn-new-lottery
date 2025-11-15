# hm-new-lottery

一个基于 Vite + Vue 3 + TypeScript 的前端项目，用于彩票类业务的管理与投注界面。项目采用 Element Plus 与 Ant Design Vue 组件库，使用 Pinia 做状态管理，配合 Vue Router 实现多页面路由与游戏玩法子菜单联动，支持 TailwindCSS 进行样式扩展。

## 技术栈

- 构建与框架：Vite 5、Vue 3、TypeScript
- 组件库与样式：Element Plus、Ant Design Vue、TailwindCSS（关闭 preflight 以避免冲突）
- 状态管理：Pinia（持久化 pinia-plugin-persistedstate）
- 路由：Vue Router 4
- 网络：Axios（统一拦截器、鉴权、错误提示）

## 功能概览

- 登录与鉴权：登录成功后保存用户信息与 Token，Axios 自动附带 Authorization 头，401 自动登出并跳转首页
- 顶部导航与玩法子菜单：
  - 顶部导航包含常规菜单与游戏菜单（`isGame`）
  - 进入玩法页（`/play/*`）时展示子菜单标签（Element Plus Tabs）
  - 子菜单与 `stores/menu` 的 `currentSubmenu` 双向绑定，路由切换自动同步
- 业务页面：
  - 订单（`/orders`）、帐单（`/bills`）、汇总（`/report`）、资料（`/profile`）、开奖（`/open-codes`）、规则（`/rules`）
  - 游戏页（`/play/...`）包含多种玩法（示例：一字定、二字定、手动、快速、等）
  - 日志（`/log`）包含“我的”与“下级”两个子页
- 账号设置：修改密码

## 快速开始

前置要求：Node.js ≥ 18，推荐使用 pnpm（或使用 npm/yarn 亦可）

1. 安装依赖
   - `pnpm install`
2. 本地开发
   - `pnpm dev`
   - 默认开发端口：5173
3. 类型检查
   - `pnpm typecheck`
4. 生产构建
   - `pnpm build`
5. 本地预览构建产物
   - `pnpm preview`

提示：项目已在 `vite.config.ts` 中配置了 `/api` 的开发代理目标为 `https://report.yongwang688.com/`，你也可以按需修改。

## 环境变量

复制 `.env.example` 为 `.env`，按需填写：

- `VITE_HT_TARGET`、`VITE_PK_TOKEN`、`VITE_LOGIN_SECURITY_CODE`、`VITE_SECURITY_CODE`：后端或 Cookie 相关配置（若不填，`vite.config.ts` 提供了默认值）
- `VITE_MENU_API`、`VITE_PERM_API`、`VITE_NOTICE_API`、`VITE_USER_INFO_API`、`VITE_COUNTDOWN_API`：可用于接入动态菜单、权限、公告、用户信息、倒计时等接口（当前项目主要使用本地路由与固定接口，视需要启用）

## 目录结构（关键部分）

- `src/main.ts`：项目入口，注册 Router、Pinia、Element Plus、Antd 样式等
- `src/router/index.ts`：路由配置（含 `isGame`、`children` 等，用于子菜单玩法）
- `src/stores/`：
  - `userStore.ts`：用户信息、登录登出、Token 持久化
  - `menu.ts`：菜单列表、当前菜单与 `currentSubmenu`、按用户类型过滤菜单
  - `game.ts`：游戏列表与当前游戏，衔接路由中的玩法子菜单
- `src/plugins/`
  - `axios.ts`：Axios 实例与请求/响应拦截器、统一错误提示、401 处理
  - `pinia.ts`：Pinia 注册与持久化插件
- `src/components/layout/`
  - `NavMenu.vue`：顶栏导航（常规菜单与游戏菜单）、与 `stores/menu` 联动
  - `SubMenus.vue`：玩法子菜单（Element Plus Tabs），与 `currentSubmenu` 双向绑定
  - `HeaderBar.vue`、`Breadcrumbs.vue`：头部与面包屑
- `src/views/`：业务页面（登录、订单、帐单、汇总、资料、开奖、规则、玩法等）
- `src/styles/main.css`：TailwindCSS 引入与基础样式
- `vite.config.ts`：Vite 配置、`@` 别名以及 `/api` 代理；提供 `/legacy/*` 静态兼容中间件示例

## 路由与菜单联动说明

- 顶部导航的常规菜单与游戏菜单来自 `src/router/index.ts` 的路由配置，其中游戏菜单标记为 `isGame: true`
- 玩法子菜单来自对应游戏路由的 `children`，在组件 `src/components/layout/SubMenus.vue` 中以 Tabs 展示
- 选中某个玩法时：
  - `SubMenus.vue` 会根据 `name`/索引找到对应路由并 `router.push`，同时 `currentSubmenu` 被设置为该玩法
  - 在非玩法页面（非 `/play/*`）时，`NavMenu.vue` 会清空 `currentSubmenu`，从而取消子菜单的激活样式

## 认证与网络请求

- 登录：`src/api/userApi.ts:login`（`/agentData/login`）
- Token：保存在 `userStore`，Axios 请求拦截器自动设置 `Authorization`
- 过期处理：响应拦截器遇到 401 自动登出并跳转首页
- 统一错误提示：响应 `code !== 0` 时，使用 `useAlert` 弹出错误

## 样式与 UI

- Element Plus 与 Ant Design Vue 同时使用，`src/main.ts` 已引入 Element Plus 样式与 Antd reset 样式
- TailwindCSS 已开启，配置见 `tailwind.config.js`（关闭 `preflight` 以避免与第三方 UI 库冲突）
- 图标：使用 `@element-plus/icons-vue`，示例：`src/views/Login.vue:38` 导入 `{ User, Lock }`，在 `<el-input :prefix-icon="User">` 中使用

## 常见问题

- 代理目标或跨域问题：修改 `vite.config.ts` 的 `server.proxy['/api']` 为你的后端地址
- 子菜单不高亮/不联动：确保路由子项存在 `name` 或保持在 Tabs 中使用的 `:name` 与 `stores/menu.currentSubmenu` 一致
- 生成页面脚本：`package.json` 中存在 `gen:routes*` 脚本占位，如未提供对应脚本文件可忽略

## 开发建议

- 路径别名 `@` 指向 `./src`
- TypeScript 下尽量为 API/数据结构补充类型，参见 `src/types/*`
- 新增页面时，按路由是否为玩法页（是否 `isGame`）决定是否需要子菜单

---

## Element-plus 官方文档
https://element-plus.org/zh-CN/component/overview