type UserInfo = {
  uid: string;
  token: string;
  balance?: number;
  name?: string;
  userType?: string;
  account?: string;
  nickname?: string;
};

type VIPConfigType = {
  createTime: string;
  gameRebate: string;
  id: number;
  lotteryRebate: string;
  sportRebate: string;
  updateTime: string;
  videoRebate: string;
  vipbet: string;
  vipbirthday: string;
  vipgift: string;
  vipname: string;
  vipreward: string;
};

// 绑定取款账号信息
type WithdrawBindInfoItem = {
  /** 取款代码 微信支付宝等 */
  payCode: string;
  /** 账号名称 */
  account: string;
  /** 真实姓名 */
  realName: string;
  /** 附件图片名称地址等 */
  attachUrl: string;
  /** 银行名称，如果是绑定的银行卡账户 */
  bankName: string;
  /** 备注信息 */
  remark: string;
  /** 取款金额 */
  amount: string;
};

type WithdrawBindResponse = {
  id: number;
  userId: number;
  account: string;
  realName: string;
  payCode: string; // 支付类型，比如 "zfb"（支付宝）
  bankName: string | null;
  attachUrl: string; // 附件或图片 URL
  remark: string;
  createTime: string; // 时间字符串（格式：YYYY-MM-DD HH:mm:ss）
  updateTime: string;
  /** 取款支付ID */
  userPayId?: number;
  /** 取款密码 */
  payPassword?: string;
  amount: number;
};
