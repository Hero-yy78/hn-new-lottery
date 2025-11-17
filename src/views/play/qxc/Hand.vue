<template>
  <div class="ws-wrapper text-[#000]" style="width: 900px;">
    <div class="ws-bd-main" id="WS-list" style="min-height: 370px;">
      <p v-if="!resultCode" style="line-height: 200%;"> 格式A：号码，号码，号码 格式B：号码=金额，号码=金额，号码=金额 <span
          class="ws-c-red">(逗号也可以用空格代表)</span> </p>
      <p v-if="!resultCode" style="line-height: 200%;">
        说明：由于各会员使用的（txt文件）的格式不一样，如果不符合网站上要求的格式，有可能导入到网站（没有下注之前）的号码内容和自己（txt文件）里号码内容不一致，操作时请认真检查，如果出现内容不一致，请不要下注。</p>

      {{ resultCode }}
    </div>
    <div class="ws-bd-bottom">
      <div class="ws-bd-tool layui-form flex items-center">
        <label>下注金额：</label>
        <input class="ws-input ws-remote-num" type="text" name="CM" atuocomplete="off">
        <!-- <a-upload
          :before-upload="handleBeforeUpload"
          :customRequest="handleCustomRequest"
          accept=".txt"
          :showUploadList="false"
          :multiple="false">
          <div class="bg-cp-orangered mx-[10px] mr-[250px] flex h-[27px] w-[80px] cursor-pointer items-center justify-center rounded-[5px] text-sm text-white">
            选择文件
          </div>
        </a-upload> -->
        <!-- <input class="ws-upload" type="file" style="margin-left: 10px;"> -->
        <a class="ws-btn ws-btn-yellow ws-submit mr-[10px]" href="javascript:;" style="margin-left: 10px;" @click="submit">提交</a>
        <a class="ws-btn ws-btn-green ws-reset" href="javascript:;" @click="reset">重置</a>
        <label style="margin-left: 10px;" id="WS_orderstatis">
          <span>笔数: </span>
          <span class="ws-c-red">{{ betCount }}</span> 
          <span style="margin-left: 10px;">金额: </span>
          <span class="ws-c-red">{{ calculatedAmount }}</span>
        </label>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, computed } from 'vue';
// import { UploadOutlined } from '@ant-design/icons-vue';
// import type { UploadProps } from 'ant-design-vue';
import { lotteryQuickBet } from '@/api/lotteryApi';
// import { message } from 'ant-design-vue';
import { debounce } from 'lodash-es';
import { storeToRefs } from 'pinia';
import useUserStore from '@/stores/userStore';
// import { showToast } from 'vant';
// import SuccessImg from '@/assets/images/mobile/lottery/success.png';
import Big from 'big.js';

const emit = defineEmits(['refreshOrder']);

const props = defineProps({
  gameActiveData: {
    type: Object,
    default: () => ({}),
  },
});

const { userInfo, isLogin } = storeToRefs(useUserStore());
const { fetchUserInfo } = useUserStore();

// const fileList = ref<UploadProps['fileList']>([]);
const resultCode = ref('');
const betCount = ref(0);
const betAmount = ref(0);
const betUnit = ref(1);
const submitLoading = ref(false);
const betMoney = ref('');
const moneyInputRef = ref<HTMLInputElement>();
const fileInputRef = ref<HTMLInputElement>();
const allBetOrder = ref<any>({
  betCount: 0,
  gameType: '',
  code: '',
  items: [],
});
const separator = ref('');

// 计算总金额
const calculatedAmount = computed(() => {
  if (!betMoney.value || betMoney.value === '' || Number(betMoney.value) <= 0) {
    return '0.00';
  }
  return new Big(betMoney.value || 0)
    .times(new Big(betUnit.value || 1))
    .times(new Big(betCount.value || 0))
    .toFixed(2);
});

const reset = () => {
  resultCode.value = '';
  betCount.value = 0;
  betAmount.value = 0;
  betUnit.value = 1;
  // fileList.value = [];
  separator.value = '';
  // 清空文件输入
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
  }
};

// 处理文件上传前的校验
const handleBeforeUpload = (file: File) => {
  // 检查文件类型
  if (!file.name.endsWith('.txt')) {
    alert('只支持上传 .txt 格式的文件');
    return false;
  }
  // 检查文件大小（限制为 5MB）
  if (file.size > 5 * 1024 * 1024) {
    alert('文件大小不能超过 5MB');
    return false;
  }
  return true;
};

// 自定义上传处理
const handleCustomRequest = (options: any) => {
  const { file } = options;

  // 读取文件内容
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const content = e.target?.result as string;
      if (!content || content.trim() === '') {
        alert('文件内容为空');
        return;
      }

      // 解析文件内容
      parseFileContent(content);

      // 上传成功后,聚焦到金额输入框
      nextTick(() => {
        moneyInputRef.value?.focus();
      });
    } catch (error) {
      console.error('文件读取失败:', error);
      alert('文件读取失败，请重试');
    }
  };

  reader.onerror = () => {
    alert('文件读取失败');
  };

  reader.readAsText(file);
};

