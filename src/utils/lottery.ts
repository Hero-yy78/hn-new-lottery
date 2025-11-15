// 解析一条订单
export const occupySymbol = 'X';

export class OrderParseDto {
	betCount: number; // 注数
	gameType: LotteryBaseType; // 玩法
	orders: { number: string; playType: PlayTypesEnum }[]; // 号码和玩法
	constructor(data: any) {
		this.betCount = data.betCount;
		this.gameType = data.betType;
		this.orders = expandSelections(data.selections);
	}
}

//格式比如一字定千位下注号码123456 = 1234,X,X,X
function parseOrder(raw: string) {
	if (!/^[0-9X,]+$/.test(raw)) {
		throw new Error('只能输入数字 0–9 或 X');
	}
	// 直接保持字符串 "0,1" 或 occupySymbol
	const selections = raw.split(',').map((item) => (item.toUpperCase() === occupySymbol ? occupySymbol : item.split('').join(',')));

	for (const sel of selections) {
		if (sel === occupySymbol) continue;
		const nums = sel.split(',');
		const numSet = new Set(nums);
		if (numSet.size !== nums.length) {
			throw new Error('每个位置的号码不能重复');
		}
	}

	// 几字定 = 非 occupySymbol 的位数
	const activeCount = selections.filter((sel) => sel !== occupySymbol).length;
	if (activeCount < 1 || activeCount > 4) throw new Error('不支持的玩法');

	const betType = `${['', '一', '二', '三', '四'][activeCount]}字定`;

	// 注数 = 非 occupySymbol 位的个数乘积
	let betCount = 1;
	for (const sel of selections) {
		if (sel === occupySymbol) continue;
		betCount *= sel.split(',').length;
	}

	return { selections, betType, betCount };
}

/**
 * 把 parseOrder 生成的 selections 转成真实号码组合
 * @param selections parseOrder 返回的 selections
 * @returns string[] 所有展开的组合
 */
function expandSelections(selections: string[]) {
	// 把每个位置的可能值拆开
	const options = selections.map((sel) => (sel === occupySymbol ? [occupySymbol] : sel.split(',')));

	// 笛卡尔积展开
	function cartesian(arr: string[][]): string[] {
		return arr.reduce<string[]>(
			(acc, cur) => {
				const result: string[] = [];
				for (const a of acc) {
					for (const c of cur) {
						result.push(a + c);
					}
				}
				return result;
			},
			['']
		);
	}

	const numbers = cartesian(options);

	// 生成 playType
	function getPlayType(num: string): PlayTypesEnum {
		return num
			.split('')
			.map((c) => (c === occupySymbol ? occupySymbol : 'O'))
			.join('') as PlayTypesEnum;
	}

	return numbers.map((num) => ({
		number: num,
		playType: getPlayType(num),
	}));
}

// 批量解析
export function parseOrders(raw: string): OrderParseDto {
	const { selections, betType, betCount } = parseOrder(raw);
	return new OrderParseDto({ selections, betType, betCount });
}

//多定解析
/**
 * 多定解析函数
 * @param raw 原始投注字符串
 * @param issue 期号
 * @param lotteryId 彩票ID
 * @param singleBetAmount 单注金额
 * @param betUnit 投注单位
 * @param codeLimit 代码位数限制，默认为4，如果小于4，则会去除前面的位数
 * @returns 解析后的订单对象
 */
