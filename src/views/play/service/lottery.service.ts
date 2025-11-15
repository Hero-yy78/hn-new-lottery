import { ref } from 'vue';
import { lotteryList } from '@/api/lotteryApi';
import { GameItem } from '@/types/games';

let instance: any = null;

export function resetLotteryService() {
	instance = null;
}

export default function LotteryService() {
	const historyShow = ref(false);
	const gameList = ref<GameItem[]>([]);
	const gameActiveId = ref(0);
	const gameActiveCode = ref('');
	const gameActive = ref('');

	//游戏列表
	const getGameList = async (id?: string) => {
		const { code, data } = await lotteryList();
		if (code == 0 && data.length > 0) {
			gameList.value = data;

			if (id) {
				const item = gameList.value.find((x) => String(x.id) === id);
				if (item) {
					gameActive.value = item.name;
					gameActiveId.value = item.id;
					gameActiveCode.value = item.code;
				} else {
					gameActive.value = gameList.value[0].name;
					gameActiveId.value = gameList.value[0].id;
					gameActiveCode.value = gameList.value[0].code;
				}
			} else {
				gameActive.value = gameList.value[0].name;
				gameActiveId.value = gameList.value[0].id;
				gameActiveCode.value = gameList.value[0].code;
			}
		}
	};

	if (!instance) {
		instance = {
			historyShow,
			gameList,
			gameActiveId,
			gameActiveCode,
			gameActive,
			getGameList,
		};
	}
	return instance;
}
