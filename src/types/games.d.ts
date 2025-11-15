import { GameTypeEnum, RequestGameTypeEnum } from "@/enums/game";

interface SectionInfo {
  element: HTMLElement;
  offset: number;
}

type StartGameRequestDataType = {
  gameId: number;
  backUrl: string;
};

type GameListRequestDataType = {
  page: number;
  limit: number;
  gameCompanyName?: string;
  gameCode?: string;
  gameType?: RequestGameTypeEnum;
};

type GameListResponseDataListItemType = {
  createTime: string;
  gameCode: string;
  gameCompanyName: string;
  gameType: number;
  id: number;
  image: string;
  name: string;
  sort: number;
  status: number;
  updateTime: string;
};

type GameListResponseDataType = {
  list: GameListResponseDataListItemType[];
  total: number;
};

type GameCardItemType = {
  id?: number; // 游戏ID
  title: string; // 标题
  subTitle?: string; // 副标题
  subIcon?: string; // 小图标
  desc?: string; // 描述
  url?: string; // header banner图
  isNew?: boolean; // 是否是新游戏icon
  backgroundImage: string; // 首页卡片背景图
  maskImage?: string; // 首页卡片遮罩图 目前用不上
  link?: string; // 跳转链接
  type?: string; // 用于区分类型
  isRequest?: boolean; // 是否需要请求获取链接
  mobileUrl?: string;
  mobileDesc?: string;
};

type GameCardPropsType = {
  item: GameCardItemType;
  type?: GameTypeEnum;
};

type GameItem = {
  code: string;
  id: number;
  name: string;
  playTypes?: RouteItem[];
};