export function parseMultiOrders(
	raw: string,
	issue: string,
	lotteryId: Number = 0,
	singleBetAmount: number,
	betUnit: number,
	codeLimit: number = 4
): any {
	// 如果输入为空，返回空对象
	if (!raw) {
		return {
			issue,
			lotteryId: Number(lotteryId),
			betCount: 0,
			gameType: '',
			items: [],
		};
	}

	// 使用parseOrder解析raw字符串，获取selections、betType和betCount
	const { betType, betCount } = parseOrder(raw);

	// 处理realCode，根据codeLimit去除前面的位数
	let realCode = raw;
	if (codeLimit < 4 && raw.startsWith('X,')) {
		// 如果是以X,开头，则去除前缀
		const parts = raw.split(',');
		realCode = parts.slice(4 - codeLimit).join(',');
	}

	// 处理betRealNum，与betNum类似
	let betRealNum = raw;
	if (codeLimit < 4 && raw.startsWith('X,')) {
		const parts = raw.split(',');
		betRealNum = parts.slice(4 - codeLimit).join(',');
	}

	// 创建返回对象
	return {
		issue,
		lotteryId: Number(lotteryId),
		betCount,
		gameType: betType,
		code: raw, // 原始代码
		realCode, // 添加真实代码（去除前缀后）
		items: [
			{
				betUnit,
				playType: betType,
				betNum: raw,
				betRealNum, // 添加真实投注号码（去除前缀后）
				singleBetAmount,
				betCount, // 添加注数
			},
		],
	};
}

/**
 * 专门用于解析一字定玩法的订单
 * @param raw 格式如 "01,01,X,X" 转换为 "01,X,X,X;X,01,X,X"
 * @param issue 期号
 * @param lotteryId 彩票ID
 * @param singleBetAmount 单注金额
 * @param betUnit 投注单位
 * @param codeLimit 代码位数限制，默认为4，如果小于4，则会去除前面的位数
 * @returns 解析后的订单对象
 */
export function parseOneDigitOrders(
	raw: string,
	issue: string = '',
	lotteryId: Number = 0,
	singleBetAmount: number = 0,
	betUnit: number = 1,
	codeLimit: number = 4
): any {
	// 如果输入为空，返回空订单
	if (!raw) {
		return {
			issue,
			lotteryId: Number(lotteryId),
			betCount: 0,
			gameType: '一字定',
			items: [],
		};
	}

	// 检查格式是否正确
	if (!/^[0-9X,]+$/.test(raw)) {
		console.warn('格式错误，只能输入数字 0–9 或 X');
		return {
			issue,
			lotteryId: Number(lotteryId),
			betCount: 0,
			gameType: '一字定',
			items: [],
		};
	}

	// 将输入按逗号分割
	const positions = raw.split(',');

	// 生成所有非X位置的一字定组合
	const bets: string[] = [];

	// 遍历每个位置
	for (let i = 0; i < positions.length; i++) {
		// 如果这个位置不是X
		if (positions[i] !== occupySymbol && positions[i] !== 'X') {
			// 创建一个新的下注数组，全部填充为X
			const newBet = Array(positions.length).fill('X');
			// 将当前位置的数字放入对应位置
			newBet[i] = positions[i];
			// 将这个下注添加到结果中
			bets.push(newBet.join(','));
		}
	}

	// 计算注数 - 一字定的注数是所有非X位置的数字总数
	let betCount = 0;

	// 统计非X位置的数字总数
	for (let i = 0; i < positions.length; i++) {
		if (positions[i] !== occupySymbol && positions[i] !== 'X') {
			// 每个位置的数字数量就是字符串的长度
			betCount += positions[i].length;
		}
	}

	// 计算每个投注的注数
	const betCounts = bets.map((bet) => {
		// 对于格式如 "01,X,X,X" 的投注，注数应该是数字的个数
		// 首先分割成位置数组
		const positions = bet.split(',');

		// 统计非X位置的数字总数
		let count = 0;
		for (const pos of positions) {
			if (pos !== 'X') {
				// 每个位置的数字数量就是字符串的长度
				count += pos.length;
			}
		}

		return count;
	});

	// 创建多个items，每个位置对应一个item
	const items = bets.map((bet, index) => {
		// 根据codeLimit去除前面的位数，生成realBetNum
		let betRealNum = bet;
		if (codeLimit < 4 && bet.length > codeLimit) {
			// 计算需要去除的前缀长度（包括逗号）
			const prefixLength = 4 - codeLimit;
			// 去除前面的位数和逗号
			const parts = bet.split(',');
			betRealNum = parts.slice(prefixLength).join(',');
		}

		return {
			betUnit,
			playType: '一字定',
			betNum: bet,
			betRealNum, // 添加真实投注号码（去除前缀后）
			singleBetAmount,
			betCount: betCounts[index], // 添加每个投注的注数
		};
	});

	// 创建 code 字段，用 items 里面的 betNum 进行拼接，用分号分割
	const code = bets.join(';');

	// 创建 realCode 字段，根据codeLimit去除前面的位数
	let realCode = code;
	if (codeLimit < 4) {
		// 处理每个投注，去除前缀
		const realBets = bets.map((bet) => {
			const parts = bet.split(',');
			return parts.slice(4 - codeLimit).join(',');
		});
		realCode = realBets.join(';');
	}

	// 返回订单对象
	return {
		issue,
		lotteryId: Number(lotteryId),
		betCount,
		gameType: '一字定',
		code,
		realCode, // 添加真实代码（去除前缀后）
		items,
	};
}

