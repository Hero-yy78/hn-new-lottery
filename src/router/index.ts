import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";

const ChangePwd = () => import("../views/changePwd/Index.vue");
const MyLog = () => import("../views/log/My.vue");
const SubLog = () => import("../views/log/Sub.vue");
// 游戏模块（未启用的保留占位）
const PlayOne = () => import("../views/play/One.vue");
const PlayTwo = () => import("../views/play/Two.vue");
const PlayThree = () => import("../views/play/Three.vue");
const PlayFour = () => import("../views/play/Four.vue");
const Play = () => import("../views/play/Index.vue");
const QuickSelect = () => import("../views/play/QuickSelect.vue");
const Quick = () => import("../views/play/Quick.vue");
const Hand = () => import("../views/play/Hand.vue");

const Home = () => import("../views/Home.vue");
const OrderList = () => import("../views/orders/Index.vue");
const Bills = () => import("../views/bills/Index.vue");
const SummaryReport = () => import("../views/report/Summary.vue");
const MemberProfile = () => import("../views/profile/Index.vue");
const OpenNumbers = () => import("../views/open/Index.vue");
const Rules = () => import("../views/rules/Index.vue");
const LogIndex = () => import("../views/log/Index.vue");

export const routes: RouteItem[] = [
  // { path: "/", name: "Home", component: Home },
  { path: "/orders", title: "下单明细", component: OrderList },
  { path: "/bills", title: "历史账单", component: Bills },
  { path: "/report", title: "（总）报表", component: SummaryReport },
  { path: "/profile", title: "会员资料", component: MemberProfile },
  { path: "/open-codes", title: "开奖号码", component: OpenNumbers },
  { path: "/rules", title: "规则", component: Rules },

  {
    path: "/log",
    title: "日志",
    component: LogIndex,
    children: [
      { path: "/log/mine", title: "我的账变", component: MyLog },
      { path: "/log/lower", title: "下级账变", component: SubLog },
    ],
  },

  {
    path: "/change-password",
    title: "修改密码",
    module: "changePwd",
    component: ChangePwd,
  },
  { path: "/logout", name: "logout", title: "安全退出", action: "doLayout" },

  {
    path: "/play/plw",
    title: "排列五",
    isGame: true,
    component: Play,
    children: [
      { path: "/play/one", title: "一字定", component: PlayOne },
      { path: "/play/two", title: "二字定", component: PlayTwo },
      { path: "/play/three", title: "三字定", component: PlayThree },
      { path: "/play/four", title: "四字定", component: PlayFour },
      { path: "/play/quickSelect", title: "快选", component: QuickSelect },
      { path: "/play/quick", title: "快速打单", component: Quick },
      { path: "/play/hand", title: "手打上传", component: Hand },
    ],
  },
  {
    path: "/play/qxc",
    title: "七星彩",
    component: Play,
    isGame: true,
    children: [
      { path: "/play/one", title: "一字定", component: PlayOne },
      { path: "/play/two", title: "二字定", component: PlayTwo },
      { path: "/play/three", title: "三字定", component: PlayThree },
      { path: "/play/four", title: "四字定", component: PlayFour },
      { path: "/play/quickSelect", title: "快选", component: QuickSelect },
      { path: "/play/quick", title: "快速打单", component: Quick },
      { path: "/play/hand", title: "手打上传", component: Hand },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes as RouteRecordRaw[],
  strict: true,
});

export default router;
