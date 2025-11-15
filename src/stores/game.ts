import { defineStore } from "pinia";
import { lotteryList } from "@/api/lotteryApi";
import { GameItem } from "@/types/games";
import { routes } from "@/router";

interface GameState {
  loading: boolean;
  list: GameItem[];
  current: GameItem | null;
}

export const useGameStore = defineStore("games", {
  state: (): GameState => ({
    list: [],
    loading: false,
    current: null,
  }),
  actions: {
    async load() {
      this.loading = true;
      const { code, data } = await lotteryList();
      if (code === 0) {
        this.list = data;
        // 如果 current 已經有值（從 localStorage 恢復），不要覆蓋它
        if (!this.current) {
          // this.current = data[0];
          this.setCurrent(data[0]);
        }
      }

      this.loading = false;
    },
    setCurrent(game: GameItem) {
      const gameMenus = routes.filter((x) => x.isGame) as RouteItem[];

      const menuItem = gameMenus.find((x) => x.title === game.name);
      if (menuItem) {
        game.playTypes = menuItem.children as RouteItem[];

        this.current = game;
      } else this.current = game;
    },
  },
  persist: {
    key: "game-store",
    storage: localStorage,
    // paths: ["_userInfo", "_token", "_uid"],
  },
});
