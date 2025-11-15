function normalize(n: number | string): string {
	const s = String(n);
	if (/[eE]/.test(s)) {
		const x = Number(s);
		return x
			.toFixed(18)
			.replace(/(?:\.0+|(?<=\.[0-9]*?)0+)$/, '')
			.replace(/\.$/, '');
	}
	return s;
}

function toInteger(n: number | string) {
	const s = normalize(n);
	const neg = s.startsWith('-');
	const ns = neg ? s.slice(1) : s;
	const [intPart, decPart = ''] = ns.split('.');
	const scale = Math.pow(10, decPart.length);
	const intVal = Number(intPart + decPart || '0');
	return { intVal: neg ? -intVal : intVal, scale };
}

/**
 * add(a, b) returns a + b
 */
export function add(a: number | string, b: number | string): number {
	const A = toInteger(a);
	const B = toInteger(b);
	const scale = Math.max(A.scale, B.scale);
	const fa = scale / A.scale;
	const fb = scale / B.scale;
	return (A.intVal * fa + B.intVal * fb) / scale;
}

/**
 * sub(a, b) returns a - b;
 */
export function sub(a: number | string, b: number | string): number {
	const A = toInteger(a);
	const B = toInteger(b);
	const scale = Math.max(A.scale, B.scale);
	const fa = scale / A.scale;
	const fb = scale / B.scale;
	return (A.intVal * fa - B.intVal * fb) / scale;
}

/**
 * mul(a, b) returns a * b;
 */
export function mul(a: number | string, b: number | string): number {
	const A = toInteger(a);
	const B = toInteger(b);
	return (A.intVal * B.intVal) / (A.scale * B.scale);
}

/**
 * div(a, b, precision) returns a / b
 */
export function div(a: number | string, b: number | string, precision = 12): number {
	const A = toInteger(a);
	const B = toInteger(b);
	if (B.intVal === 0) throw new Error('Division by zero');
	const raw = (A.intVal * B.scale) / (B.intVal * A.scale);
	const factor = Math.pow(10, precision);
	return Math.round(raw * factor) / factor;
}

/**
 * sumAdd(...numbers) 多个数的累加
 * sumAdd(1.1, 2.2, 3.3, 4.4) => 11
 */
export function sumAdd(...numbers: (number | string)[]): number {
	if (numbers.length === 0) return 0;
	if (numbers.length === 1) return Number(numbers[0]);

	// 使用 reduce 和 add 方法进行累加
	return numbers.reduce((accumulator: number, current: number | string) => {
		return add(accumulator, current);
	}, 0);
}

/**
 * sumSub(...numbers) 多个数的连续减法
 * sumSub(5.5, 1.1, 2.2) => 2.2
 */
export function sumSub(...numbers: (number | string)[]): number {
	if (numbers.length === 0) return 0;
	if (numbers.length === 1) return Number(numbers[0]);

	// 第一个数作为被减数，后续数字进行减法操作
	return numbers.reduce((accumulator: number, current: number | string, index: number) => {
		if (index === 0) return Number(current);
		return sub(accumulator, current);
	}, 0);
}

/**
 * sumMul(...numbers) 多个数的连续乘法
 * sumMul(1.5, 2, 3) => 9
 */
export function sumMul(...numbers: (number | string)[]): number {
	if (numbers.length === 0) return 0;
	if (numbers.length === 1) return Number(numbers[0]);

	// 使用 reduce 和 mul 方法进行连续乘法
	return numbers.reduce((accumulator: number, current: number | string) => {
		return mul(accumulator, current);
	}, 1);
}

/**
 * sumDiv(...numbers) 多个数的连续除法
 * sumDiv(10, 2, 2.5) => 2
 */
export function sumDiv(...numbers: (number | string)[]): number {
	if (numbers.length === 0) return 0;
	if (numbers.length === 1) return Number(numbers[0]);

	// 第一个数作为被除数，后续数字进行除法操作
	return numbers.reduce((accumulator: number, current: number | string, index: number) => {
		if (index === 0) return Number(current);
		return div(accumulator, current);
	}, 0);
}

/**
 * - 默认保留小数点后 4 位（但不补零）
 * - 对多余小数位直接截断（不四舍五入）
 * - 去除多余的尾零和无意义的小数点
 *
 * 示例：
 * toFixed(29.56789) => '29.5678'
 * toFixed(19.50006) => '19.5'
 * toFixed(20.00000) => '20'
 */
export function toFixed(n: number | string, fractionDigits = 4): string {
	const s = normalize(n);
	const neg = s.startsWith('-');
	const ns = neg ? s.slice(1) : s;
	const parts = ns.split('.');
	const intPart = parts[0] || '0';
	const decPart = parts[1] || '';

	if (fractionDigits <= 0) {
		return (neg ? '-' : '') + intPart;
	}

	let truncated = decPart;
	if (truncated.length > fractionDigits) {
		truncated = truncated.slice(0, fractionDigits);
	}

	truncated = truncated.replace(/0+$/, '');

	if (!truncated) {
		return (neg ? '-' : '') + intPart;
	}

	return (neg ? '-' : '') + intPart + '.' + truncated;
}

export default {
	add,
	sub,
	mul,
	div,
	sumAdd,
	sumSub,
	sumMul,
	sumDiv,
	toFixed,
};
