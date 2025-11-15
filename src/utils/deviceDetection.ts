import { ref } from 'vue';

// 从本地存储中获取用户手动切换到桌面版的偏好设置
const switchToDesktopPref = sessionStorage.getItem('preferredDevice');

// 创建一个响应式的设备类型标识
export const isMobile = ref(false);

// 设备检测函数
export const isMobileDevice = (): boolean => {
	if (switchToDesktopPref === 'desktop') {
		return false;
	}
	const userAgent = navigator.userAgent.toLowerCase();
	return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet/i.test(userAgent);
};

// 初始化设备类型
export const initDeviceType = (): void => {
	if (switchToDesktopPref !== 'desktop') {
		isMobile.value = isMobileDevice();
	}
};