/**
 * 计算字现玩法的注数
 * @param numbers 选择的数字数组
 * @param type 字现类型（2或〉3）
 * @returns 注数
 */
export function calculateNumberCombinations(numbers: number[], type: number): number {
	if (!numbers || numbers.length === 0) return 0;
	if (numbers.length < type) return 0;

	// 计算组合数 C(n,k) = n! / (k! * (n-k)!)
	const n = numbers.length;
	const k = type;

	// 计算阶乘
	const factorial = (num: number): number => {
		if (num <= 1) return 1;
		return num * factorial(num - 1);
	};

	// 计算组合数
	return factorial(n) / (factorial(k) * factorial(n - k));
}

/**
 * 按玩法把号码转成带占位符(X)的组合；不会改变任何数字的原始索引位置
 * @param type 玩法
 * @param value 必须为4位字符串，如 "1562"
 * @param placeholder 占位符，默认 'X'
 * @returns string[] 号码组合数组
 */
export function toPatterns(type: '一字定' | '二字定' | '三字定', value: string): string[] {
	if (value.length !== 4) throw new Error('只支持4位号码，如 "1562"');
	const chars = [...value];

	const reveal = (idxs: number[]) => {
		const arr = Array(chars.length).fill(occupySymbol);
		idxs.forEach((i) => (arr[i] = chars[i]));
		return arr.join('');
	};

	// 从 4 个位置里选 k 个位置显现原数字（组合，保持原索引）
	const comb = (k: number): string[] => {
		const res: string[] = [];
		const dfs = (start: number, picked: number[], left: number) => {
			if (left === 0) {
				res.push(reveal(picked));
				return;
			}
			for (let i = start; i <= chars.length - left; i++) {
				dfs(i + 1, [...picked, i], left - 1);
			}
		};
		dfs(0, [], k);
		return res;
	};

	switch (type) {
		case '一字定':
			return comb(1); // 4 选 1
		case '二字定':
			return comb(2); // 4 选 2
		case '三字定':
			return comb(3); // 4 选 3
	}
}

/**
 * 字符串号码转数组
 * @param code 号码
 * @returns number[] 号码组合数组
 */
export function stringCodeToArray(code: string): number[] {
	return code.split('').map((c) => parseInt(c));
}

/**
 * 定位PlayTypesEnum获取所有排列
 * @param playType 玩法类型
 * @param itemsPerRow 每行显示的项目数，默认为 1
 * @returns 所有可能的数字排列组合，包含 id、code 和 items 属性
 */
