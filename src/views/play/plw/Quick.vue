<template>
  <div class="ws-wrapper" style="width: 900px;">
    <div class="ws-bd-main">
      <div class="w-full h-[408px] text-[#000] flex justify-start items-start ">
        <!-- {{ dealResultCode }} -->
        <!-- {{ dealNumArray }} -->
        <div class="text-[#000] box" v-for="num in dealNumArray" :key="num">{{ num }}</div>
      </div>
    </div>
    <div class="ws-bd-bottom">
      <div class="ws-bd-tool layui-form flex items-center">
        <label class="flex mr-[10px]">
          全倒(定位)：
          <input class="custom-checkbox inline-block!" type="checkbox" v-model="checkValue" @change="onChange"
            title="全倒(定位)">
        </label>


        <label>号码：</label>
        <input ref="codeInputRef" class="ws-input ws-remote-num text-[#000]" placeholder="任字符=X" id="WS-input-num"
          type="text" name="num" maxlength="3" autocomplete="off" v-model="codeInput" @input="handleCodeInput"
          @keyup.enter="focusMoneyInput">
        <label style="margin-left: 10px;">下注金额：</label>
        <input ref="moneyInputRef" class="ws-input ws-remote-num text-[#000]" id="WS-input-amount" type="text" name="CM"
          atuocomplete="off" inputmode="decimal" enterkeyhint="done" @input="onBetMoneyInput" @blur="handleBlur"
          @keyup.enter="handleMoneyEnter" v-model="betMoney">
        <a class="ws-btn ws-btn-yellow ws-submit" href="javascript:;" style="margin-left: 10px;">提交</a>
        <label style="margin-left: 10px;" id="WS_numodds"></label>
      </div>
    </div>
  </div>

</template>


<script lang="ts" setup>
import { ref, nextTick } from 'vue';
import { generateAllPositionOrdersForPL3 } from '@/utils/lottery';
// import { message } from 'ant-design-vue';
import { debounce } from 'lodash-es';
import { storeToRefs } from 'pinia';
import useUserStore from '@/stores/userStore';
import { lotteryQuickBet } from '@/api/lotteryApi';
// import { showToast } from 'vant';
// import SuccessImg from '@/assets/images/mobile/lottery/success.png';
import Big from 'big.js';

const props = defineProps({
  gameActiveData: {
    type: Object,
    default: () => ({}),
  },
});

const { userInfo, isLogin } = storeToRefs(useUserStore());
const { fetchUserInfo } = useUserStore();

const emit = defineEmits(['refreshOrder']);

const typeInfoMap = {
  1: '用法：最多输入4个字符,不输入X默认全位置全倒,输入X代表占位（包含X的位置不进行全倒）,输入任意字母表示X,默认在后面补齐至4位(如①1X23(即千十个位)全倒之后为1X23、2X13……共计6注②123(任意三个位置)全倒之后为123X、X123……共计24注)!',
  2: '用法：只能输入2-3个数字，2个号码为二字现，3个号码为三字现！',
  3: '用法：最多输入4个数字,X代表占位（不要的位置）,输入任意字母表示X,不输入X时默认在后面补齐至4位(如1->1XXX;X12->X12X;1X2->1X2X),1个数为一定#单式,2个数为二定#单式,3个数为三定#单式,4个数为四定#单式！',
  4: '用法：最多输入10个数字,重复数字算作1个数字',
};

const checkValue = ref(false);
const betMoney = ref<any>('');
const betUnit = ref(1);
const codeInput = ref('');
const resultCode = ref('');
const betCount = ref(0);
const betAmount = ref(0);
const submitLoading = ref(false);
const dealResultCode = ref('');
const dealNumArray = ref<string[]>([]);

// 输入框引用
const codeInputRef = ref<HTMLInputElement>();
const moneyInputRef = ref<HTMLInputElement>();

// 聚焦到金额输入框
const focusMoneyInput = () => {
  if (moneyInputRef.value) {
    moneyInputRef.value.focus();
  }
};

// 处理金额输入框回车事件
const handleMoneyEnter = () => {
  // 先执行校验逻辑
  handleBlur();
  // 然后提交订单
  submit();
};

const onChange = debounce(() => {
  checkValue.value ? handleAllPositionCode() : handleNormalPositionCode();
});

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

// blur事件:失去焦点时,如果为空或0则重置为空
const handleBlur = () => {
  if (betMoney.value === '' || betMoney.value === null || betMoney.value <= 0) {
    betMoney.value = '';
  }

  betAmount.value = new Big(betMoney.value || 0)
    .times(new Big(betUnit.value || 0))
    .times(new Big(betCount.value || 0))
    .toNumber();
};

