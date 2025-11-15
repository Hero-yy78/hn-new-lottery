import { get, post } from "@/plugins/axios";

//注册
export const register = async (data: any): Promise<any> => {
  try {
    const response = await post("/user/register", data, true);
    return response as any;
  } catch (err) {
  } finally {
  }
  return {} as any;
};

//登录
export const login = async (data: {
  account: string;
  password: string;
}): Promise<Res<UserInfo>> => {
  try {
    return await post("/agentData/login", data, true);
  } catch (err) {
    // alert(err);
  } finally {
  }
  return {} as any;
};

//用户信息
export const getUserInfo = async (): Promise<any> => {
  try {
    return await post("/user/info", {});
  } catch (err) {
  } finally {
  }
  return {} as any;
};

// 修改密码
export const changePassword = async ({
  password,
  newPassword,
}: {
  password: string;
  newPassword: string;
}): Promise<any> => {
  try {
    return await post("user/changepassword", {
      password,
      newPassword,
    });
  } catch (err: any) {
    return {
      code:-1,
      msg:err.toString()
    }
  } finally {
  }
  return {} as any;
};