export function getPlayTypeList(playType: PlayTypesEnum, itemsPerRow: number = 1): { id: number; code?: string; items?: { code: string }[] }[] {
	// 定义数字可选范围
	const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
	const result: string[] = [];

	// 将玩法类型转换为字符串模板
	const template = playType.toString();

	// 如果是字现玩法，直接返回空数组
	if (playType === PlayTypesEnum['2N'] || playType === PlayTypesEnum['3N']) {
		return [];
	}

	// 生成所有可能的排列组合
	generateCombinations(template, 0, '');

	/**
	 * 递归生成所有可能的排列组合
	 * @param template 模板字符串，如 "OXXX"
	 * @param index 当前处理的位置
	 * @param current 当前生成的组合
	 */
	function generateCombinations(template: string, index: number, current: string): void {
		// 如果已经处理完所有位置，将结果添加到数组中
		if (index === template.length) {
			result.push(current);
			return;
		}

		// 如果当前位置是 'O'，表示这个位置是定位，需要生成所有可能的数字
		if (template[index] === 'O') {
			// 遍历所有可能的数字
			for (const digit of digits) {
				generateCombinations(template, index + 1, current + digit);
			}
		}
		// 如果当前位置是 'X'，表示这个位置不是定位，使用 'X' 占位
		else if (template[index] === 'X') {
			generateCombinations(template, index + 1, current + 'X');
		}
		// 其他情况，直接使用字符本身
		else {
			generateCombinations(template, index + 1, current + template[index]);
		}
	}

	// 如果每行只显示一个项目，直接返回原始格式
	if (itemsPerRow === 1) {
		return result.map((code, index) => ({
			id: index + 1,
			code: code,
		}));
	}

	// 定义类型
	type RowItem = { code: string };
	type GroupedItem = { id: number; items: RowItem[] };

	// 如果每行显示多个项目，将数组分组
	const groupedResult: GroupedItem[] = [];
	for (let i = 0; i < result.length; i += itemsPerRow) {
		const rowItems: RowItem[] = [];

		// 添加这一行的所有项目
		for (let j = 0; j < itemsPerRow; j++) {
			if (i + j < result.length) {
				rowItems.push({ code: result[i + j] });
			}
		}

		// 将这一行添加到结果中
		groupedResult.push({
			id: i / itemsPerRow + 1,
			items: rowItems,
		});
	}

	return groupedResult;
}

/**
 * 生成四定位的所有可能组合
 * @param pattern 输入的模式，如 "0XXX"，其中数字表示固定值，X表示需要生成所有可能的数字(0-9)
 * @param itemsPerRow 每行显示的项目数，默认为1
 * @returns 所有可能的组合数组，格式为 {id: number, code: string} 或分组格式
 */
export function getPlayFourTypeList(pattern: string, itemsPerRow: number = 1): any {
	// 检查输入模式是否有效
	if (!pattern || pattern.length !== 4) {
		console.error('模式必须是4位长度');
		return [];
	}

	const result: string[] = [];

	// 递归函数生成所有组合
	function generateCombinations(currentPattern: string, position: number, currentCombination: string): void {
		// 如果已经处理完所有位置，将结果添加到数组中
		if (position === 4) {
			result.push(currentCombination);
			return;
		}

		// 如果当前位置是固定值，直接使用该值
		if (currentPattern[position] !== 'X') {
			generateCombinations(currentPattern, position + 1, currentCombination + currentPattern[position]);
		} else {
			// 如果当前位置是X，生成所有可能的数字(0-9)
			for (let i = 0; i <= 9; i++) {
				generateCombinations(currentPattern, position + 1, currentCombination + i);
			}
		}
	}

	// 开始生成组合
	generateCombinations(pattern, 0, '');

	// 如果每行只显示一个项目，直接返回 {id, code} 格式
	if (itemsPerRow === 1) {
		return result.map((code, index) => ({
			id: index + 1,
			code: code,
		}));
	}

	// 定义类型
	type RowItem = { code: string };
	type GroupedItem = { id: number; items: RowItem[] };

	// 如果每行显示多个项目，将数组分组
	const groupedResult: GroupedItem[] = [];
	for (let i = 0; i < result.length; i += itemsPerRow) {
		const rowItems: RowItem[] = [];

		// 添加这一行的所有项目
		for (let j = 0; j < itemsPerRow; j++) {
			if (i + j < result.length) {
				rowItems.push({ code: result[i + j] });
			}
		}

		// 将这一行添加到结果中
		groupedResult.push({
			id: i / itemsPerRow + 1,
			items: rowItems,
		});
	}

	return groupedResult;
}

