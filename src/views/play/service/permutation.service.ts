import { ref, shallowRef } from 'vue';
// import { showToast } from 'vant';
import dayjs from 'dayjs';
import { lotteryOpenResult, lotteryHistory, lotteryBetHistory, lotteryCancelOrder, lotteryCurrent, getBetDetails } from '@/api/lotteryApi';
import { debounce } from 'lodash-es';
import useUserStore from '@/stores/userStore';
import { storeToRefs } from 'pinia';
import { formatTimeLocal } from '@/utils/index';
import LotteryService from '../service/lottery.service';

let permutationInstance: any = null;
//倒计时
let countdownInterval: ReturnType<typeof setInterval> | null = null;
// 防止倒计时结束时重复调用
let isProcessingCountdownEnd = false;
// 防止 getLotteryOpenResult 并发调用和无限递归
let isFetchingOpenResult = false;
let openResultStartTime = 0; // 开始轮询的时间戳
let openResultTimeoutId: ReturnType<typeof setTimeout> | null = null; // getLotteryOpenResult 的 setTimeout ID
let getIssueTimeoutId: ReturnType<typeof setTimeout> | null = null; // getIssue 的 setTimeout ID
const MAX_OPEN_RESULT_TIME = 20000; // 最多轮询20秒

// 新增：歷史開獎數據輪詢相關變數
let isUpdatingLastTenData = false;
let lastTenDataRetryCount = 0;
let lastTenDataTimeoutId: ReturnType<typeof setTimeout> | null = null;

type RowItem = { odds: number; betNumber: string };
type GroupedItem = { id: number; items: RowItem[] };

export function resetPermutationService() {
	// 先设置卸载标志，确保正在运行的方法会立即返回
	if (permutationInstance && permutationInstance.isUninstall) {
		permutationInstance.isUninstall.value = true;
	}

	// 清除倒计时定时器
	if (countdownInterval) {
		clearInterval(countdownInterval);
		countdownInterval = null;
	}

	// 清除 getLotteryOpenResult 的 setTimeout
	if (openResultTimeoutId) {
		clearTimeout(openResultTimeoutId);
		openResultTimeoutId = null;
	}

	// 清除 getIssue 的 setTimeout
	if (getIssueTimeoutId) {
		clearTimeout(getIssueTimeoutId);
		getIssueTimeoutId = null;
	}

	// 清除歷史開獎數據輪詢定時器
	if (lastTenDataTimeoutId) {
		clearTimeout(lastTenDataTimeoutId);
		lastTenDataTimeoutId = null;
	}

	// 重置所有标志
	isProcessingCountdownEnd = false;
	isFetchingOpenResult = false;
	openResultStartTime = 0;
	isUpdatingLastTenData = false;
	lastTenDataRetryCount = 0;

	// 重置实例
	permutationInstance = null;
}