// 处理号码输入，将非数字字符转换为X
const handleCodeInput = debounce((event: Event) => {
  const input = event.target as HTMLInputElement;
  let value = input.value.toUpperCase();

  // 将非X和非数字的字符转换为X
  value = value
    .split('')
    .map((c) => (c === 'X' ? 'X' : /[0-9]/.test(c) ? c : 'X'))
    .join('');

  // 更新输入值（v-model会自动同步到input元素）
  codeInput.value = value;

  checkValue.value ? handleAllPositionCode() : handleNormalPositionCode();

  // 满位后自动聚焦金额输入框（3位）
  const v = (event.target as HTMLInputElement).value || '';
  if (v.length >= 3) {
    nextTick(() => moneyInputRef.value?.focus());
  }
}, 300);

// 处理正常定位功能（排列三：只处理三位数）
const handleNormalPositionCode = () => {
  // 如果没有输入号码，提示错误
  if (!codeInput.value) {
    return;
  }

  // 将输入的字符串转换为大写，并将非X和非数字的字符转换为X
  let processedInput = codeInput.value.toUpperCase();
  processedInput = processedInput
    .split('')
    .map((c) => (c === 'X' ? 'X' : /[0-9]/.test(c) ? c : 'X'))
    .join('');

  // 限制最多3个字符（排列三只有3位）
  if (processedInput.length > 3) {
    processedInput = processedInput.substring(0, 3);
  }

  // 不足3位的在后面补充X
  while (processedInput.length < 3) {
    processedInput += 'X';
  }

  // 排列三：第一位固定为X，后面跟三位数
  resultCode.value = 'X' + processedInput;
  dealResultCode.value = processedInput;
  dealNumArray.value = processedInput.split(',')

  betCount.value = 1;
  betAmount.value = new Big(betMoney.value || 0)
    .times(new Big(betUnit.value || 0))
    .times(new Big(betCount.value || 0))
    .toNumber();
};

// 处理全倒定位功能（排列三：只处理三位数）
const handleAllPositionCode = () => {
  // 如果没有输入号码，提示错误
  if (!codeInput.value) {
    return;
  }

  // 将输入的字符串转换为大写，并将非X和非数字的字符转换为X
  let processedInput = codeInput.value.toUpperCase();
  processedInput = processedInput
    .split('')
    .map((c) => (c === 'X' ? 'X' : /[0-9]/.test(c) ? c : 'X'))
    .join('');

  // 限制最多3个字符（排列三只有3位）
  if (processedInput.length > 3) {
    processedInput = processedInput.substring(0, 3);
  }

  // 生成全倒定位的订单
  const order = generateAllPositionOrdersForPL3(processedInput, props.gameActiveData.issue, 0, betMoney.value, betUnit.value);

  // 如果没有生成有效的订单，提示错误
  if (!order || !order.items || order.items.length === 0) {
    return;
  }

  betCount.value = order.betCount;
  betAmount.value = new Big(betMoney.value || 0)
    .times(betUnit.value || 0)
    .times(betCount.value || 0)
    .toNumber();

  const betNumArr = <any>[];
  const dealNumArr = <any>[];

  order.items.forEach((item: any) => {
    // 排列三：第一位固定为X，只显示后三位
    betNumArr.push(item.betNum);
    dealNumArr.push(item.betNum.substring(1));
  });
  resultCode.value = betNumArr.join(',');
  dealResultCode.value = dealNumArr.join(',');
  dealNumArray.value = dealNumArr
};

const submit = debounce(async () => {
  if (!isLogin.value) {
    alert('请先登录账号');
    return;
  }

  // 前端校驗：金額不得為空或小於等於 0（避免後端 singleBetAmount 驗證錯誤）
  if (!betMoney.value || betMoney.value === '' || Number(betMoney.value) <= 0) {
    alert('请输入投注金额');
    return;
  }

  const betTotalMoney = betMoney.value * betUnit.value * betCount.value;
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
    nextTick(() => {
      codeInputRef.value?.focus();
    });
  }
}, 500);

const reset = () => {
  resultCode.value = '';
  betCount.value = 0;
  betAmount.value = 0;
  codeInput.value = '';
  betUnit.value = 1;
  betMoney.value = '';
  checkValue.value = false;
  dealResultCode.value = '';
};
</script>

<style lang="scss" scoped>
.ws-bd-tool {
  label {
    color: #000;
  }
}

.custom-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  border: 1px solid #666;
  border-radius: 3px;
  background-color: #f9f9f9;
  position: relative;
  margin:0 2px;

  &:checked {
    background-color: #eaf2ff;

    &::after {
      content: '✓';
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      color: #237ab7;
      font-size: 14px;
      font-weight: bold;
    }
  }

  &:hover {
    border-color: #237ab7;
  }
}

.box {
  width: 56px;
  height: 28px;
  border: 0.5px solid rgb(208, 221, 236);
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 0px;

  &:last-child {
    border-right: 0.5px solid rgb(208, 221, 236);
  }

  &:hover{
    background-color: #FFFEB9;
  }
}
</style>