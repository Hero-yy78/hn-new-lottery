import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";

const ChangePwd = () => import("../views/changePwd/Index.vue");
const MyLog = () => import("../views/log/My.vue");
const SubLog = () => import("../views/log/Sub.vue");
// 游戏模块（未启用的保留占位）
const PlwPlayOne = () => import("../views/play/plw/One.vue");
const PlwPlayTwo = () => import("../views/play/plw/Two.vue");
const PlwPlayThree = () => import("../views/play/plw/Three.vue");
const PlwPlayFour = () => import("../views/play/plw/Four.vue");
const Play = () => import("../views/play/Index.vue");
const PlwQuickSelect = () => import("../views/play/plw/QuickSelect.vue");
const PlwQuick = () => import("../views/play/plw/Quick.vue");
const PlwHand = () => import("../views/play/plw/Hand.vue");
const PlwOdds = () => import("../views/play/plw/Odds.vue");
const PlwLogs = () => import("../views/play/plw/Logs.vue");

const QxcPlayOne = () => import("../views/play/plw/One.vue");
const QxcPlayTwo = () => import("../views/play/plw/Two.vue");
const QxcPlayThree = () => import("../views/play/plw/Three.vue");
const QxcPlayFour = () => import("../views/play/plw/Four.vue");
const QxcQuickSelect = () => import("../views/play/plw/QuickSelect.vue");
const QxcQuick = () => import("../views/play/Quick.vue");
const QxcHand = () => import("../views/play/plw/Hand.vue");
const QxcOdds = () => import("../views/play/plw/Odds.vue");
const QxcLogs = () => import("../views/play/plw/Logs.vue");

const Jndpl3PlayOne = () => import("../views/play/jndpl3/One.vue");
const Jndpl3PlayTwo = () => import("../views/play/jndpl3/Two.vue");
const Jndpl3PlayThree = () => import("../views/play/jndpl3/Three.vue");
const Jndpl3PlayFour = () => import("../views/play/jndpl3/Four.vue");
const Jndpl3QuickSelect = () => import("../views/play/jndpl3/QuickSelect.vue");
const Jndpl3Quick = () => import("../views/play/jndpl3/Quick.vue");
const Jndpl3Hand = () => import("../views/play/jndpl3/Hand.vue");
const Jndpl3Odds = () => import("../views/play/jndpl3/Odds.vue");
const Jndpl3Logs = () => import("../views/play/jndpl3/Logs.vue");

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
      { path: "/play/plw/one", title: "一字定", component: PlwPlayOne },
      { path: "/play/plw/two", title: "二字定", component: PlwPlayTwo },
      { path: "/play/plw/three", title: "三字定", component: PlwPlayThree },
      { path: "/play/plw/four", title: "四字定", component: PlwPlayFour },
      { path: "/play/plw/quickSelect", title: "快选", component: PlwQuickSelect },
      { path: "/play/plw/quick", title: "快速打单", component: PlwQuick },
      { path: "/play/plw/hand", title: "手打上传", component: PlwHand },
      { path: "/play/plw/odds", title: "赔率变动表", component: PlwOdds },
      { path: "/play/plw/logs", title: "快选日志", component: PlwLogs },
    ],
  },
  {
    path: "/play/qxc",
    title: "七星彩",
    component: Play,
    isGame: true,
    children: [
      { path: "/play/qxc/one", title: "一字定", component: QxcPlayOne },
      { path: "/play/qxc/two", title: "二字定", component: QxcPlayTwo },
      { path: "/play/qxc/three", title: "三字定", component: QxcPlayThree },
      { path: "/play/qxc/four", title: "四字定", component: QxcPlayFour },
      { path: "/play/qxc/quickSelect", title: "快选", component: QxcQuickSelect },
      { path: "/play/qxc/quick", title: "快速打单", component: QxcQuick },
      { path: "/play/qxc/hand", title: "手打上传", component: QxcHand },
      { path: "/play/qxc/odds", title: "赔率变动表", component: QxcOdds },
      { path: "/play/qxc/logs", title: "快选日志", component: QxcLogs },
    ],
  },
  // {
  //   path: "/play/k3",
  //   title: "快三",
  //   component: Play,
  //   isGame: true,
  //   children: [
  //     { path: "/play/one", title: "一字定", component: PlayOne },
  //     { path: "/play/two", title: "二字定", component: PlayTwo },
  //     { path: "/play/three", title: "三字定", component: PlayThree },
  //     { path: "/play/quickSelect", title: "快选", component: QuickSelect },
  //     { path: "/play/quick", title: "快速打单", component: Quick },
  //     { path: "/play/hand", title: "手打上传", component: Hand },
  //     { path: "/play/odds", title: "赔率变动表", component: Odds },
  //     { path: "/play/logs", title: "快选日志", component: Logs },
  //   ],
  // },
  {
    path: "/play/pc28",
    title: "加拿大28",
    component: Play,
    isGame: true,
    children: [
      // { path: "/play/one", title: "特码整合", component: PlayOne },
      // { path: "/play/two", title: "三位形态", component: PlayTwo },
      // { path: "/play/three", title: "单点", component: PlayThree },
    ],
  },
  {
    path: "/play/jndpl3",
    title: "加拿大三星彩",
    component: Play,
    isGame: true,
    children: [
      { path: "/play/jndpl3/one", title: "一字定", component: Jndpl3PlayOne },
      { path: "/play/jndpl3/two", title: "二字定", component: Jndpl3PlayTwo },
      { path: "/play/jndpl3/three", title: "三字定", component: Jndpl3PlayThree },
      {
        path: "/play/jndpl3/quickSelect",
        title: "快选",
        component: Jndpl3QuickSelect,
      },
      { path: "/play/jndpl3/quick", title: "快速打单", component: Jndpl3Quick },
      { path: "/play/jndpl3/hand", title: "手打上传", component: Jndpl3Hand },
      { path: "/play/jndpl3/odds", title: "赔率变动表", component: Jndpl3Odds },
      { path: "/play/jndpl3/logs", title: "快选日志", component: Jndpl3Logs },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes as RouteRecordRaw[],
  strict: true,
});

export default router;
