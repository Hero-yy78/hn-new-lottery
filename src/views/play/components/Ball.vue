<template>
  <div class="ws-wrapper w-[1010px]! p-[5px] pb-[12px] pr-[7px] ">

    <div id="ball" class="ws-bd-main-grid">
      <!-- Header -->
      <div class="grid-header">
        <div class="header-cell">百位</div>
        <div class="header-cell">十位</div>
        <div class="header-cell">个位</div>
      </div>

      <!-- Body -->
      <div class="grid-body">
        <div v-for="(row, rowIndex) in 10" :key="rowIndex" class="grid-row">
          <div class="grid-cell" :class="{ 'bgcolor-yellow': data[colIndex][rowIndex].checked }"
            v-for="(col, colIndex) in 3" :key="colIndex" @click="handleClick(data[colIndex][rowIndex])">
            <b class="num-left">{{ data[colIndex][rowIndex].value }}</b>
            <b class="text-red" name="odds"></b>
            <input style="display:none;" class="ws-input ws-remote-num" type="text">
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="grid-footer">
        <div class="footer-cell" v-for="j in 3" :key="j">
          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'all')">全</button>

          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'big')">大</button>
          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'small')">小</button>
          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'odd')">单</button>
          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'even')">双</button>
          <button type="button" class="layui-btn layui-btn-primary lotOne-btn"
            @click="handleQuickClick(j, 'clear')">清</button>
        </div>
        <div class="footer-bottom" style="grid-column: 1 / -1;">
          <div class="ws-bd-bottom" style="border-top: 0;">
            <div class="ws-bd-tool pt-[0px]! text-center" style="border-top: 0;">
              <label>快捷下注金额：</label>
              <input class="ws-input ws-remote-num text-[#000]" id="WS-input-amount" type="text"
                @input="onBetMoneyInput" v-model="betMoney">
              <span class="ws-amount-quick" id="WS-quick-amount"> </span>
              <label style="margin-left: 50px;">
                <a class="ws-btn ws-btn-green ws-reset" href="javascript:;">重填</a>
                <a class="ws-btn ws-btn-yellow ws-submit ml-[4px]" href="javascript:;">提交</a> </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>


</template>

<script setup lang="ts">
type NumberItem = {
  value: number,
  odd: number,
  checked: boolean
}

import { ref } from 'vue';

// 获取数据类型

const betMoney = ref('')

const data = ref<NumberItem[][]>([
  [
    { value: 0, odd: 0, checked: false },
    { value: 1, odd: 0, checked: false },
    { value: 2, odd: 0, checked: false },
    { value: 3, odd: 0, checked: false },
    { value: 4, odd: 0, checked: false },
    { value: 5, odd: 0, checked: false },
    { value: 6, odd: 0, checked: false },
    { value: 7, odd: 0, checked: false },
    { value: 8, odd: 0, checked: false },
    { value: 9, odd: 0, checked: false },
  ],
  [
    { value: 0, odd: 0, checked: false },
    { value: 1, odd: 0, checked: false },
    { value: 2, odd: 0, checked: false },
    { value: 3, odd: 0, checked: false },
    { value: 4, odd: 0, checked: false },
    { value: 5, odd: 0, checked: false },
    { value: 6, odd: 0, checked: false },
    { value: 7, odd: 0, checked: false },
    { value: 8, odd: 0, checked: false },
    { value: 9, odd: 0, checked: false },
  ],
  [
    { value: 0, odd: 0, checked: false },
    { value: 1, odd: 0, checked: false },
    { value: 2, odd: 0, checked: false },
    { value: 3, odd: 0, checked: false },
    { value: 4, odd: 0, checked: false },
    { value: 5, odd: 0, checked: false },
    { value: 6, odd: 0, checked: false },
    { value: 7, odd: 0, checked: false },
    { value: 8, odd: 0, checked: false },
    { value: 9, odd: 0, checked: false },
  ]
])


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

  // if (!isNaN(value)) {
  //   // 更新所有订单项的金额
  //   // allBetOrder.value.items.forEach((item) => {
  //   //   item.singleBetAmount = value;
  //   // });
  //   betTotalAmount.value = value * betArrayCount.value
  // }

};

const handleClick = (item: NumberItem) => {
  item.checked = !item.checked
}

const handleQuickClick = (index: number, action: string) => {
  index = index - 1
  switch (action) {
    case 'all':
      data.value[index].forEach((item) => item.checked = true);
      break;
    case 'clear':
      data.value[index].forEach((item) => item.checked = false);
      break;
    case 'odd':
      data.value[index].forEach((item) => item.checked = (item.value & 1) === 1);
      break;
    case 'even':
      data.value[index].forEach((item) => item.checked = (item.value % 2 === 0));
      break;
    case 'big':
      data.value[index].forEach((item) => item.checked = item.value > 4);
      break;
    case 'small':
      data.value[index].forEach((item) => item.checked = item.value < 5);
      break;
  }
}

</script>


<style lang="scss" scoped>
// Grid 布局样式
.ws-bd-main-grid {
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 0.5px solid #666;
  background-color: #fff;
}

.grid-header {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: linear-gradient(to top, #eaf2ff, #ffffff);
  ;
  border-bottom: 0.5px solid #666;
}

.header-cell {
  padding: 8px;
  text-align: center;
  font-weight: normal;
  color: #000;
  border-right: 0.5px solid #666;

  &:last-child {
    border-right: none;
  }
}

.grid-body {
  display: flex;
  flex-direction: column;
}

.grid-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-bottom: 0.5px solid #666;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f9f9f9;
  }
}

.grid-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px;
  border-right: 0.5px solid #666;
  cursor: pointer;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background-color: #e6f7ff;
  }
}

.grid-footer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background-color: #fff;
  border-top: 0.5px solid #666;
}

.footer-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 8px;
  border-right: 0.5px solid #666;

  &:last-child {
    border-right: none;
  }
}

.footer-bottom {
  grid-column: 1 / -1;
  // padding: 10px;
  background-color: #fff;
  border-top: 0.5px solid #666;
}

.lotOne-btn {
  height: 22px;
  width: 22px;
  line-height: 22px;
  padding: 0;
  border: none;
  margin: 0;
  background: #dbe4f2;
}

// 数字样式
.num-left {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.text-red {
  color: #e4393c;
  font-weight: bold;
}

.ws-bd-bottom {
  padding-top: 10px;

  label {
    color: #000;
  }
}
</style>