import { get, post } from '@/plugins/axios';
// import { OrderLotteryBet, BetHistoryResponse, BetDetailsParameter, OrderLotteryBetByInput, BetHistoryItem } from '@/types/lottery';
// import { BetParameter, ConfigItem } from '@/types/canada28';
import { GameItem } from '@/types/games';



// 投注历史响应类型
type BetHistoryApiResponse = { code: number; data: BetHistoryResponse; msg: string };

//彩票列表
export const lotteryList = async (): Promise<Res<GameItem[]>> => {
	try {
		return await get('/lottery/list', {}, true);
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//获取当前期号
export const lotteryCurrent = async (lotteryId: Number): Promise<any> => {
	try {
		const response = await get('/lottery/getCurrentIssue', { lotteryId });
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//获取最新开奖数据
export const lotteryOpenResult = async (lotteryId: Number): Promise<any> => {
	try {
		const response = await get('/lottery/getCurrentOpenResult', { lotteryId });
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//获取历史开奖数据
export const lotteryHistory = async (lotteryId: Number, limit?: number): Promise<any> => {
	try {
		const params: any = { lotteryId };
		if (limit) {
			params.limit = limit;
		}
		const response = await get('/lottery/historyOpenResults', params);
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//获取赔率
export const lotteryOdds = async (lotteryId: string, playType: any): Promise<any> => {
	try {
		const response = await get('/lottery/getMyBetOdds', {
			lotteryId,
			playType,
		});
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//投注
export const lotteryBet = async (data: OrderLotteryBet): Promise<any> => {
	try {
		const response = await post('/lottery/bet', data, true);
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//快速打单投注
export const lotteryQuickBet = async (data: OrderLotteryBetByInput): Promise<any> => {
	try {
		const response = await post('/lottery/betByInput', data, true);
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

//注单历史
export const lotteryBetHistory = async (params: { page: number; limit: number; lotteryId?: number }): Promise<BetHistoryApiResponse> => {
	try {
		const response = await get('/lottery/betHistory', params);
		if (response.data) {
			let data = response.data.list as BetHistoryItem[];
			data = data.map((item) => {
				{
					item.total_amount = item.totalAmount ?? '';
					item.win_amount = item.winAmount ?? '';
					item.bet_count = item.betCount ?? item.bet_count ?? '';
					item.play_type_name = item.playTypeName ?? '';
					item.create_time = item.createTime ?? '';
					item.lottery_id = item.lotteryId ?? 0;
					item.single_bet_amount = item.singleBetAmount ?? '';
					item.original_bet_string = item.originalBetString ?? item.original_bet_string ?? '';
					return item;
				}
			});

			response.data.list = data;
		}
		return response as BetHistoryApiResponse;
	} catch (err) {
	} finally {
	}
	return {} as BetHistoryApiResponse;
};

//撤销注单
export const lotteryCancelOrder = async (recordId: string, lotteryId: Number, issue: string): Promise<any> => {
	try {
		const response = await post('/lottery/cancelOrder', { recordId, lotteryId, issue }, true);
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};

// /** 获取PC28配置 */
// export const getPc28Config = async (): Promise<Response<ConfigItem>> => {
// 	try {
// 		const response = await get('/pc28/bet', {});
// 		return response as Response<ConfigItem>;
// 	} catch (err) {
// 	} finally {
// 	}
// 	return {} as Response<ConfigItem>;
// };

// /** PC28投注 */
// export const pc28Bet = async (param: BetParameter): Promise<any> => {
// 	try {
// 		const response = await post('/pc28/bet', param, true);
// 		return response as any;
// 	} catch (err) {
// 	} finally {
// 	}
// 	return {} as any;
// };

/** 查看注单详细下注号码 */
export const getBetDetails = async (params: BetDetailsParameter): Promise<any> => {
	try {
		const response = await get('/lottery/detailByRecordId', params);
		return response as any;
	} catch (err) {
	} finally {
	}
	return {} as any;
};
