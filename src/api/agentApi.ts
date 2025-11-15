import { DetailReportType } from "@/enums/report";
import { get, post } from "@/plugins/axios";

/** 查询下级ID
 * @doc http://doc.test9wrgames.com/documentation#/%E4%BB%A3%E7%90%86%E6%95%B0%E6%8D%AE%E6%B1%87%E6%80%BB-%E6%8A%A5%E8%A1%A8%E7%AE%A1%E7%90%86/AgentDataController_findRebateDetail
 */
export const findNextSubordinates = async (
  uid: number
): Promise<Res<{ ids: string[]; type: string }>> => {
  try {
    return await get(
      "/agentData/findNextSubordinates",
      { nextUserId: uid },
      true
    );
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 分类账基本信息
 * 日不需要传时间，周需要传时间，月暂时不做
 */
export const reportGroupBetByDay = async ({
  lotteryId,
  uid,
  type,
  startTime,
  endTime,
}: {
  /** 彩种ID */
  lotteryId: number;
  /** 用户ID */
  uid: number;
  /** 类型，1-日级别 2-周级别[按周查询必须带时间范围]  */
  type: number;
  /** 开始时间，格式：YYYY-MM-DD HH:mm:ss */
  startTime?: string;
  /** 结束时间，格式：YYYY-MM-DD HH:mm:ss */
  endTime?: string;
}): Promise<Res<ReportGroupBet>> => {
  try {
    return await get(
      "/agentData/reportGroupBetByDay",
      { lotteryId, nextUserId: uid, type, startTime, endTime },
      true
    );
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 分类账具体到玩法信息
 * 日不需要传时间，周需要传时间，月暂时不做
 */
export const reportGroupBetByDayDetail = async ({
  lotteryId,
  nextUserId,
  type,
  startTime,
  endTime,
}: {
  /** 彩种ID */
  lotteryId: number;
  /** 下级用户ID */
  nextUserId: number;
  /** 类型，1-日级别 2-周级别[按周查询必须带时间范围]  */
  type: number;
  /** 开始时间，格式：YYYY-MM-DD HH:mm:ss */
  startTime?: string;
  /** 结束时间，格式：YYYY-MM-DD HH:mm:ss */
  endTime?: string;
}): Promise<Res<Record<string, CategoryReportItem>>> => {
  try {
    return await get(
      "/agentData/reportGroupBetByDayDetail",
      { lotteryId, nextUserId, type, startTime, endTime },
      true
    );
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 查詢投注列表
 * @param params 查詢參數
 */
export const findBetList = async (params: {
  page: number;
  limit: number;
  lotteryId: number;
  issue: string;
  betNumber?: string;
  account?: string;
  description: DetailReportType;
  type: DetailReportType;
}): Promise<Res<any>> => {
  try {
    return await get("/agentData/findBetList", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 查詢日志列表
 * @param params 查詢參數
 */
export const findLogs = async (
  params: LogRequestParams
): Promise<Res<Page<LogItem>>> => {
  try {
    return await get("/agentData/findLogs", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 查詢报表
 * @param params 查詢參數
 */
export const reportAll = async (
  params: ReportParams
): Promise<Res<ReportItem>> => {
  try {
    return await get("/agentData/reportAllByDay", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 查詢下級列表
 * @param params 查詢參數
 */
export const findAgents = async (params: {
  page: number;
  limit: number;
  status?: string;
}): Promise<Res<Page<any>>> => {
  try {
    return await get("/agentData/findAgents", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 股東新建代理
 * @param params 創建參數
 */
export const addAgent = async (params: {
  phone: string;
  password: string;
  nickname: string;
}): Promise<Res<null>> => {
  try {
    return await post("/agent/addAgent", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 修改代理昵称
 * @param params 修改參數
 */
export const editAgentNickname = async (params: {
  nickname: string;
  userId: number;
}): Promise<Res<string>> => {
  try {
    return await post("/agentData/editAgentNickname", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 針對直屬下級查詢某個用戶的回扣配置
 */
export const findUserOddsConfig = async (params: {
  lotteryId: number;
  appUserId: number;
  page?: number;
  limit?: number;
}): Promise<Res<any>> => {
  try {
    return await get("/agent/findUserOddsConfig", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 总代/代理的回扣配置页面
 */
export const agentOddsPage = async (params: {
  lotteryId: number;
  page?: number;
  limit?: number;
}): Promise<Res<any>> => {
  try {
    return await get("/agent/agentOddsPage", params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 代理全局回扣修改
 */
export const changeAgentOdds = async (params: {
  id: number;
  eatingOdds?: number; // 保留舊字段以兼容
  requestEat?: number; // 我自己想吃多少
  t?: string;
  page?: number;
  limit?: number;
}): Promise<Res<any>> => {
  const url = params.t
    ? "/agent/changeAgentOdds?t=" + new Date().getTime() + `&id=${params.id}`
    : "/agent/changeAgentOdds";
  try {
    return await post(url, params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};

/**
 * 針對自己直屬會員的單獨賠率修改
 */
export const changeUserOdds = async (params: {
  id: number;
  controlAppUserId: number;
  eatingOdds: number;
  t?: string;
  page?: number;
  limit?: number;
}): Promise<Res<any>> => {
  const url = params.t
    ? "/agent/changeUserOdds?t=" + new Date().getTime() + `&id=${params.id}`
    : "/agent/changeUserOdds";
  try {
    return await post(url, params, true);
  } catch (err) {
  } finally {
  }
  return {} as any;
};