/**
 * 全倒定位函数
 * 根据输入的数字和占位符，生成所有可能的定位组合
 * @param input 输入的数字字符串，如 "12"
 * @param issue 期号
 * @param lotteryId 彩票ID
 * @param singleBetAmount 单注金额
 * @param betUnit 投注单位
 * @returns 解析后的订单对象
 */
export function generateAllPositionOrders(
	input: string,
	issue: string = '',
	lotteryId: Number = 0,
	singleBetAmount: number = 0,
	betUnit: number = 1
): any {
	// 生成所有可能的排列
	function generatePermutations(arr: string[]): string[][] {
		if (arr.length <= 1) return [arr];
		const result: string[][] = [];

		for (let i = 0; i < arr.length; i++) {
			const current = arr[i];
			const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
			const permutations = generatePermutations(remaining);

			for (const perm of permutations) {
				result.push([current, ...perm]);
			}
		}

		return result;
	}

	// 生成位置的组合（从positions中选择count个位置）
	function generateCombinations(positions: number[], count: number): number[][] {
		if (count === 0) return [[]];
		if (positions.length < count) return [];

		const result: number[][] = [];

		for (let i = 0; i <= positions.length - count; i++) {
			const current = positions[i];
			const remaining = positions.slice(i + 1);
			const subCombinations = generateCombinations(remaining, count - 1);

			for (const subComb of subCombinations) {
				result.push([current, ...subComb]);
			}
		}

		return result;
	}

	// 生成所有可能的定位组合
	function generatePositionCombinations(digits: string[], positions: number[]): string[] {
		const result: string[] = [];
		const digitPermutations = generatePermutations(digits);
		// 生成位置的组合（不是排列）
		const positionCombinations = generateCombinations(positions, digits.length);

		for (const perm of digitPermutations) {
			for (const posComb of positionCombinations) {
				const combination = ['X', 'X', 'X', 'X'];

				// 将数字放入选定的位置
				for (let i = 0; i < perm.length; i++) {
					combination[posComb[i]] = perm[i];
				}

				result.push(combination.join(''));
			}
		}

		return result;
	}

	// 生成位置的所有排列
	function generatePositionPermutations(positions: number[]): number[][] {
		if (positions.length <= 1) return [positions];
		const result: number[][] = [];

		for (let i = 0; i < positions.length; i++) {
			const current = positions[i];
			const remaining = [...positions.slice(0, i), ...positions.slice(i + 1)];
			const permutations = generatePositionPermutations(remaining);

			for (const perm of permutations) {
				result.push([current, ...perm]);
			}
		}

		return result;
	}

	// 处理输入
	let digits: string[];
	let combinations: string[];

	if (input.includes('X')) {
		// 如果包含X，则补全到4位
		const code = input.padEnd(4, 'X');
		const positions = code.split('');

		// 分离非X位置和X位置
		const nonXPositions: number[] = [];
		digits = [];

		for (let i = 0; i < positions.length; i++) {
			if (positions[i] !== 'X') {
				nonXPositions.push(i);
				digits.push(positions[i]);
			}
		}

		// 如果没有非X位置，返回空对象
		if (nonXPositions.length === 0) {
			return {
				issue,
				lotteryId: Number(lotteryId),
				betCount: 0,
				gameType: '',
				items: [],
			};
		}

		// 生成数字的所有排列
		const digitPermutations = generatePermutations(digits);

		// 生成最终的所有组合
		combinations = [];
		for (const perm of digitPermutations) {
			const combination = ['X', 'X', 'X', 'X'];

			// 将非X位置填充为排列的数字
			for (let i = 0; i < nonXPositions.length; i++) {
				combination[nonXPositions[i]] = perm[i];
			}

			combinations.push(combination.join(''));
		}
	} else {
		// 如果不包含X，则根据输入的数字生成所有可能的定位组合
		digits = input.split('');

		// 生成所有可能的位置组合（4个位置中选择digits.length个位置）
		const positions = [0, 1, 2, 3];
		combinations = generatePositionCombinations(digits, positions);
	}

	// 生成最终的返回对象
	const gameType = `${['', '一', '二', '三', '四'][digits.length]}字定`;
	const _items = combinations.map((betNum) => ({
		betUnit,
		playType: gameType,
		betNum,
		singleBetAmount,
	}));

	const items = Array.from(new Set(_items.map((x) => JSON.stringify(x)))).map((x) => JSON.parse(x));

	return {
		issue,
		lotteryId: Number(lotteryId),
		betCount: items.length,
		gameType,
		items,
	};
}

