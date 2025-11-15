import { defineStore, storeToRefs } from "pinia";
import { login } from "@/api/userApi";
import { useMenuStore } from "@/stores/menu";

export interface UserState {
  _uid: string;
  _userInfo: UserInfo;
  _token: string;
}

type UserGetters = {
  userInfo: (state: UserState) => UserInfo;
  isLogin: (state: UserState) => boolean;
  token: (state: UserState) => string;
};

type UserActions = {
  logout: () => void;
  setUserInfo: (value: UserInfo) => void;
  setToken: (value: string, uid?: string) => void;
  fetchUserInfo: (account: string, password: string) => Promise<Res<UserInfo>>;
  updateMenuForUserType: () => void;
};

export const useUserStore = defineStore<
  "userInfo",
  UserState,
  UserGetters,
  UserActions
>("userInfo", {
  state: () =>
    ({
      _uid: "",
      _userInfo: {
        uid: "",
        name: "",
        token: "",
        balance: 0,
        nickname:'',
        account:'',
        userType:'',
      } as UserInfo,
      _token: "",
    } as UserState),
  getters: {
    userInfo: (state) => state._userInfo,
    isLogin: (state) => {
      return Boolean(state._token && state._userInfo && state._uid);
    },
    token: (state) => state._token,
  },
  actions: {
    logout() {
      // 清除store中的用户数据
      this._userInfo = {
        uid: "",
        name: "",
        token: "",
        balance: 0,
      } as UserInfo;
      this._token = "";
      this._uid = "";

      // 清除localStorage中的数据（Pinia持久化存储）
      localStorage.removeItem("user-store");

      // 清除token（axios插件使用）
      localStorage.removeItem("token");

      // 清除其他存储的数据
      sessionStorage.removeItem("agreement");

      // 清除所有与用户相关的cookies
      document.cookie.split(";").forEach((c) => {
        document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
      });
    },
    setUserInfo(value: UserInfo) {
      this._userInfo = {
        uid: value.uid,
        name: value.name ?? "",
        token: value.token,
        balance: value.balance ?? 0,
        userType: value.userType,
        nickname: value.nickname,
        account: value.account,
      };
      this._token = value.token;
      this._uid = value.uid ?? "";

      // 用户信息改变时，更新菜单
      this.updateMenuForUserType();
    },
    setToken(value: string, uid?: string) {
      this._token = value;
    },
    updateMenuForUserType() {
      const menuStore = useMenuStore();
      if (this._userInfo.userType) {
        menuStore.updateMenusForUserType(this._userInfo.userType);
      }
    },
    async fetchUserInfo(account: string, password: string) {
      const res = await login({ account, password });
      const { code, data } = res;
      if (code === 0) {
        this.setUserInfo(data as UserInfo);
      }

      return res;
    },
  },
  persist: {
    key: "user-store",
    storage: localStorage,
    // paths: ["_userInfo", "_token", "_uid"],
  },
});

export default useUserStore;
