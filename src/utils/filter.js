import { mapState, mapMutations } from 'vuex';
// import BScroll from 'better-scroll';
// const x = { a: BScroll };
// import { showToast } from 'vant';
// import { Row as Flexbox, Col as FlexboxItem, Popup, Cell, CellGroup as Group, Checkbox as CheckIcon } from 'vant';
// import Confirm from './Confirm.vue';
// import Alert from './Alert.vue';
import { ht, ft, gt, bt, kt, Ct, zt, At, Lt, Dt, Tt, Mt, Pt, Bt, jt, It, Ut, qt, Ht, Wt, $t, Et, lt, St, _t } from './util.js';
// import PermutationFiveService from '../../../service/permutationFive.service.js';

// const { userInfo, submitShow, popupPlayOrder, allBetOrder, betMoney, confirmBet, betUnit, betUnitChange } = PermutationFiveService();

export const Qt = {
	name: 'FilterThree',
	components: {
		// Flexbox,
		// FlexboxItem,
		// Popup,
		// Group,
		// Cell,
		// CheckIcon,
		// Confirm,
		// Alert,
	},
	data: function () {
		return {
			showAlert: !1,
			alertTitle: '',
			alertText: '',
			fourSetNum: [],
			threeSetNum: [],
			twoSetNum: [],
			oneSetNum: [],
			twoHasNum: [],
			threeHasNum: [],
			curPlay: 'twoSet',
			playDataId: 'twoSet',
			showChangePlayConfirm: !1,
			dingWeiDan: {
				flag: !1,
				bai: !1,
				shi: !1,
				ge: !1,
				da: !1,
				xiao: !1,
				dan: !1,
				shuang: !1,
				num: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
			},
			dingWei: {
				inc: !0,
				exc: !1,
				flag: !1,
				bai: '',
				shi: '',
				ge: '',
			},
			peiShuQ: { inc: !1, exc: !1, flag: !1, setCnt: ['', '', ''] },
			peiShu: { inc: !1, exc: !1, flag: !1, setCnt: ['', '', ''] },
			heFen: {
				inc: !0,
				exc: !1,
				flag: !1,
				setCnt: [
					{ bai: !1, shi: !1, ge: !1, cnt: '' },
					{ bai: !1, shi: !1, ge: !1, cnt: '' },
					{ bai: !1, shi: !1, ge: !1, cnt: '' },
				],
			},
			buDingHeFen: {
				flag: !1,
				hasErShuHe: !1,
				erShuHe: '',
				hasSanShuHe: !1,
				sanShuHe: '',
			},
			zhiWei: { flag: !1, start: '', end: '' },
			quanZhuan: { flag: !1, cnt: '' },
			shangJiang: { flag: !1, cnt: '' },
			paiChu: { flag: !1, cnt: '' },
			chaHaoWeiZhi: { flag: !1, bai: !1, shi: !1, ge: !1 },
			buDingWeiZhi: { inc: !1, exc: !1, flag: !1, han: '', fushi: '' },
			chongFu: {
				flag: !1,
				erChong: { inc: !1, exc: !1 },
				ererChong: { inc: !1, exc: !1 },
				sanChong: { inc: !1, exc: !1 },
				siChong: { inc: !1, exc: !1 },
			},
			xiongDi: {
				flag: !1,
				erXiongdi: { inc: !1, exc: !1 },
				sanXiongdi: { inc: !1, exc: !1 },
				siXiongdi: { inc: !1, exc: !1 },
			},
			duiShu: { inc: !1, exc: !1, flag: !1, setCnt: '' },
			danShuang: {
				flag: !1,
				dan: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
				shuang: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
			},
			daXiao: {
				flag: !1,
				da: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
				xiao: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
			},
			guoLv: [],
			teWei: [{ moShi: 'b', bai: '', shi: '', ge: '' }],
			heZhi: [{ moShi: 'z', zaiD: '', zaiX: '' }],
			heShu: [{ moShi: 'z', zaiD: '', zaiX: '' }],
			renWei: [{ moShi: 'b', weiShu: '1', zaiX: '' }],
			teZheng: [
				{
					moShi: 'p',
					cM: !1,
					erC: !1,
					sanC: !1,
					siC: !1,
					sCM: !1,
					dS: !1,
					lZ: !1,
					erLZ: !1,
					sanLZ: !1,
					siLZ: !1,
					yDS: !1,
					erDS: !1,
					sanDS: !1,
					siDS: !1,
					ySS: !1,
					erSS: !1,
					sanSS: !1,
					siSS: !1,
				},
			],
			span: [],
			mutex: [],
			differ: [{ moShi: 'z', zaiD: '', zaiX: '', disabled: !0 }],
			yuan: !0,
			jiao: !1,
			modes: !1,
			peiLvBfb: 0,
			rangeList: {
				silent: !0,
				tooltip: 'none',
				num: 0,
				min: 0,
				max: 13,
				interval: 0.01,
			},
			spriceBet: '1',
			sheetVisible: !1,
			totalSum: 0,
			betUnit: 1,
			priceNum: !1,
			customFlag: !0,
			customprice: ['5', '10', '50', '100', '500'],
			customprices: ['5', '10', '50', '100', '500'],
			scroll: '',
		};
	},
	props: ['lotName', 'playTypes'],
	computed: Object.assign(
		{},
		mapState({
			lotNames: function (t) {
				return t.lotName;
			},
			lottery: function (t) {
				return t.lottery.lottery;
			},
			peiLv: function (t) {
				return null;
				return t.lottery.peiLv;
			},
			ifOpenNewAward2: function (t) {
				return t.login.ifOpenNewAward;
			},
		}),
		{
			xzNum: function () {
				var t = [],
					e = this.allNum.join(','),
					i = {
						playType: this.playType + '#单式',
						betNum: e,
						betZhushu: this.allNum.length,
						maxRang: this.maxRange,
					};
				return (t.push(i), t);
			},
			hasSetFilter: function () {
				return (
					(this.hasDingWeiDan && this.dingWeiDan.flag) ||
					(this.hasDingWei && this.dingWei.flag) ||
					(this.hasPeiShuQ && this.peiShuQ.flag) ||
					(this.hasPeiShu && this.peiShu.flag) ||
					(this.hasHeFen && this.heFen.flag) ||
					(this.hasBuDingHeFen && this.buDingHeFen.flag) ||
					(this.hasZhiWei && this.zhiWei.flag) ||
					(this.hasQuanZhuan && this.quanZhuan.flag) ||
					(this.hasShangJiang && this.shangJiang.flag) ||
					(this.hasPaiChu && this.paiChu.flag) ||
					(this.hasChaHaoWeiZhi && this.chaHaoWeiZhi.flag) ||
					(this.hasBuDingWeiZhi && this.buDingWeiZhi.flag) ||
					(this.hasChongFu && this.chongFu.flag) ||
					(this.hasXiongDi && this.xiongDi.flag) ||
					(this.hasDuiShu && this.duiShu.flag) ||
					(this.hasDanShuang && this.danShuang.flag) ||
					(this.hasDaXiao && this.daXiao.flag)
				);
			},
			allNum: function () {
				var t = [];
				return (
					(t = this.filterByPlay(this.curPlay)),
					(t = this.filterByDingWeiDan(t, this.dingWeiDan)),
					(t = this.filterByDingWei(t, this.dingWei)),
					(t = this.filterByPeiShuQ(t, this.peiShuQ, this.hasPeiShuQ)),
					(t = this.filterByPeiShu(t, this.peiShu, this.hasPeiShu)),
					(t = this.filterByHeFen(t, this.heFen)),
					(t = this.filterByBuDingHeFen(t, this.buDingHeFen)),
					(t = this.filterByZhiWei(t, this.zhiWei)),
					(t = this.filterByQuanZhuan(t, this.quanZhuan)),
					(t = this.filterByShangJiang(t, this.shangJiang)),
					(t = this.filterByPaiChu(t, this.paiChu)),
					(t = this.filterByChaHaoWeiZhi(t, this.chaHaoWeiZhi)),
					(t = this.filterByBuDingWeiZhi(t, this.buDingWeiZhi)),
					(t = this.filterByChongFu(t, this.chongFu)),
					(t = this.filterByXiongDi(t, this.xiongDi)),
					(t = this.filterByDuiShu(t, this.duiShu)),
					(t = this.filterByDanShuang(t, this.danShuang)),
					(t = this.filterByDaXiao(t, this.daXiao)),
					('twoHas' !== this.curPlay && 'threeHas' !== this.curPlay) || (t = Vt(t)),
					this.hasSetFilter ? t : []
				);
			},
			playType: function () {
				return 'oneSet' === this.curPlay
					? '一定'
					: 'twoSet' === this.curPlay
						? '二定'
						: 'threeSet' === this.curPlay
							? '三定'
							: 'fourSet' === this.curPlay
								? '四定'
								: 'twoHas' === this.curPlay
									? '二字现'
									: 'threeHas' === this.curPlay
										? '三字现'
										: '';
			},
			maxRange: function () {
				if (null != this.peiLv) {
					if ('oneSet' === this.curPlay) return this.peiLv.configures['一定.all'].backRate;
					if ('twoSet' === this.curPlay) return this.peiLv.configures['二定.all'].backRate;
					if ('threeSet' === this.curPlay) return this.peiLv.configures['三定.all'].backRate;
					if ('fourSet' === this.curPlay) return this.peiLv.configures['四定.all'].backRate;
					if ('twoHas' === this.curPlay) return this.peiLv.configures['二字现.all'].backRate;
					if ('threeHas' === this.curPlay) return this.peiLv.configures['三字现.all'].backRate;
				}
			},
			ifOpenNewAward: function () {
				return 'undefined' === typeof this ? 'false' : this.ifOpenNewAward2[this.lotName];
			},
			showPlayOdd: function () {
				return ('plw' !== this.lotName && 'hnqxc' !== this.lotName) || 'true' !== this.ifOpenNewAward;
			},
			hasDingWeiDan: function () {
				return !!['oneSet'].includes(this.curPlay);
			},
			hasDingWei: function () {
				return !this.peiShuQ.inc && !this.peiShuQ.exc && !!['twoSet', 'threeSet', 'fourSet'].includes(this.curPlay);
			},
			hasPeiShuQ: function () {
				return (
					!this.dingWei.inc &&
					!this.dingWei.exc &&
					('twoSet' === this.curPlay ? 2 : 'threeSet' === this.curPlay ? 3 : 'fourSet' === this.curPlay && 3)
				);
			},
			hasPeiShu: function () {
				return 'twoHas' === this.curPlay ? 2 : 'threeHas' === this.curPlay && 3;
			},
			hasHeFen: function () {
				return !!['twoSet', 'threeSet', 'fourSet'].includes(this.curPlay);
			},
			hasBuDingHeFen: function () {
				return ['twoSet', 'twoHas'].includes(this.curPlay) ? 2 : !!['threeSet', 'fourSet', 'threeHas'].includes(this.curPlay) && 3;
			},
			hasZhiWei: function () {
				return !!['threeSet'].includes(this.curPlay);
			},
			hasQuanZhuan: function () {
				return !!['twoSet', 'threeSet', 'fourSet'].includes(this.curPlay);
			},
			hasShangJiang: function () {
				return this.hasQuanZhuan;
			},
			hasPaiChu: function () {
				return this.hasQuanZhuan;
			},
			hasChaHaoWeiZhi: function () {
				return !!['twoSet', 'threeSet'].includes(this.curPlay);
			},
			hasBuDingWeiZhi: function () {
				return !!['twoSet', 'threeSet', 'fourSet'].includes(this.curPlay);
			},
			hasChongFu: function () {
				return 'twoSet' === this.curPlay ? 2 : 'threeSet' === this.curPlay ? 3 : 'fourSet' === this.curPlay && 4;
			},
			hasXiongDi: function () {
				return 'twoSet' === this.curPlay
					? 2
					: 'threeSet' === this.curPlay
						? 3
						: 'fourSet' === this.curPlay
							? 4
							: 'twoHas' === this.curPlay
								? 2
								: 'threeHas' === this.curPlay && 3;
			},
			hasDuiShu: function () {
				return 'oneSet' !== this.curPlay;
			},
			hasDanShuang: function () {
				return 'twoSet' === this.curPlay
					? 3
					: 'threeSet' === this.curPlay
						? 3
						: 'fourSet' === this.curPlay
							? 3
							: 'twoHas' === this.curPlay
								? 2
								: 'threeHas' === this.curPlay && 3;
			},
			hasDaXiao: function () {
				return this.hasDanShuang;
			},
		}
	),
	methods: Object.assign(
		{},
		mapMutations({
			setXzNum: 'setXzNum',
			setLotName: 'setLotName',
			setPlayType: 'setPlayType',
		}),
		{
			defaultClick: function (t) {
				'A' != t.target.nodeName &&
					'INPUT' != t.target.nodeName &&
					'TEXTAREA' != t.target.nodeName &&
					'SPAN' != t.target.nodeName &&
					t.preventDefault();
			},
			sprice_zdy: function (t) {
				this.priceNum = !0;
			},
			clearCus: function () {
				this.priceNum = !1;
			},
			clickPrice: function (t) {
				((this.spriceBet = t), (this.priceNum = !1));
			},
			shezhi: function () {
				((this.customFlag = !1), (this.customprices = Object(n['a'])(this.customprice)));
			},
			clear_custom: function () {
				this.customFlag = !0;
			},
			shezhiprice: function () {
				((this.customFlag = !0), (this.customprice = Object(n['a'])(this.customprices)));
			},
			close: function () {
				this.bus.$emit('quickSelect', { quickSelectVisible: !1 });
			},
			closeSh: function () {
				this.sheetVisible = !1;
			},
			shopcar: function () {
				var t = this;
				(this.lotName != this.lotNames && (this.setLotName(this.lotName), this.setPlayType(this.playTypes), this.setXzNum({ reset: !0 })),
					this.xzNum.map(function (e) {
						((e.betUnit = t.betUnit), (e.rangeNum = t.rangeList.num));
					}),
					this.setXzNum({ xzNum: this.xzNum }),
					(this.sheetVisible = !1),
					// this.bus.$emit("toast", { name: "success", msg: "添加购物车成功" }),
					alert('添加购物车成功'),
					this.clearFilterResult());
			},
			bet: function () {
				var t = this;
				(this.xzNum.map(function (e) {
					((e.betUnit = t.betUnit), (e.rangeNum = t.rangeList.num));
				}),
					this.$store.dispatch('lottery/bets', { lotName: this.setData() }),
					(this.sheetVisible = !1),
					this.clearFilterResult());
			},
			setData: function () {
				var t = {},
					e = [];
				return (
					(t.betIssue = this.lottery.no),
					(t.lotName = this.lotName),
					this.xzNum.map(function (t) {
						var i = {};
						((i.backRate = t.rangeNum),
							(i.betUnit = t.betUnit),
							(i.playType = t.playType),
							(i.betNum = t.betNum),
							(i.betBeishu = t.betBeishu),
							(i.betZhushu = t.betZhushu),
							(e[e.length] = i));
					}),
					(t.items = e),
					t
				);
			},
			betNum: function () {
				var t = this,
					e = this;

				if (1 * this.allNum.length <= 0) {
					alert('请至少选择一注');
					return;
				}
				// else if (1 * this.spriceBet <= 0 || !this.spriceBet) {
				// 	alert'请输入金额');
				// 	return;
				// }
				// this.bus.$emit("toast", { name: "cancel", msg: "请输入金额" });
				else {
					// this.$store.dispatch("lottery/getLottery", this.lotName);
					var i = 0;
					if (
						(this.xzNum.map(function (e) {
							((e.betBeishu = t.spriceBet), (i += e.betBeishu * e.betZhushu));
						}),
						(this.totalSum = i),
						this.totalSum > 1e8)
					)
						return ((this.msg = !0), (this.msgType = 'cancel'), void (this.msgText = '单次下注不能过1亿'));

					// const playType = this.curPlay === 'twoSet' ? '二定' : 'threeSet' ? '三定' : '四定';

					// allBetOrder.value = {
					// 	betCount: this.totalSum,
					// 	gameType: `【${playType}#单式】`,
					// 	code: this.allNum.join(','),
					// 	items: [
					// 		{
					// 			betUnit: 1,
					// 			playType: '单式',
					// 			betNum: this.allNum.length,
					// 			singleBetAmount: t.spriceBet,
					// 		},
					// 	],
					// };

					// popupPlayOrder.value = this.allNum.join(',');

					// submitShow.value = true;

					// setTimeout(function () {
					// 	e.sheetVisible = !0;
					// }, 10);
				}
			},
			sprice: function (t) {
				var e = t.target;
				'LI' == e.nodeName && (this.spriceBet = e.innerHTML.trim());
			},
			alertHelp: function (t, e) {
				((this.alertTitle = t), (this.alertText = e), (this.showAlert = !0));
			},
			filterByDaXiao: function (t, e) {
				return this.hasDaXiao ? Ht(t, e) : t;
			},
			filterByDanShuang: function (t, e) {
				return this.hasDanShuang ? jt(t, e) : t;
			},
			filterByDuiShu: function (t, e) {
				if (e.inc) return t.filter((x) => this.isDuishu(x));
				if (e.exc) return t.filter((x) => !this.isDuishu(x));
				return t;
			},
			filterByXiongDi: function (t, e) {
				return this.hasXiongDi ? Pt(t, e) : t;
			},
			filterByChongFu: function (t, e) {
				const arr = this.hasChongFu ? Mt(t, e) : t;
				// 如果是二定
				if (t.length && t[0].replace(/\d/g, '').length === 2) {
					return this.hasChongFu ? Mt(t, e) : t;
				}
				// 如果是四定
				if (t.length && t[0].replace('X', '').length === 4) {
					if (e.ererChong.inc) {
						return arr;
					} else if (e.ererChong.exc) {
						return arr;
					} else if (e.sanChong.inc) {
						return arr;
					} else if (e.sanChong.exc) {
						return arr.filter((x) => !this.isFourSame(x));
					}
				}
				// return this.hasChongFu ? Mt(t, e) : t;

				// 过滤三数 和双数相同
				if (e.erChong.exc) {
					return arr.filter((x) => !this.hasThreeSame(x) && !this.isTwoSame(x));
				}
				if (e.erChong.inc) {
					return t.filter((x) => this.isTwoSame(x));
				}
				if (e.sanChong.exc) {
					return t.filter((x) => !this.hasThreeSame(x));
				}
				if (e.sanChong.inc) {
					return t.filter((x) => this.hasThreeSame(x));
				}
				return arr;
			},
			filterByBuDingWeiZhi: function (t, e) {
				return this.hasBuDingWeiZhi ? Tt(t, e) : t;
			},
			filterByChaHaoWeiZhi: function (t, e) {
				return this.hasChaHaoWeiZhi ? Dt(t, e) : t;
			},
			setDingWeiDanPos: function (t) {
				if (t.target && t.target.matches('li')) {
					var e = t.target.getAttribute('data-id');
					((this.dingWeiDan[e] = !this.dingWeiDan[e]), 'daxiaodanshuang'.includes(e) && this.getDingWeiDanNum());
				}
			},
			getDingWeiDanNum: function () {
				for (var t = [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1], e = 0; e < t.length; e++)
					(qt(e, 1) && this.dingWeiDan.da && (t[e] = !0),
						qt(e, 0) && this.dingWeiDan.xiao && (t[e] = !0),
						Zt(e, 1) && this.dingWeiDan.dan && (t[e] = !0),
						Zt(e, 0) && this.dingWeiDan.shuang && (t[e] = !0));
				this.dingWeiDan.num = t;
			},
			setDingWeiDanNum: function (t) {
				if (t.target && t.target.matches('li')) {
					var e = t.target.getAttribute('data-id');
					((this.dingWeiDan.num[e] = !this.dingWeiDan.num[e]), (this.dingWeiDan = JSON.parse(JSON.stringify(this.dingWeiDan))));
				}
			},
			setChaHaoWeiZhiPos: function (t) {
				if (t.target && t.target.matches('li')) {
					var e = t.target.getAttribute('data-id');
					this.chaHaoWeiZhi[e] = !this.chaHaoWeiZhi[e];
				}
			},
			filterByPaiChu: function (t, e) {
				return this.hasPaiChu ? Lt(t, e) : t;
			},
			filterByShangJiang: function (t, e) {
				return this.hasShangJiang ? At(t, e) : t;
			},
			filterByZhiWei: function (t, e) {
				return this.hasZhiWei ? St(t, e) : t;
			},
			filterByQuanZhuan: function (t, e) {
				return this.hasQuanZhuan ? zt(t, e) : t;
			},
			filterByHeFen: function (t, e) {
				return this.hasHeFen ? kt(t, e) : t;
			},
			filterByBuDingHeFen: function (t, e) {
				return this.hasBuDingHeFen ? Ct(t, e) : t;
			},
			setHeFenPos: function (t, e) {
				if (e.target && e.target.matches('li')) {
					var i = e.target.getAttribute('data-id');
					this.heFen.setCnt[t][i] = !this.heFen.setCnt[t][i];
				}
			},
			filterByPeiShu: function (t, e, i) {
				return this.hasPeiShu ? _t(t, e, i) : t;
			},
			filterByPeiShuQ: function (t, e, i) {
				return this.hasPeiShuQ ? bt(t, e, i) : t;
			},
			filterByDingWei: function (t, e) {
				return this.hasDingWei ? ft(t, e) : t;
			},
			filterByDingWeiDan: function (t, e) {
				return this.hasDingWeiDan ? gt(t, e) : t;
			},
			setDanShuangPos: function (t, e) {
				if (t.target && t.target.matches('li')) {
					var i = t.target.getAttribute('data-id');
					this.danShuang[e][i] = !this.danShuang[e][i];
				}
			},
			setDaXiaoPos: function (t, e) {
				if (t.target && t.target.matches('li')) {
					var i = t.target.getAttribute('data-id');
					this.daXiao[e][i] = !this.daXiao[e][i];
				}
			},
			getNestedValue: function (t) {
				var e = t.split('.');
				return e.reduce(function (t, e) {
					return t && t[e];
				}, this);
			},
			setNestedValue: function (t, e) {
				var i = t.split('.');
				i.reduce(function (t, n, a) {
					return (a === i.length - 1 && (t[n] = e), t[n]);
				}, this);
			},
			checkBoxChange: function (t, e, i) {
				(t === e && this.getNestedValue(e) && this.setNestedValue(i, !1), t === i && this.getNestedValue(i) && this.setNestedValue(e, !1));
			},
			inputNum: function (t, e) {
				var i = e.target.value;
				((i = i.replace(/[^\d]/g, '')), this.setNestedValue(t, i));
			},
			inputNumOnly: function (t, e) {
				var i = e.target.value;
				i = i.replace(/[^\d]/g, '');
				var n = new Set(),
					a = '',
					s = !0,
					o = !1,
					r = void 0;
				try {
					for (var l, c = i[Symbol.iterator](); !(s = (l = c.next()).done); s = !0) {
						var u = l.value;
						n.has(u) || (n.add(u), (a += u));
					}
				} catch (h) {
					((o = !0), (r = h));
				} finally {
					try {
						s || null == c.return || c.return();
					} finally {
						if (o) throw r;
					}
				}
				this.setNestedValue(t, a);
			},
			isDuishu: function (str) {
				const arr = str.replace(/X/g, '').split('');

				// const abs = Math.abs(Number(arr[0] - Number(arr[1])));

				// return abs === 5;

				if (arr.length === 2) {
					return Math.abs(Number(arr[0] - Number(arr[1]))) === 5;
				} else if (arr.length === 3) {
					const a1 = Math.abs(Number(arr[0] - Number(arr[1]))) === 5;
					const a2 = Math.abs(Number(arr[1] - Number(arr[2]))) === 5;
					const a3 = Math.abs(Number(arr[0] - Number(arr[2]))) === 5;
					return a1 || a2 || a3;
				}

				return false;
			},
			// 是否是双重数
			isTwoSame(str) {
				const s = String(str);
				if (s.length !== 4) return false; // 非 4 位直接返回 false
				return s[0] === s[1] || s[0] === s[2] || s[0] === s[3] || s[1] === s[2] || s[1] === s[3] || s[2] === s[3];
			},
			// 是否是三重数
			isTripleSame(str) {
				const s = String(str);
				if (s.length !== 4) return false; // 非 4 位直接返回 false
				return (
					(s[0] === s[1] && s[1] === s[2]) || // 前三相同
					(s[1] === s[2] && s[2] === s[3])
				);
			},
			// 三个数字一样
			hasThreeSame(n) {
				const s = String(n).padStart(4, '0');
				const cnt = {};
				for (const ch of s) cnt[ch] = (cnt[ch] || 0) + 1;
				return Object.values(cnt).includes(3); // 有且仅有 3 个相同
			},
			// 是否是四重数
			isFourSame(str) {
				const s = String(str);
				if (s.length !== 4) return false; // 非 4 位直接返回 false
				return s[0] === s[1] && s[1] === s[2] && s[2] === s[3];
			},
			// 生成所有三定数字
			genThreeAll() {
				const results = [];
				// 1. 决定 X 放在哪个下标（0/1/2/3）
				for (let xPos = 0; xPos < 4; xPos++) {
					// 2. 三层循环给 3 个数字位赋值
					for (let a = 0; a < 10; a++) {
						for (let b = 0; b < 10; b++) {
							for (let c = 0; c < 10; c++) {
								const arr = new Array(4);
								arr[xPos] = 'X'; // 放 X
								// 其余 3 位依次填 a,b,c
								let digitIdx = 0;
								for (let i = 0; i < 4; i++) {
									if (i !== xPos) arr[i] = String([a, b, c][digitIdx++]);
								}
								results.push(arr.join(''));
							}
						}
					}
				}
				return results.sort(); // 排序后返回
			},
			gen0000to9999() {
				return Array.from({ length: 10000 }, (_, i) => i.toString().padStart(4, '0'));
			},
			filterByPlay: function (t) {
				return ht(t, this);
			},
			cancelChangePlay: function () {
				this.showChangePlayConfirm = !1;
			},
			sureChangePlay: function () {
				((this.curPlay = this.playDataId), (this.showChangePlayConfirm = !1));
			},
			setPlay: function (t) {
				if (t.target && t.target.matches('.filter_mode')) {
					var e = t.target.getAttribute('data-id');
					if (((this.playDataId = e), this.curPlay === e)) return;
					if (this.hasSetFilter) return void (this.showChangePlayConfirm = !0);
					this.curPlay = this.playDataId;
				}
			},
			getAllNum: function () {
				var t = lt(),
					e = t.zeroX,
					i = t.oneX,
					n = t.twoX,
					a = t.threeX,
					s = t.twoHasNum,
					o = t.threeHasNum;
				((this.fourSetNum = e), (this.threeSetNum = i), (this.twoSetNum = n), (this.oneSetNum = a), (this.twoHasNum = s), (this.threeHasNum = o));
			},
			clearFilterResult: function () {
				('oneSet' === this.curPlay &&
					(this.dingWeiDan = {
						flag: !1,
						qian: !1,
						bai: !1,
						shi: !1,
						ge: !1,
						da: !1,
						xiao: !1,
						dan: !1,
						shuang: !1,
						num: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
					}),
					('twoSet' !== this.curPlay && 'threeSet' !== this.curPlay) ||
						(this.chaHaoWeiZhi = {
							flag: !1,
							bai: !1,
							shi: !1,
							ge: !1,
						}),
					'threeSet' === this.curPlay && (this.zhiWei = { flag: !1, start: '', end: '' }),
					('twoHas' !== this.curPlay && 'threeHas' !== this.curPlay) ||
						(this.peiShu = {
							inc: !1,
							exc: !1,
							flag: !1,
							setCnt: ['', '', ''],
						}),
					('twoSet' !== this.curPlay && 'threeSet' !== this.curPlay && 'fourSet' !== this.curPlay) ||
						((this.dingWei = {
							inc: !0,
							exc: !1,
							flag: !1,
							bai: '',
							shi: '',
							ge: '',
						}),
						(this.peiShuQ = {
							inc: !1,
							exc: !1,
							flag: !1,
							setCnt: ['', '', ''],
						}),
						(this.heFen = {
							inc: !0,
							exc: !1,
							flag: !1,
							setCnt: [
								{ bai: !1, shi: !1, ge: !1, cnt: '' },
								{ bai: !1, shi: !1, ge: !1, cnt: '' },
								{ bai: !1, shi: !1, ge: !1, cnt: '' },
							],
						}),
						(this.quanZhuan = { flag: !1, cnt: '' }),
						(this.shangJiang = { flag: !1, cnt: '' }),
						(this.paiChu = { flag: !1, cnt: '' }),
						(this.buDingWeiZhi = {
							inc: !1,
							exc: !1,
							flag: !1,
							han: '',
							fushi: '',
						})),
					'oneSet' !== this.curPlay &&
						((this.buDingHeFen = {
							flag: !1,
							hasErShuHe: !1,
							erShuHe: '',
							hasSanShuHe: !1,
							sanShuHe: '',
						}),
						(this.chongFu = {
							flag: !1,
							erChong: { inc: !1, exc: !1 },
							ererChong: { inc: !1, exc: !1 },
							sanChong: { inc: !1, exc: !1 },
							siChong: { inc: !1, exc: !1 },
						}),
						(this.xiongDi = {
							flag: !1,
							erXiongdi: { inc: !1, exc: !1 },
							sanXiongdi: { inc: !1, exc: !1 },
							siXiongdi: { inc: !1, exc: !1 },
						}),
						(this.duiShu = { inc: !1, exc: !1, flag: !1, setCnt: '' }),
						(this.danShuang = {
							flag: !1,
							dan: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
							shuang: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
						}),
						(this.daXiao = {
							flag: !1,
							da: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
							xiao: { inc: !1, exc: !1, bai: !1, shi: !1, ge: !1 },
						})));
			},
		}
	),
	watch: {
		priceNum: function (t) {
			t || (this.customFlag = !t);
		},
		spriceBet: function (t) {
			var cleaned = (t + '').replace(/[^\d]/g, '');
			this.spriceBet = cleaned;

			// 如果清理后的值为空，不进行后续处理
			if (!cleaned) return;

			var numValue = parseInt(cleaned);
			if (numValue > 1e7) {
				this.spriceBet = 1e7;
			}

			this.xzNum.map(function (e) {
				e.betBeishu = cleaned;
			});
		},
		xzNum: function (t) {
			this.rangeList.max = t[0].maxRang;
		},
		yuan: function (t) {
			t ? ((this.betUnit = 1), (this.jiao = !1)) : ((this.betUnit = 0.1), (this.jiao = !0));
		},
		jiao: function (t) {
			t ? ((this.betUnit = 0.1), (this.yuan = !1)) : ((this.betUnit = 1), (this.yuan = !0));
		},
		sheetVisible: function (t) {
			t || ((this.rangeList.num = 0), (this.yuan = !0), (this.share = !1));
		},
		allNum: function () {
			// var t = this;
			// "" == this.scroll
			//   ? this.$nextTick(function () {
			//       t.scroll = new x["a"](".scroll_result", {
			//         scrollY: !0,
			//         click: !0,
			//         stopPropagation: !0,
			//       });
			//     })
			//   : this.$nextTick(function () {
			//       t.scroll.refresh();
			//     });
		},
	},
	created: function () {
		this.getAllNum();
	},
	mounted: function () {
		// (this.$nextTick(function () {
		//   new x["a"](".glkd_content", { scrollY: !0 });
		// }),
		//   this.$store.dispatch("lottery/getPeiLv", { data: this.lotName }));
	},
};
