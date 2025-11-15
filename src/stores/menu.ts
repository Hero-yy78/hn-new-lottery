import { defineStore } from "pinia";
import type { MenuItem } from "@/api/menu";

import { routes } from "@/router";
import type { RouteItem } from "@/router/index";

export interface MenuState {
  menus: MenuItem[];
  loading: boolean;
  current: MenuItem | null;
  currentSubmenu: MenuItem | null;
}

export const useMenuStore = defineStore("menu", {
  state: (): MenuState => ({
    menus: routes as MenuItem[],
    loading: false,
    current: routes[1] as MenuItem,
    currentSubmenu: routes[1] as MenuItem,
  }),
  actions: {
    async load() {

    },
    // 根据用户类型过滤菜单
    updateMenusForUserType(userType: string) {
      const filteredRoutes = routes.filter((route: RouteItem) => {
        if (route.children) {
          const filteredChildren = route.children.filter((child: RouteItem) => {
            // 如果子路由有 visible 函数，根据其返回值决定是否显示
            if (child.visible) {
              return child.visible();
            }
            return true;
          });

          // 如果过滤后有子路由，则显示父路由，否则过滤父路由
          if (filteredChildren.length > 0) {
            route.children = filteredChildren as any;
            return true;
          }
          return false;
        }
        return true;
      });

      this.menus = filteredRoutes as MenuItem[];
    },
    setCurrent(menu: MenuItem) {
      this.current = menu;
      // if (menu.children?.length) {
      //   this.currentSubmenu = menu.children[0] as MenuItem;
      // }
    },
    setCurrentSubmenu(submenu: MenuItem | null) {
      this.currentSubmenu = submenu;
    },
  },
});

