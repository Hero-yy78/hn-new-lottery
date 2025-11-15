
import { isMobileDevice } from './deviceDetection';
import dayjs from 'dayjs';

export function revisePath(path: string) {
	if (!path) {
		return '';
	}

	return path[0] == '/' ? path : `/${path}`;
}

export function createLink(url: string, id?: string) {
	const link = document.createElement('link');
	link.href = url;
	link.type = 'text/css';
	link.rel = 'stylesheet';
	if (id) {
		link.id = id;
	}

	setTimeout(() => {
		document.getElementsByTagName('head').item(0)?.appendChild(link);
	}, 0);
}

// 金额格式化 - 顯示小數點後4位數
export function formatMoney(value: string): string {
	return Number(value).toFixed(4);
}

/**
 * 金额格式化 - 保留两位小数且不四舍五入
 * 例如：123.456 -> 123.45，123.789 -> 123.78
 * @param value 要格式化的数值
 * @param decimals 要保留的小数位数，默认为2
 * @returns 格式化后的字符串
 */
export function formatAmount(value: number | string | undefined | null, decimals: number = 2): string {
	if (value === null || value === undefined || value === '') {
		return '0.00';
	}
	const num = parseFloat(String(value));
	if (isNaN(num)) {
		return String(value);
	}
	// 使用Math.floor来截断小数，不四舍五入
	const factor = Math.pow(10, decimals);
	const truncated = Math.floor(num * factor) / factor;
	return truncated.toFixed(decimals);
}

//手机号验证
export function validPhoneNumber(phone: string) {
	const reg = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/;
	return reg.test(phone.trim());
}

// 邮箱验证
export function validEmail(email: string) {
	const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
	return reg.test(email.trim());
}

// UTC+8时间转换为本地时区
export function formatTimeLocal(time: string, format: string = 'YYYY-MM-DD HH:mm:ss') {
	const utc8Time = dayjs.tz(time, 'Asia/Shanghai');

	return utc8Time.tz(dayjs.tz.guess()).format(format);
}