export default function PermutationService() {
	const { gameActiveId } = LotteryService();

	const tabMenu = ref([
		{
			id: 1,
			title: '投注区',
		},
		{
			id: 2,
			title: '我的注单',
		},
	]);
	const tabActive = ref(1);
	const historyShow = ref(false);
	const ruleShow = ref(false);
	const currentIssue = ref({
		closeTime: '',
		issue: '',
		lotteryId: 0,
		status: 0,
	});
	const countdownTime = ref('');
	const openResult = ref({
		issue: '',
		openCode: '',
		openTime: '',
	});
	const historyOpenResults = shallowRef<any>([]);
	const betUnit = ref(1);
	const orderPage = ref({
		page: 1,
		limit: 10,
		total: 0,
	});
	const orderList = shallowRef<any>([]);
	const scrollDisabled = ref(false);
	const orderLoading = ref(false);
	const orderDetail = ref({
		bet_count: 0,
		create_time: '',
		id: '',
		issue: '',
		original_bet_string: '',
		play_type_name: '',
		single_bet_amount: '',
		status: 0,
		total_amount: '',
		win_amount: '',
	});
	const detailShow = ref(false);
	const cancelShow = ref(false);
	const isUninstall = ref(false);
	const freshLoading = ref(false);
	const detailCodeShow = ref(false);
	const detailCodeLoading = ref(false);
	const codeOddsList = shallowRef<any>([]);
	const codeOddsRate = ref('');
	const isFreshOpenResult = ref(false);

	const tabChange = (id: number) => {
		const { isLogin } = storeToRefs(useUserStore());
		if (id === 2 && !isLogin.value) {
			alert('请先登录账号');
			return;
		}
		if (tabActive.value === id) return;
		tabActive.value = id;
		if (tabActive.value === 2) {
			scrollDisabled.value = false;
			orderLoading.value = false;
			orderPage.value.page = 1;
			orderPage.value.total = 0;
			orderList.value = [];
			infiniteHandlerOrder();
		}
	};

	//当前期号
	const getIssue = async (retryCount: number = 0) => {
		const { code, data } = await lotteryCurrent(gameActiveId.value);
		if (code == 0 && data) {
			currentIssue.value = data;
			data.closeTime = formatTimeLocal(data.closeTime);

			const closeTimeStamp = dayjs(data.closeTime).valueOf();
			const nowTimeStamp = dayjs().valueOf();

			if (closeTimeStamp > nowTimeStamp) {
				onCountdownTime();
				await getLotteryOpenResult();
			} else {
				// 倒计时已结束但没有新期号，重试最多10次
				if (retryCount < 10) {
					console.log(`倒计时已结束，第${retryCount + 1}次重试获取新期号...`);
					countdownTime.value = '00:00:00';
					// 2秒后重试，保存 timeout ID 以便清理
					getIssueTimeoutId = setTimeout(async () => {
						getIssueTimeoutId = null; // 执行后清除 ID
						await getIssue(retryCount + 1);
					}, 4000);
				} else {
					console.log('已重试10次，仍未获取到新期号');
					countdownTime.value = '00:00:00';
				}
			}
		}
	};

	//清除倒计时
	const clearCountdown = () => {
		if (countdownInterval) {
			clearInterval(countdownInterval);
			countdownInterval = null;
		}
	};

	//倒计时
	const onCountdownTime = () => {
		// 清除之前的倒计时
		if (countdownInterval) {
			clearInterval(countdownInterval);
			countdownInterval = null;
		}

		// 计算剩余时间并直接更新 DOM
		const updateCountdown = async () => {
			if (!currentIssue.value.closeTime) return;
			const closeTime = dayjs(currentIssue.value.closeTime);
			const now = dayjs();
			const diffSeconds = closeTime.diff(now, 'second');

			// 如果倒计时结束，重新获取期号
			if (diffSeconds <= 0) {
				// 使用标志防止重复执行
				if (isProcessingCountdownEnd) {
					return;
				}
				isProcessingCountdownEnd = true;

				if (countdownInterval) {
					clearInterval(countdownInterval);
					countdownInterval = null;
				}
				await getIssue();
				const { fetchUserInfo } = useUserStore();
				const { isLogin } = storeToRefs(useUserStore());
				if (isLogin.value) {
					fetchUserInfo();
				}
				// 执行完成后重置标志
				isProcessingCountdownEnd = false;
				return;
			}

			// 格式化倒计时时间
			const hours = Math.floor(diffSeconds / 3600);
			const minutes = Math.floor((diffSeconds % 3600) / 60);
			const seconds = diffSeconds % 60;

			// 格式化时间字符串
			const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

			// 直接更新 DOM，而不是响应式变量
			const countdownElements = document.querySelectorAll('[data-countdown]');
			countdownElements.forEach((el) => {
				if (el) el.textContent = timeString;
			});

			// 仍然保留响应式变量，但不用于频繁渲染
			// 只用于初始化或其他需要的场景
			countdownTime.value = timeString;
		};

		// 立即更新一次
		updateCountdown();

		// 启动定时器，每秒更新一次
		countdownInterval = setInterval(updateCountdown, 1000);
	};

	//最新开奖数据
	const getLotteryOpenResult = async () => {
		if (isUninstall.value) return;

		// 防止并发请求
		if (isFetchingOpenResult) {
			console.log('getLotteryOpenResult 正在执行中，跳过本次调用');
			return;
		}

		isFetchingOpenResult = true;

		try {
			const { code, data } = await lotteryOpenResult(gameActiveId.value);
			if (freshLoading.value) freshLoading.value = false;

			if (code == 0 && data) {
				const issueDiff = Number(currentIssue.value.issue) - Number(data.issue);

				console.log('issueDiff', issueDiff);

				if (issueDiff > 1) {
					// 期号差距大于1，需要轮询更新
					isFreshOpenResult.value = true;

					// 如果是第一次发现期号落后，记录开始时间
					if (openResultStartTime === 0) {
						openResultStartTime = Date.now();
					}

					// 检查是否超过最大轮询时间
					const elapsedTime = Date.now() - openResultStartTime;
					if (elapsedTime < MAX_OPEN_RESULT_TIME) {
						// 2秒后重试，保存 timeout ID 以便清理
						openResultTimeoutId = setTimeout(() => {
							openResultTimeoutId = null; // 执行后清除 ID
							isFetchingOpenResult = false; // 释放锁，允许重试
							getLotteryOpenResult();
						}, 4000);
					} else {
						openResult.value = data; // 使用当前数据
						isFreshOpenResult.value = false;
						openResultStartTime = 0; // 重置时间戳
						isFetchingOpenResult = false;
						getHistoryResult();
					}
				} else {
					// 期号正常，重置时间戳
					openResult.value = data;
					isFreshOpenResult.value = false;
					openResultStartTime = 0;
					isFetchingOpenResult = false;
					getHistoryResult();
				}
			} else {
				// 请求失败
				isFetchingOpenResult = false;
			}
		} catch (error) {
			console.error('getLotteryOpenResult 错误:', error);
			isFetchingOpenResult = false;
		}
	};

	//获取历史开奖数据 - 加入輪詢機制
	const getHistoryResult = async () => {
		if (isUpdatingLastTenData) {
			return;
		}

		isUpdatingLastTenData = true;
		lastTenDataRetryCount++;

		try {
			const { code, data } = await lotteryHistory(gameActiveId.value, 100);
			if (code == 0) {
				if (data.length > 0) {
					data.forEach((item: any) => {
						item.openTime = formatTimeLocal(item.openTime);
					});
				}
				historyOpenResults.value = data;

				// 檢查期號是否一致
				const latestIssue = data[0]?.issue;
				const currentOpenResultIssue = openResult.value.issue;

				if (latestIssue === currentOpenResultIssue) {
					// 期號一致，更新用戶餘額和投注紀錄
					updateUserInfoAndBetHistory();
					isUpdatingLastTenData = false;
				} else {
					// 期號不一致，3秒後重試
					lastTenDataTimeoutId = setTimeout(() => {
						lastTenDataTimeoutId = null;
						isUpdatingLastTenData = false;
						getHistoryResult();
					}, 3000);
				}
			} else {
				isUpdatingLastTenData = false;
			}
		} catch (error) {
			console.error('getHistoryResult 錯誤:', error);
			isUpdatingLastTenData = false;
		}
	};

	// 更新用戶餘額和投注紀錄
	const updateUserInfoAndBetHistory = async () => {
		try {
			// 更新用戶餘額
			const { fetchUserInfo } = useUserStore();
			const { isLogin } = storeToRefs(useUserStore());
			if (isLogin.value) {
				await fetchUserInfo();
			}

			// 更新投注紀錄 - 如果當前在「我的注單」分頁，自動重置分頁並拉取注單
			if (tabActive.value === 2) {
				resetOrder();
				infiniteHandlerOrder();
			}
		} catch (error) {
			console.error('更新用戶餘額和投注紀錄失敗:', error);
		}
	};

	//获取注单记录
	const infiniteHandlerOrder = async () => {
		if (scrollDisabled.value || orderLoading.value) {
			return;
		}
		orderLoading.value = true;
		const params = {
			page: orderPage.value.page,
			limit: orderPage.value.limit,
			lotteryId: gameActiveId.value,
		};
		const { code, data } = await lotteryBetHistory(params);

		if (code == 0) {
			if (data.list && data.list.length > 0) {
				data.list.forEach((item: any) => {
					item.create_time = formatTimeLocal(item.create_time);
				});
				orderPage.value.page += 1;
				orderPage.value.total = data.total;
				orderList.value = [...orderList.value, ...data.list];

				if (orderList.value.length >= data.total) {
					scrollDisabled.value = true;
				}
			} else {
				scrollDisabled.value = true;
			}
			orderLoading.value = false;
		}
	};

	//查看注单详情
	const onOrderDetail = (item:any) => {
		orderDetail.value = item;
		detailShow.value = true;
	};

	//撤销注单
	const onOrderCancelLoading = ref(false);
	const onOrderCancel = debounce(async (item:any) => {
		try {
			onOrderCancelLoading.value = true;
			const { code } = await lotteryCancelOrder(orderDetail.value.id, gameActiveId.value, orderDetail.value.issue);
			if (code == 0) {
				cancelShow.value = false;
				alert('撤销成功');
				scrollDisabled.value = false;
				orderLoading.value = false;
				orderPage.value.page = 1;
				orderPage.value.total = 0;
				orderList.value = [];
				infiniteHandlerOrder();
			}
		} finally {
			onOrderCancelLoading.value = false;
		}
	}, 500);

	// 重置开奖信息
	const resetOpenInfo = () => {
		currentIssue.value = {
			closeTime: '',
			issue: '',
			lotteryId: 0,
			status: 0,
		};
		openResult.value = {
			issue: '',
			openCode: '',
			openTime: '',
		};
	};

	// 充值注单历史
	const resetOrder = () => {
		orderList.value = [];
		orderPage.value = {
			page: 1,
			limit: 10,
			total: 0,
		};
		scrollDisabled.value = false;
		orderLoading.value = false;
	};

	//刷新
	const onFresh = debounce(() => {
		freshLoading.value = true;
		getLotteryOpenResult();
	}, 500);

	//查看注单号码详情
	const onDetails = () => {
		detailCodeShow.value = true;
		getDetails();
	};

	const getDetails = async () => {
		detailCodeLoading.value = true;
		let params = {
			lotteryId: gameActiveId.value,
			recordId: orderDetail.value.id,
			recordTime: orderDetail.value.create_time,
		};
		const { code, data } = await getBetDetails(params);
		detailCodeLoading.value = false;
		if (code === 0) {
			if (data.length > 0) {
				data.forEach((item:any) => {
					item.odds = Number(item.odds);
				});
				codeOddsList.value = groupedResult(data, 2);
			} else {
				codeOddsList.value = [];
			}
		}
	};

	const groupedResult = (result: RowItem[], itemsPerRow: number) => {
		const groupedResult: GroupedItem[] = [];
		for (let i = 0; i < result.length; i += itemsPerRow) {
			const rowItems: RowItem[] = [];

			// 添加这一行的所有项目
			for (let j = 0; j < itemsPerRow; j++) {
				if (i + j < result.length) {
					rowItems.push(result[i + j]);
				}
			}

			// 将这一行添加到结果中
			groupedResult.push({
				id: i / itemsPerRow + 1,
				items: rowItems,
			});
		}
		return groupedResult;
	};

	const toggleRuleShow = () => {
		ruleShow.value = !ruleShow.value;
	};

	if (!permutationInstance) {
		permutationInstance = {
			tabMenu,
			tabActive,
			historyShow,
			currentIssue,
			countdownTime,
			isUninstall,
			openResult,
			historyOpenResults,
			betUnit,
			orderList,
			scrollDisabled,
			orderLoading,
			orderDetail,
			detailShow,
			detailCodeShow,
			cancelShow,
			onOrderCancel,
			freshLoading,
			onFresh,
			detailCodeLoading,
			codeOddsList,
			codeOddsRate,
			getIssue,
			tabChange,
			onDetails,
			resetOrder,
			resetOpenInfo,
			onOrderDetail,
			clearCountdown,
			getHistoryResult,
			getLotteryOpenResult,
			infiniteHandlerOrder,
			onOrderCancelLoading,
			updateUserInfoAndBetHistory,
			ruleShow,
			toggleRuleShow,
		};
	}

	return permutationInstance;
}