/**
 * 排列三全倒定位函数
 * 根据输入的数字和占位符，生成所有可能的三位数定位组合（第一位固定为X）
 * @param input 输入的数字字符串，如 "12"
 * @param issue 期号
 * @param lotteryId 彩票ID
 * @param singleBetAmount 单注金额
 * @param betUnit 投注单位
 * @returns 解析后的订单对象
 */
export function generateAllPositionOrdersForPL3(
	input: string,
	issue: string = '',
	lotteryId: Number = 0,
	singleBetAmount: number = 0,
	betUnit: number = 1
): any {
	// 生成所有可能的排列
	function generatePermutations(arr: string[]): string[][] {
		if (arr.length <= 1) return [arr];
		const result: string[][] = [];

		for (let i = 0; i < arr.length; i++) {
			const current = arr[i];
			const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
			const permutations = generatePermutations(remaining);

			for (const perm of permutations) {
				result.push([current, ...perm]);
			}
		}

		return result;
	}

	// 生成位置的组合（从positions中选择count个位置）
	function generateCombinations(positions: number[], count: number): number[][] {
		if (count === 0) return [[]];
		if (positions.length < count) return [];

		const result: number[][] = [];

		for (let i = 0; i <= positions.length - count; i++) {
			const current = positions[i];
			const remaining = positions.slice(i + 1);
			const subCombinations = generateCombinations(remaining, count - 1);

			for (const subComb of subCombinations) {
				result.push([current, ...subComb]);
			}
		}

		return result;
	}

	// 生成所有可能的定位组合（排列三：只有3个位置）
	function generatePositionCombinations(digits: string[], positions: number[]): string[] {
		const result: string[] = [];
		const digitPermutations = generatePermutations(digits);
		// 生成位置的组合（不是排列）
		const positionCombinations = generateCombinations(positions, digits.length);

		for (const perm of digitPermutations) {
			for (const posComb of positionCombinations) {
				const combination = ['X', 'X', 'X']; // 排列三只有3位

				// 将数字放入选定的位置
				for (let i = 0; i < perm.length; i++) {
					combination[posComb[i]] = perm[i];
				}

				// 第一位固定为X，后面跟三位数
				result.push('X' + combination.join(''));
			}
		}

		return result;
	}

	// 处理输入
	let digits: string[];
	let combinations: string[];

	if (input.includes('X')) {
		// 如果包含X，则补全到3位
		const code = input.padEnd(3, 'X');
		const positions = code.split('');

		// 分离非X位置和X位置
		const nonXPositions: number[] = [];
		digits = [];

		for (let i = 0; i < positions.length; i++) {
			if (positions[i] !== 'X') {
				nonXPositions.push(i);
				digits.push(positions[i]);
			}
		}

		// 如果没有非X位置，返回空对象
		if (nonXPositions.length === 0) {
			return {
				issue,
				lotteryId: Number(lotteryId),
				betCount: 0,
				gameType: '',
				items: [],
			};
		}

		// 生成数字的所有排列
		const digitPermutations = generatePermutations(digits);

		// 生成最终的所有组合
		combinations = [];
		for (const perm of digitPermutations) {
			const combination = ['X', 'X', 'X']; // 排列三只有3位

			// 将非X位置填充为排列的数字
			for (let i = 0; i < nonXPositions.length; i++) {
				combination[nonXPositions[i]] = perm[i];
			}

			// 第一位固定为X，后面跟三位数
			combinations.push('X' + combination.join(''));
		}
	} else {
		// 如果不包含X，则根据输入的数字生成所有可能的定位组合
		digits = input.split('');

		// 生成所有可能的位置组合（3个位置中选择digits.length个位置）
		const positions = [0, 1, 2]; // 排列三只有3个位置
		combinations = generatePositionCombinations(digits, positions);
	}

	// 生成最终的返回对象，过滤重复值
	const gameType = `${['', '一', '二', '三'][digits.length]}字定`;
	const _items = combinations.map((betNum) => ({
		betUnit,
		playType: gameType,
		betNum,
		singleBetAmount,
	}));

	const items = Array.from(new Set(_items.map((x) => JSON.stringify(x)))).map((x) => JSON.parse(x));

	return {
		issue,
		lotteryId: Number(lotteryId),
		betCount: items.length,
		gameType,
		items,
	};
}

