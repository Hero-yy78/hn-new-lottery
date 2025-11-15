type LotteryBaseType =
  | "一字定"
  | "二字定"
  | "三字定"
  | "四字定"
  | "二字现"
  | "三字现";

/**
 * @description 投注
 * @type {BetItem}
 */
type OrderBetItem = {
  betUnit: number;
  playType: LotteryBaseType;
  betNum: string;
  singleBetAmount: number;
};

interface OrderLotteryBet {
  issue: string;
  lotteryId: number | string;
  items: OrderBetItem[];
}

interface OrderLotteryBetByInput {
  issue: string;
  lotteryId: number | string;
  betUnit: number;
  singleBetAmount: number;
  items: string[];
}

/**
 * @description 游戏类型 type 1:定位 2:字现 3:单式输入 4:快选 5:快速打单
 * @type {BetType}
 */
type BetType = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * @description 号码数量
 * @type {BetNumber}
 */
type BetNumber = 0 | 1 | 2 | 3 | 4;

/**
 * @description 游戏类型名称映射
 * @type {BetTypeList}
 */
type BetTypeList = {
  1: "定位";
  2: "字现";
  3: "单式输入";
  4: "快选";
  5: "快速打单";
  6: "手打上传";
};

/**
 * @description 游戏类型 type 1:定位 2:字现 3:单式输入 4:快选 5:快速打单
 * @type {BetItem}
 */
type BetItem = {
  id: number;
  type: BetType;
  number?: BetNumber;
  name: string;
  hasChild?: boolean;
  parentId?: number;
};

type textItem = {
  id: number;
  text: string;
};

/**
 * @description 游戏类型名称映射
 * @type {PositionTypeList}
 */
type PositionTypeList = {
  1: "个位";
  2: "十位";
  3: "百位";
  4: "千位";
};

/**
 * @description 定位类型 type 1:个位 2:十位 3:百位 4:千位
 * @type {PositionGameItem}
 */
type PositionGameItem = {
  id: number;
  type: number;
  number: number[];
  selectNumber: number[];
  text: textItem[];
  selectText: string;
};

/** 开奖历史 */
type LotteryHistoryItem = {
  issue: string;
  openCode: string;
  openTime: string;
};

/** 投注记录项 */
type BetHistoryItem = {
  id: string;
  issue: string;
  play_type_name: string;
  bet_count: number;
  originalBetString?: string;
  original_bet_string: string;
  single_bet_amount: string;
  total_amount: string;
  status: number;
  win_amount: string;
  create_time: string;
  openCode: string;
  lottery_id: number;

  totalAmount?: string;
  winAmount?: string;
  playTypeName?: string;
  betCount?: number;
  createTime?: string;
  lotteryId?: number;
  singleBetAmount?: string;
};

/** 投注记录响应 */
type BetHistoryResponse = {
  list: BetHistoryItem[];
  total: number;
  page: number;
  pageSize: number;
};

/** 投注详细响应 */
type BetDetailsParameter = {
  recordId: string;
  lotteryId: number;
  recordTime: string;
};
