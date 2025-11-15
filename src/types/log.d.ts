type LogItem = {
  /** 用户ID */
  user_id: string;
  /** 操作 */
  action: string;
  /** 操作内容 */
  content: string;
  /** 来源 */
  source: string;
  ip: string;
  /** 浏览器UA */
  user_agent: string;
  /** 操作时间 */
  create_time: string;
  /** 用户账号 */
  account: string;
  /** 用户昵称 */
  nickname: string;

  reference_id?: string;
};

type LogRequestParams = {
  page: number;
  limit: number;
  userId?: number;
  account?: string;
  ip?: string;
  startTime?: string;
  endTime?: string;
  lotteryId?: number;
  referenceId?: string;
};
