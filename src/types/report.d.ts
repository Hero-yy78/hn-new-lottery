type CategoryReportItem = {
  betAmount: string;
  betCount: number;
  profitAmount: string;
  rebateAmount: string;
  winAmount: string;
  name?: string;
  uid?: string;
  showDetails?: boolean;
  details?: CategoryReportItem[];
};

type ReportGroupBet = {
  username: string;
  userId: number;
  results?: CategoryReportItem;
  showDetails?: boolean;
  details?: ReportGroupBet[];
  level?: number;
  subUsers?: string[];
  betAmount?: string;
  betCount?: number;
  profitAmount?: string;
  rebateAmount?: string;
  winAmount?: string;
  name?: string;
  /** 用户层级 */
  type?: string;
};

type ReportParams = {
  lotteryId: number;
  /** 类型，1-日级别 2-周级别[按周查询必须带时间范围] */
  type: number;
  /** 用户ID */
  nextUserId?: number;
  /** 开始时间，格式：YYYY-MM-DD HH:mm:ss */
  startTime?: string;
  /** 结束时间，格式：YYYY-MM-DD HH:mm:ss */
  endTime?: string;
};

type ReportAmount = {
  /** 总投注 */
  betAmount?: string;
  /** 总注单 */
  betCount?: string;
  /** 总盈利 */
  profitAmount?: string;
  /** 下发总反水 */
  rebateAmount?: string;
};

type ReportResultItem = {
  /** 会员 */
  hy?: ReportAmount;
  /** 平台 */
  pt?: ReportAmount;
  /** 总代 */
  zd?: ReportAmount;
  /** 代理 */
  dl?: ReportAmount;
};

/** 数据项,会员没有反水 rebateAmount
 * type是dl代理的话，dl里面有rebateAmount result 只有 hy,dl,zd
 * type是zd总代的话，zd里面有rebateAmount result 只有 hy,dl,zd,pt
 * type是admin管理员的话，pt里面有rebateAmount result 只有hy,zd,pt
 */
type ReportItem = {
  /** 是否有下级用户 */
  hasNext: boolean;
  result: ReportResultItem;
  /** 用户类型 管理员admin 总代zd 代理dl */
  type: string;
  userId: number;
  username: string;
};