export type LotteryBaseType = '一字定' | '二字定' | '三字定' | '四字定' | '二字现' | '三字现';

export enum LotteryCodeEnum {
	PLW = 'plw',
	QXC = 'qxc',
	SSPLW = 'ssplw',
	SSQXC = 'ssqxc',
	M3PLW = 'm3plw',
	M3QXC = 'm3qxc',
}

export enum PlayTypesEnum {
	OXXX = 'OXXX',
	XOXX = 'XOXX',
	XXOX = 'XXOX',
	XXXO = 'XXXO',
	OOXX = 'OOXX',
	OXOX = 'OXOX',
	OXXO = 'OXXO',
	XOOX = 'XOOX',
	XOXO = 'XOXO',
	XXOO = 'XXOO',
	OOOX = 'OOOX',
	OOXO = 'OOXO',
	OXOO = 'OXOO',
	XOOO = 'XOOO',
	OOOO = 'OOOO',
	'2N' = '2N',
	'3N' = '3N',
}

// 定位类型数组定义
// 1定位玩法（只有一个位置是定位）
export const OnePositionTypes = [
	PlayTypesEnum.OXXX, // 第1位定位
	PlayTypesEnum.XOXX, // 第2位定位
	PlayTypesEnum.XXOX, // 第3位定位
	PlayTypesEnum.XXXO, // 第4位定位
];

// 2定位玩法（有两个位置是定位）
export const TwoPositionTypes = [
	PlayTypesEnum.OOXX, // 第1,2位定位
	PlayTypesEnum.OXOX, // 第1,3位定位
	PlayTypesEnum.OXXO, // 第1,4位定位
	PlayTypesEnum.XOOX, // 第2,3位定位
	PlayTypesEnum.XOXO, // 第2,4位定位
	PlayTypesEnum.XXOO, // 第3,4位定位
];

// 3定位玩法（有三个位置是定位）
export const ThreePositionTypes = [
	PlayTypesEnum.OOOX, // 第1,2,3位定位
	PlayTypesEnum.OOXO, // 第1,2,4位定位
	PlayTypesEnum.OXOO, // 第1,3,4位定位
	PlayTypesEnum.XOOO, // 第2,3,4位定位
];

// 4定位玩法（所有位置都是定位）
export const FourPositionTypes = ['0XXX', '1XXX', '2XXX', '3XXX', '4XXX', '5XXX', '6XXX', '7XXX', '8XXX', '9XXX'];

// 排列3 1定位玩法（只有一个位置是定位）
export const PltOnePositionTypes = [
	PlayTypesEnum.XOXX, // 第2位定位
	PlayTypesEnum.XXOX, // 第3位定位
	PlayTypesEnum.XXXO, // 第4位定位
];

// 排列3 2定位玩法（有两个位置是定位）
export const PltTwoPositionTypes = [
	PlayTypesEnum.XOOX, // 第2,3位定位
	PlayTypesEnum.XOXO, // 第2,4位定位
	PlayTypesEnum.XXOO, // 第3,4位定位
];

// 排列3 3定位玩法（有三个位置是定位）
export const PltThreePositionTypes = [
	PlayTypesEnum.XOOO, // 第2,3,4位定位
];

// 字现玩法
export const NumberTypes = [
	PlayTypesEnum['2N'], // 2字现
	PlayTypesEnum['3N'], // 3字现
];
