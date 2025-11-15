import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
const DEFAULT_TZ = 'Asia/Shanghai';
dayjs.tz.setDefault(DEFAULT_TZ);

/**
 * 格式化时间为固定字符串
 * - 如果不传 tz，则按 UTC 格式化（与原实现兼容）
 * - 如果传 tz 为字符串（如 'Asia/Shanghai'），则按该时区格式化
 * - 如果传 tz 为数字（小时偏移，例如 8），则按该时区偏移格式化
 * @param t 时间戳（秒或毫秒）或可转为 number 的字符串
 * @param fmt 格式，默认 'YYYY-MM-DD HH:mm:ss'
 * @param tz 可选时区（IANA 名称）或时区偏移（小时数，例如 8）
 */
export function formatUTC(t?: number | string, fmt = 'YYYY-MM-DD HH:mm:ss', tz?: string | number) {
	if (t == null || t === '') return '';
	let n = Number(t);
	if (Number.isNaN(n)) return String(t);
	// 如果是秒级时间戳，扩展为毫秒
	if (n < 1e12) n = n * 1000;

	// 不带 tz：按模块默认时区格式化（默认 DEFAULT_TZ），这样用户无需每次都传 tz
	if (tz == null) {
		return dayjs.utc(n).tz(DEFAULT_TZ).format(fmt);
	}

	// tz 是字符串（时区名）
	if (typeof tz === 'string') {
		try {
			return dayjs.utc(n).tz(tz).format(fmt);
		} catch (e) {
			// 如果时区无效，回退到 UTC
			return dayjs.utc(n).format(fmt);
		}
	}

	// tz 是数字（小时偏移）
	if (typeof tz === 'number') {
		return dayjs
			.utc(n)
			.utcOffset(tz * 60)
			.format(fmt);
	}

	// fallback
	return dayjs.utc(n).format(fmt);
}

export default {
	formatUTC,
};