// 解析文件内容
const parseFileContent = (content: string) => {
  // 移除多余的空白字符
  let cleanContent = content.trim();

  // 使用用户定义的分隔符，如果未输入则默认为空格
  const sep = separator.value === '' ? ' ' : separator.value || ' ';
  // 将连续的分隔符合并为一个，并分割成数组
  const codes = cleanContent.split(new RegExp(`[${sep}\s]+`)).filter((code) => {
    // 过滤掉空字符串
    if (!code || code.trim() === '') return false;

    // 验证格式：应该是4位数字，可以包含x或X
    const pattern = /^[0-9xX]{4}$/;
    if (!pattern.test(code)) {
      return false;
    }

    return true;
  });

  if (codes.length === 0) {
    alert('文件中没有有效的号码数据');
    return;
  } else {
    alert('上传成功');
  }

  // 将所有小写x转换为大写X
  const normalizedCodes = codes.map((code) => code.toUpperCase());

  // 更新结果
  resultCode.value = normalizedCodes.join(',');
  betCount.value = normalizedCodes.length;

  // 如果已经输入了金额，重新计算总金额
  if (betMoney.value) {
    betAmount.value = new Big(betMoney.value || 0)
      .times(new Big(betUnit.value || 0))
      .times(new Big(betCount.value || 0))
      .toNumber();
  }
};

const submit = async () => {
  if (!isLogin.value) {
    alert('请先登录账号');
    return;
  }

  // 前端校驗：金額不得為空或小於等於 0（避免後端 singleBetAmount 驗證錯誤）
  if (!betMoney.value || betMoney.value === '' || Number(betMoney.value) <= 0) {
    alert('请输入投注金额');
    return;
  }

  const betTotalMoney = Number(betMoney.value ?? 0) * betUnit.value * betCount.value;
  // if (Number(userInfo.value.account.lotteryBalance) < betTotalMoney) {
  //   alert('账户余额不足');
  //   return;
  // }

  let params = {
    issue: props.gameActiveData.issue,
    lotteryId: props.gameActiveData.id,
    betUnit: betUnit.value,
    singleBetAmount: betMoney.value,
    items: resultCode.value.split(','),
    eatingOdds: '0',
  };

  reset();

  submitLoading.value = true;
  const { code } = await lotteryQuickBet(params);
  submitLoading.value = false;
  if (code === 0) {
    // showToast({
    // 	message: '下注成功',
    // 	icon: SuccessImg,
    // 	iconSize: '60px',
    // 	className: 'toast-success',
    // });
    alert('下注成功')
    // fetchUserInfo();
    emit('refreshOrder');
    // 投注成功后，自动聚焦到号码输入框
    // nextTick(() => {
    // 	codeInputRef.value?.focus();
    // });
  }
};

//单位切换
const onChangeBetUnit = () => {
  if (allBetOrder.value.items.length === 0) return;
  allBetOrder.value.items.forEach((item: any) => {
    item.betUnit = betUnit.value;
  });
};

// 允许输入小数（仅一个小数点，至多两位小数）
const onBetMoneyInput = (event: any) => {
  const input = event.target;
  let value = String(input.value || '');
  // 可为空（删除时）
  if (value === '') {
    betMoney.value = '';
    return;
  }
  // 仅保留数字与小数点
  value = value.replace(/[^0-9.]/g, '');
  // 仅保留第一个小数点
  const parts = value.split('.');
  if (parts.length > 2) {
    value = parts[0] + '.' + parts.slice(1).join('');
  }
  // 限制两位小数（输入阶段截断）
  if (value.includes('.')) {
    const [ip, dp = ''] = value.split('.');
    value = ip + '.' + dp.slice(0, 2);
  }
  // 以小数点开头时补 0
  if (value.startsWith('.')) {
    value = '0' + value;
  }
  // 移除负号
  if (value.includes('-')) {
    value = value.replace(/-/g, '');
  }
  // 回填到输入框，确保展示一致
  if (input.value !== value) {
    input.value = value;
  }
  betMoney.value = value;
};

// 处理金额输入框回车事件
const handleMoneyEnter = () => {
  // 先执行校验逻辑
  handleBlur();
  // 然后提交订单
  submit();
};

// blur事件:失去焦点时,如果为空或0则重置为空
const handleBlur = () => {
  if (betMoney.value === '' || betMoney.value === null || Number(betMoney.value) <= 0) {
    betMoney.value = '';
  }

  betAmount.value = new Big(betMoney.value || 0)
    .times(new Big(betUnit.value || 0))
    .times(new Big(betCount.value || 0))
    .toNumber(); // 转换为普通数字
};
</script>


<style lang="scss" scoped>
.ws-wrapper {
  label {
    color: #000;
  }
}

input[type="text"] {
  color: #000;
}

.bg-cp-orangered {
  background: #E5E5E5 !important;
  color: #000 !important;
  border:1px solid #666;
}

.ws-upload-alt {
  background: #E5E5E5 !important;
  color: #000 !important;
  border: 1px solid #666;
  border-radius: 5px;
  padding: 4px 15px;
  cursor: pointer;
}

.ws-upload-alt::-webkit-file-upload-button {
  visibility: hidden;
}

.ws-upload-alt::before {
  content: '选择文件';
  display: inline-block;
  background: transparent;
  padding: 4px;
  outline: none;
  white-space: nowrap;
  cursor: pointer;
  font-size: 14px;
}
</style>
