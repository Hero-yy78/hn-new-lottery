import { ref } from 'vue';
// import { showToast } from 'vant';
// import SuccessImg from '@/assets/images/mobile/lottery/success.png';
import { lotteryOdds, lotteryBet, lotteryQuickBet } from '@/api/lotteryApi';
import {
	toPatterns,
	parseOrders,
	parseOneDigitOrders,
	PlayTypesEnum,
	OnePositionTypes,
	TwoPositionTypes,
	ThreePositionTypes,
	FourPositionTypes,
	getPlayTypeList,
	getPlayFourTypeList,
	parseMultiOrders,
	calculateNumberCombinations,
	generateAllPositionOrders,
} from '@/utils/lottery';
import type { BetItem, BetType, BetNumber, PositionGameItem } from '@/types/lottery';
import { debounce, cloneDeep } from 'lodash-es';
// import { closeLoading } from '@/utils';
import LotteryService from '../service/lottery.service';
import PermutationService from './permutation.service';
import useUserStore from '@/stores/userStore';
import { storeToRefs } from 'pinia';

let instance: any = null;

export function resetPermutationFiveService() {
	instance = null;
}

export default function PermutationFiveService() {
	const { fetchUserInfo } = useUserStore();
	const { userInfo, isLogin } = storeToRefs(useUserStore());
	const { gameActiveId } = LotteryService();
	const { currentIssue } = PermutationService();

	const betTypeList = ref<BetItem[]>([
		{
			id: 1,
			type: 1,
			number: 1,
			name: '一定玩法',
		},
		{
			id: 2,
			type: 1,
			number: 2,
			name: '二定玩法',
		},
		{
			id: 3,
			type: 1,
			number: 3,
			name: '三定玩法',
		},
		{
			id: 4,
			type: 1,
			number: 4,
			name: '四定玩法',
		},
		// 暫時隱藏二字現和三字現玩法
		// {
		// 	id: 5,
		// 	type: 2,
		// 	number: 2,
		// 	name: '二字现',
		// },
		// {
		// 	id: 6,
		// 	type: 2,
		// 	number: 3,
		// 	name: '三字现',
		// },
		// {
		// 	id: 7,
		// 	type: 3,
		// 	number: 2,
		// 	name: '单式输入',
		// 	hasChild: true,
		// },
		{
			id: 71,
			type: 3,
			number: 2,
			name: '二定单式',
			parentId: 7,
		},
		{
			id: 72,
			type: 3,
			number: 3,
			name: '三定单式',
			parentId: 7,
		},
		{
			id: 73,
			type: 3,
			number: 4,
			name: '四定单式',
			parentId: 7,
		},
		{
			id: 74,
			type: 3,
			number: 1,
			name: '一定单式',
			parentId: 7,
		},
		{
			id: 8,
			type: 4,
			name: '快选',
		},
		{
			id: 9,
			type: 5,
			name: '快速打单',
		},
	]);
	const betNumber = ref<BetNumber>(1);
	const betType = ref<BetType>(1);
	const betActive = ref(1);
	const betName = ref('二定玩法');
	const showChild = ref(false);
	const positionGame = ref<PositionGameItem[]>([
		{
			id: 1,
			type: 4,
			number: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			selectNumber: [],
			text: [
				{
					id: 1,
					text: '全',
				},
				{
					id: 2,
					text: '大',
				},
				{
					id: 3,
					text: '小',
				},
				{
					id: 4,
					text: '单',
				},
				{
					id: 5,
					text: '双',
				},
				{
					id: 6,
					text: '清',
				},
			],
			selectText: '',
		},
		{
			id: 2,
			type: 3,
			number: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			selectNumber: [],
			text: [
				{
					id: 1,
					text: '全',
				},
				{
					id: 2,
					text: '大',
				},
				{
					id: 3,
					text: '小',
				},
				{
					id: 4,
					text: '单',
				},
				{
					id: 5,
					text: '双',
				},
				{
					id: 6,
					text: '清',
				},
			],
			selectText: '',
		},
		{
			id: 3,
			type: 2,
			number: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			selectNumber: [],
			text: [
				{
					id: 1,
					text: '全',
				},
				{
					id: 2,
					text: '大',
				},
				{
					id: 3,
					text: '小',
				},
				{
					id: 4,
					text: '单',
				},
				{
					id: 5,
					text: '双',
				},
				{
					id: 6,
					text: '清',
				},
			],
			selectText: '',
		},
		{
			id: 4,
			type: 1,
			number: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			selectNumber: [],
			text: [
				{
					id: 1,
					text: '全',
				},
				{
					id: 2,
					text: '大',
				},
				{
					id: 3,
					text: '小',
				},
				{
					id: 4,
					text: '单',
				},
				{
					id: 5,
					text: '双',
				},
				{
					id: 6,
					text: '清',
				},
			],
			selectText: '',
		},
	]);
	const appearGame = ref({
		number: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
		selectNumber: [],
		text: [
			{
				id: 1,
				text: '全',
			},
			{
				id: 2,
				text: '大',
			},
			{
				id: 3,
				text: '小',
			},
			{
				id: 4,
				text: '单',
			},
			{
				id: 5,
				text: '双',
			},
			{
				id: 6,
				text: '清',
			},
		],
		selectText: '',
	});
	const betMoney = ref('');

	const allBetOrder = ref<any>({
		betCount: 0,
		gameType: '',
		code: '',
		items: [],
	});
	const submitShow = ref(false);
	const popupPlayOrder = ref('');
	const explainShow = ref(false);
	const quickShow = ref(false);
	const quickTypeList = ref([
		{
			id: 1,
			type: 1,
			number: 2,
			name: '二定',
		},
		{
			id: 2,
			type: 1,
			number: 3,
			name: '三定',
		},
		{
			id: 3,
			type: 1,
			number: 4,
			name: '四定',
		},
		{
			id: 4,
			type: 2,
			number: 2,
			name: '二字现',
		},
		{
			id: 5,
			type: 2,
			number: 3,
			name: '三字现',
		},
		{
			id: 6,
			type: 3,
			name: '定位胆',
		},
	]);
	const quickActive = ref(1);
	const fixedCheck = ref(0);
	const oddsShow = ref(false);
	const nowOddsTypeList = ref<PlayTypesEnum[]>([
		PlayTypesEnum.OOXX, // 第1,2位定位
		PlayTypesEnum.OXOX, // 第1,3位定位
		PlayTypesEnum.OXXO, // 第1,4位定位
		PlayTypesEnum.XOOX, // 第2,3位定位
		PlayTypesEnum.XOXO, // 第2,4位定位
		PlayTypesEnum.XXOO, // 第3,4位定位
	]);
	const codeType = ref<PlayTypesEnum>(PlayTypesEnum.OOXX);
	const codeOddsList = ref<any>([]);
	const codeOddsRate = ref('');
	const oddsLoading = ref(false);
	const betUnit = ref(1);
	const singleInputPositionType = ref<PlayTypesEnum[]>([]);
	const quickRef = ref();
	const quickOrderTypeList = ref([
		{
			id: 1,
			type: 1,
			number: 2,
			name: '全倒(定位)',
		},
		// {
		// 	id: 2,
		// 	type: 1,
		// 	number: 3,
		// 	name: '定位',
		// },
		// {
		// 	id: 3,
		// 	type: 1,
		// 	number: 4,
		// 	name: '任选/N字现',
		// },
	]);
	const quickOrderActive = ref(0);
	const codeInput = ref('');
	const resultCode = ref('');
	const betCount = ref(0);

	//玩法切换
	const betChange = (id: number, type: BetType) => {
		if (id === betActive.value) return;
		const stashBetActive = cloneDeep(betActive.value);
		const stashBetType = cloneDeep(betType.value);
		betActive.value = id;
		betType.value = type;
		showChild.value = false;
		betTypeList.value.forEach((item: any, index) => {
			if (item.id === id) {
				if (item.hasChild) {
					betActive.value = betTypeList.value[index + 1].id;
					showChild.value = true;
				} else if (item.parentId) {
					showChild.value = true;
				}
				if (item.number) {
					betNumber.value = item.number;
				} else {
					betNumber.value = 0;
				}
			}
		});
		if (type === 3) {
			let positionMapType = {
				1: OnePositionTypes,
				2: TwoPositionTypes,
				3: ThreePositionTypes,
			};
			singleInputPositionType.value = positionMapType[betNumber.value];
		}

		betName.value = betTypeList.value.map((item) => (item.id === betActive.value ? item.name : '')).join('');
		resetAll();
		oddsChange(betType.value, betNumber.value);
		if (betType.value === 4) {
			openQuick();
			betChange(stashBetActive, stashBetType);
		}
	};

	//赔率规则切换
	const oddsChange = (type: BetType, number: BetNumber) => {
		//定位
		if (type === 1 && number > 0) {
			let playTypeMap = {
				1: OnePositionTypes,
				2: TwoPositionTypes,
				3: ThreePositionTypes,
				4: FourPositionTypes,
			};
			codeType.value = playTypeMap[number][0];
			nowOddsTypeList.value = playTypeMap[number];
		}
	};

	// 定位玩法
	const positionGameSelect = (number: number, item) => {
		if (item.selectNumber.includes(number)) {
			item.selectNumber.splice(item.selectNumber.indexOf(number), 1);
			convertPositionGameToOrder();
		} else {
			item.selectNumber.push(number);
			let numberLimit = calcNumberLimit();
			if (betNumber.value > 1 && numberLimit > betNumber.value) {
				// alert('您只能选择' + betNumber.value + '行投注');
        alert('您只能选择' + betNumber.value + '行投注');
				item.selectNumber.splice(item.selectNumber.indexOf(number), 1);
				return;
			}
			convertPositionGameToOrder();
		}
	};

	// 现字玩法
	const apperGameSelect = (number: number, item) => {
		if (item.selectNumber.includes(number)) {
			item.selectNumber.splice(item.selectNumber.indexOf(number), 1);
		} else {
			item.selectNumber.push(number);
			convertApperGameToOrder();
		}
	};

	// 定位订单
	const convertPositionGameToOrder = () => {
		let numberLimit = calcNumberLimit();
		if (numberLimit < betNumber.value) {
			allBetOrder.value = {
				betCount: 0,
				gameType: '',
				code: '',
				items: [],
			};
			return;
		}
		const selectPlay = selectToPlay();
		if (selectPlay === '') return;

		// 如果是一字定玩法，使用新的 parseOneDigitOrders 函数
		if (betNumber.value === 1) {
			allBetOrder.value = parseOneDigitOrders(selectPlay, currentIssue.value.issue, gameActiveId.value, betMoney.value, betUnit.value);
		} else {
			allBetOrder.value = parseMultiOrders(selectPlay, currentIssue.value.issue, gameActiveId.value, betMoney.value, betUnit.value);
		}
	};

	// 字现订单
	const convertApperGameToOrder = () => {
		let gameTypeObj = {
			2: '二字现',
			3: '三字现',
		};
		let betTypeObj = {
			2: '2N,',
			3: '3N,',
		};

		// 计算注数：使用组合公式计算
		const selectedNumbers = appearGame.value.selectNumber;
		const type = betNumber.value;
		const betCount = calculateNumberCombinations(selectedNumbers, type);

		allBetOrder.value = {
			issue: currentIssue.value.issue,
			lotteryId: gameActiveId.value,
			betCount: betCount,
			gameType: gameTypeObj[betNumber.value],
			code: appearGame.value.selectNumber.join(','),
			items: [
				{
					betUnit: betUnit.value,
					playType: gameTypeObj[betNumber.value],
					betNum: betTypeObj[betNumber.value] + appearGame.value.selectNumber.join(','),
					singleBetAmount: betMoney.value,
				},
			],
		};
	};

	// 数字筛选
	const positionGameTextSelect = (text: string, item, type = 1) => {
		if (item.selectText === text && text !== '清') return;
		const textOpertion = {
			全: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			大: [5, 6, 7, 8, 9],
			小: [0, 1, 2, 3, 4],
			单: [1, 3, 5, 7, 9],
			双: [0, 2, 4, 6, 8],
			清: [],
		};

		if (type === 1) {
			if (textOpertion[text].length > 0) {
				// 计算已选择的行数，但排除当前正在操作的行
				let onSelectNumber = 0;
				positionGame.value.forEach((posItem) => {
					// 如果不是当前行且有选择，则计数
					if (posItem !== item && posItem.selectNumber.length > 0) {
						onSelectNumber += 1;
					}
				});
				// 如果其他行已经达到限制，则不允许当前行选择
				if (betNumber.value > 1 && onSelectNumber >= betNumber.value) {
					alert('您只能选择' + betNumber.value + '行投注');
					return;
				}
			}
			item.selectText = text;
			item.selectNumber = textOpertion[text];
			convertPositionGameToOrder();
		} else {
			item.selectText = text;
			item.selectNumber = textOpertion[text];
			convertApperGameToOrder();
		}
	};

	// 计算选中的数字个数=>用于限制定位数量 type 1:定位  2：字现
	const calcNumberLimit = (type = 1) => {
		let numberLimit = 0;
		if (type === 1) {
			positionGame.value.forEach((item) => {
				if (item.selectNumber.length) numberLimit += 1;
			});
		} else {
			numberLimit += appearGame.value.selectNumber.length;
		}
		return numberLimit;
	};

	//重置选中
	const resetSet = () => {
		positionGame.value.forEach((item) => {
			item.selectNumber = [];
			item.selectText = '';
		});
		appearGame.value.selectNumber = [];
	};

	// 将所有选中的数字拼接成字符串
	const selectToPlay = () => {
		let selectPlay = '';

		// 检查是否所有项目都没有选中数字
		const allEmpty = positionGame.value.every((item) => item.selectNumber.length === 0);
		if (allEmpty) {
			return '';
		}

		selectPlay = positionGame.value
			.map((item) => {
				return item.selectNumber.length > 0 ? item.selectNumber.join('') : 'X';
			})
			.join(',');

		return selectPlay;
	};

	// 全部重置
	const resetAll = () => {
		resetSet();
		resetQuick();
		allBetOrder.value = {
			betCount: 0,
			gameType: '',
			code: '',
			items: [],
		};
		betMoney.value = '';
	};

	//提交
	const onSubmit = () => {
		if (!isLogin.value) {
			alert('请先登录账号');
			return;
		}
		if (betType.value === 1) {
			let numberLimit = calcNumberLimit();
			if ((betNumber.value > 1 && numberLimit < betNumber.value) || numberLimit === 0) {
				alert('请选择' + betNumber.value + '行投注，同时每行至少选中一个数字');
				return;
			}
		} else if (betType.value === 2) {
			if (appearGame.value.selectNumber.length < betNumber.value) {
				alert('请选择至少选中' + betNumber.value + '个数字进行投注');
				return;
			}
		}

		// 檢查投注金額是否為空
		if (!betMoney.value || betMoney.value === '' || Number(betMoney.value) <= 0) {
			alert('请输入投注金额');
			return;
		}

		const betTotalMoney = Number(betMoney.value) * betUnit.value * allBetOrder.value.betCount;
		if (Number(userInfo.value.account.lotteryBalance) < betTotalMoney) {
			alert('账户余额不足');
			return;
		}

		// 先清空 popupPlayOrder
		popupPlayOrder.value = '';

		// 将所有订单的 number 拼接起来，用逗号隔开
		popupPlayOrder.value = allBetOrder.value.code;
		submitShow.value = true;
	};

	// 确认提交
	const confirmBet = debounce(() => {
		if (quickShow.value || betType.value === 5) {
			return quickBet();
		} else {
			return normalBet();
		}
	}, 500);

	//正常投注
	const normalBet = async () => {
		const { code } = await lotteryBet(allBetOrder.value);
		if (code === 0) {
			submitShow.value = false;
			resetAll();
			// closeLoading();
			// alert({
			// 	message: '下注成功',
			// 	icon: SuccessImg,
			// 	iconSize: '60px',
			// 	className: 'toast-success',
			// });
      alert('下注成功')
			fetchUserInfo();
		}
	};

	//快速投注
	const quickBet = async () => {
		const betTotalMoney = betMoney.value * betUnit.value * allBetOrder.value.betCount;
		if (Number(userInfo.value.account.lotteryBalance) < betTotalMoney) {
			alert('账户余额不足');
			return;
		}
		//重置
		if (quickRef.value && quickRef.value.clearFilterResult) {
			quickRef.value.clearFilterResult();
		}

		let params = {
			issue: currentIssue.value.issue,
			lotteryId: gameActiveId.value,
			betUnit: betUnit.value,
			singleBetAmount: betMoney.value,
			items: allBetOrder.value.code.split(','),
		};
		const { code } = await lotteryQuickBet(params);
		if (code === 0) {
			submitShow.value = false;
			quickShow.value = false;
			resetAll();
			resetQuick();
			// closeLoading();
			// alert({
			// 	message: '下注成功',
			// 	icon: SuccessImg,
			// 	iconSize: '60px',
			// 	className: 'toast-success',
			// });
			alert('下注成功')
			fetchUserInfo();
		}
	};

	// 打开快选
	const openQuick = () => {
		quickShow.value = true;
	};

	//获取赔率
	const getOdds = async () => {
		oddsLoading.value = true;
		let value = codeType.value;
		if (FourPositionTypes.includes(value)) {
			value = PlayTypesEnum.OOOO;
		}
		const { code, data } = await lotteryOdds(gameActiveId.value, value);
		if (code == 0) {
			if (FourPositionTypes.includes(codeType.value)) {
				codeOddsList.value = getPlayFourTypeList(codeType.value, 2);
			} else {
				codeOddsList.value = getPlayTypeList(codeType.value, 2);
			}
			codeOddsRate.value = data;
		}
		oddsLoading.value = false;
	};

	//打开赔率说明
	const onOddsShow = () => {
		if (!isLogin.value) {
			alert('请先登录账号');
			return;
		}
		oddsShow.value = true;
		console.log('打开赔率说明', oddsShow.value);
		getOdds();
	};

	//赔率类型切换
	const onCodeTypeChange = (type: PlayTypesEnum) => {
		codeType.value = type;
		codeOddsList.value = getPlayTypeList(codeType.value, 2);
	};

	//单位切换
	const betUnitChange = (unit: number) => {
		if (allBetOrder.value.items.length > 0) {
			allBetOrder.value.items.forEach((item) => {
				item.betUnit = unit;
			});
		}
	};

	// 处理正常定位功能
	const handleNormalPositionCode = () => {
		// 如果没有输入号码，提示错误
		if (!codeInput.value) {
			return;
		}

		// 将输入的字符串转换为大写，并将非X和非数字的字符转换为X
		let processedInput = codeInput.value.toUpperCase();
		processedInput = processedInput
			.split('')
			.map((c) => (c === 'X' ? 'X' : /[0-9]/.test(c) ? c : 'X'))
			.join('');

		// 限制最多4个字符
		if (processedInput.length > 4) {
			processedInput = processedInput.substring(0, 4);
		}

		// 不足4位的在后面补充X
		while (processedInput.length < 4) {
			processedInput += 'X';
		}

		let gameTypeObj = {
			1: '一字定',
			2: '二字定',
			3: '三字定',
			4: '四字定',
		};

		// 计算非X的数字个数
		const digitCount = processedInput.split('').filter((c) => c !== 'X').length;
		const gameTypeName = gameTypeObj[digitCount] || '四字定';

		resultCode.value = processedInput;
		betCount.value = 1;
		allBetOrder.value = {
			issue: currentIssue.value.issue,
			lotteryId: gameActiveId.value,
			betCount: betCount.value,
			gameType: `${gameTypeName}`,
			code: resultCode.value,
			items: [],
		};

		popupPlayOrder.value = resultCode.value;
	};

	// 处理全倒定位功能
	const handleAllPositionCode = () => {
		// 如果没有输入号码，提示错误
		if (!codeInput.value) {
			return;
		}

		// 将输入的字符串转换为大写，并将非X和非数字的字符转换为X
		let processedInput = codeInput.value.toUpperCase();
		processedInput = processedInput
			.split('')
			.map((c) => (c === 'X' ? 'X' : /[0-9]/.test(c) ? c : 'X'))
			.join('');

		// 限制最多4个字符
		if (processedInput.length > 4) {
			processedInput = processedInput.substring(0, 4);
		}

		// 生成全倒定位的订单
		const order = generateAllPositionOrders(processedInput, currentIssue.value.issue, 0, betMoney.value, betUnit.value);

		// // 如果没有生成有效的订单，提示错误
		if (!order || !order.items || order.items.length === 0) {
			return;
		}

		betCount.value = order.betCount;

		const betNumArr = <any>[];
		order.items.forEach((item) => {
			betNumArr.push(item.betNum);
		});

		resultCode.value = betNumArr.join(',');

		allBetOrder.value = {
			issue: currentIssue.value.issue,
			lotteryId: gameActiveId.value,
			betCount: betCount.value,
			gameType: `${order.gameType}`,
			code: resultCode.value,
			items: [],
		};

		popupPlayOrder.value = resultCode.value;
	};

	const quickChange = (id: number) => {
		if (quickOrderActive.value === id) {
			quickOrderActive.value = 0;
			handleNormalPositionCode();
		} else {
			quickOrderActive.value = id;
			handleAllPositionCode();
		}
	};

	const resetQuick = () => {
		quickOrderActive.value = 0;
		resultCode.value = '';
		betCount.value = 0;
		codeInput.value = '';
	};

	if (!instance) {
		instance = {
			userInfo,
			betTypeList,
			betActive,
			betChange,
			showChild,
			betNumber,
			positionGame,
			positionGameSelect,
			positionGameTextSelect,
			betMoney,
			betType,
			toPatterns,
			parseOrders,
			allBetOrder,
			resetAll,
			submitShow,
			onSubmit,
			popupPlayOrder,
			confirmBet,
			appearGame,
			apperGameSelect,
			explainShow,
			quickShow,
			openQuick,
			quickTypeList,
			quickActive,
			fixedCheck,
			oddsShow,
			betName,
			nowOddsTypeList,
			codeType,
			onOddsShow,
			codeOddsList,
			codeOddsRate,
			onCodeTypeChange,
			oddsLoading,
			betUnit,
			betUnitChange,
			isLogin,
			quickRef,
			quickOrderTypeList,
			quickOrderActive,
			codeInput,
			handleNormalPositionCode,
			handleAllPositionCode,
			betCount,
			resultCode,
			quickChange,
		};
	}

	return instance;
}
