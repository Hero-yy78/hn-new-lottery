export enum GameTypeEnum {
	/**
	 * 彩票
	 */
	Lottery = 'lottery',

	/**
	 * 真人
	 */
	Live = 'live',

	/**
	 * 体育
	 */
	Sport = 'sport',

	/**
	 * 电游
	 */
	EGame = 'eGame',

	/**
	 * 捕鱼
	 */
	Fishing = 'fishing',

	/**
	 * 棋牌
	 */
	Chess = 'chess',
}

/**
 * 请求游戏类型枚举
 */
export enum RequestGameTypeEnum {
	/**
	 * 真人
	 */
	Live = 1,

	/**
	 * 电子
	 */
	EGame = 2,

	/**
	 * 捕鱼
	 */
	Fishing = 3,

	/**
	 * 体育
	 */
	Sport = 4,

	/**
	 * 棋牌
	 */
	Chess = 5,
}

/**
 * 游戏公司名称枚举 (可能没有用）
 */
export enum RequestGameCompanyNameEnum {
	AG = 'ag',
	BTI = 'bti', // 无电游
	CQ9 = 'cq9',
	EVO = 'evo', // 无电游
	FC = 'fc',
	IBC = 'ibc', // 无电游
	JDB = 'jdb',
	JILI = 'jili',
	MG = 'mg',
	PGSOFT = 'pgsoft',
	PP = 'pp',
	PS = 'ps',
	PT = 'pt',
	STST = 'stst',
}

/**
 * 真人场馆
 */
export enum LiveGameCodeEnum {
	/**
	 * evo国际厅
	 */
	EVO = 'evo-category-1000002',

	/**
	 * AG国际厅
	 */
	AG = 'gjtbac_lobby',

	/**
	 * AG旗舰厅
	 */
	AGQ = 'qjbac_lobby',
}

/**
 * 捕鱼场馆
 */
export enum FishingGameCodeEnum {
	/**
	 * JDB财神捕鱼
	 */
	JDB = 'jdb_caishenfishing',

	/**
	 * 捕鱼乐园
	 */
	HMFP = 'HMFP',

	/**
	 * 捕鱼王 3D
	 */
	HM3D = 'HM3D',

	/**
	 * 捕鱼王 2D
	 */
	HM2D = 'HM2D',
}

/**
 * 体育场馆
 */
export enum SportGameCodeEnum {
	/**
	 * bti电竞
	 */
	BTI_LOL = 'bti_LOL',

	/**
	 * bit体育
	 */
	BTI_FOOTBALL = 'bti_Football',

	/**
	 * ag体育
	 */
	SPTA = 'SPTA',

	/**
	 * 沙巴体育
	 */
	IBC_LOBBY = 'ibc_lobby',

	/**
	 * FB体育 (这个是乱定义的，后台没有这个值)
	 */
	FB_FOOTBALL = 'FB_Football',
}

/**
 * 洗碼遊戲類型枚舉
 */
export enum GamesTypeEnum {
	LOTTERY = 1, // 彩票
	SLOT = 2, // 老虎机
	SPORT = 3, // 体育
	POKER = 4, // 棋牌
	LIVE = 5, // 真人
	FISH = 6, // 捕鱼
	OTHER = 99, // 其他
}
