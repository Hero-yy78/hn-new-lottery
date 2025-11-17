<template>
  <div class=" text-[#000] grid grid-cols-2 w-full">
    <div class="ws-wrapper w-[48%] h-[439px] ">
      <div class="ws-bd-main" style="max-height: 400px; min-height: 399px;overflow-y: auto;">
        <table class="ws-table">
          <tbody id="WS-list">
            <tr class="align-c" v-for="row in betArray" :key="row">
              <td class="w-[10%]" v-for="(data, idx) in row" :key="data">{{ data }}</td>
            </tr>
          </tbody>
        </table>
        <!-- {{ realAllNum }} -->
      </div>
      <div class="ws-bd-bottom">
        <div class="ws-bd-tool"> <label>下注金额：</label>
          <input class="ws-input ws-remote-num" id="WS-input-amount" ref="moneyInputRef" inputmode="decimal"
            enterkeyhint="done" @input="onBetMoneyInput" @blur="handleBlur" @keyup.enter="handleMoneyEnter"
            v-model="betMoney" type="text">
          <a class="ws-btn ws-btn-yellow ws-submit" href="javascript:;" style="margin-left: 10px;">提交</a>
          <label style="margin-left: 10px;" id="WS_orderstatis"> <span>笔数: <span class="ws-c-red" id="WS-ordersum">{{
            betArrayCount }}</span></span> <span class="ws-c-red"></span> <span style="margin-left: 10px;">金额:
              <span class="ws-c-red" id="WS-ordertotal">{{ betTotalAmount }}</span></span> <span
              class="ws-c-red"></span> </label>
        </div>
      </div>
    </div>

    <div class="ws-pick-wrapper ml-[0px] bg-[#fff] w-[96%] h-[430px] flex-1">
      <ul class="ws-subnav" id="WS-picknav">
        <a @click="curPlay = 'twoSet'" :class="{ 'ws-active': curPlay === 'twoSet' }" href="javascript:;"
          data-form="set" data-type="2" data-play="2">二定</a>
        <a @click="curPlay = 'threeSet'" :class="{ 'ws-active': curPlay === 'threeSet' }" href="javascript:;"
          data-form="set" data-type="3" data-play="3">三定</a>
      </ul>

      <div class="ws-bd-main" id="WS-form">
        <div class="ws-pick-form">
          <table class="ws-table">
            <tbody>
              <tr class="align-c">
                <td colspan="5">
                  <span class="ws-c-vred">定位置</span>
                  <label>
                    <input class="ws-radio-rel" type="checkbox" v-model="dingWei.exc"
                      @change="handleDWZClick(e, 'exc')">除</label>
                  <label>
                    <input class="ws-radio-rel" type="checkbox" v-model="dingWei.inc"
                      @change="handleDWZClick(e, 'inc')">取</label>
                </td>
              </tr>
              <tr class="ws-set5-row align-c">
                <td colspan="5"> </td>
              </tr>
              <tr class="ws-set-row align-c">
                <td>百</td>
                <td>十</td>
                <td>个</td>
              </tr>
              <tr class="ws-set-row align-c qbsgw">
                <td><input class="ws-input" type="text" style="width: 75px;" :value="dingWei.bai" @input="
                  (e) => {
                    set(dingWei, 'bai', e.target.value);
                    inputNumOnly('dingWei.bai', e);
                  }
                " /></td>
                <td><input class="ws-input" type="text" style="width: 75px;" :value="dingWei.shi" @input="
                  (e) => {
                    set(dingWei, 'shi', e.target.value);
                    inputNumOnly('dingWei.shi', e);
                  }
                " /></td>
                <td><input class="ws-input" type="text" style="width: 75px;" :value="dingWei.ge" @input="
                  (e) => {
                    set(dingWei, 'ge', e.target.value);
                    inputNumOnly('dingWei.ge', e);
                  }
                " /></td>
              </tr>
              <tr class="ws-full-row align-c" style="display: none;">
                <td colspan="5"> <input class="ws-input" type="text" value="" style="width: 75px;"> 配 <input
                    class="ws-input" type="text" value="" style="width: 75px;"> </td>
              </tr>
              <tr class="align-c">
                <td colspan="5" class="w-full">
                  <span class="ws-c-vred">合 分</span>
                  <label>
                    <input class="ws-radio-rel" type="checkbox" v-model="heFen.exc"
                      @change="checkBoxChange('heFen.exc', 'heFen.inc', 'heFen.exc')">除</label>
                  <label>
                    <input class="ws-radio-rel" type="checkbox" v-model="heFen.inc"
                      @change="checkBoxChange('heFen.inc', 'heFen.inc', 'heFen.exc')" />取</label>
                </td>
              </tr>
              <tr class="ws-merge-row align-c">
                <td v-for="(item, idx) in heFen.setCnt" :key="'heFen' + idx">
                  <div> {{ idx + 1 }}.
                    <input type="checkbox" data-id="bai" @change="(e) => setHeFenPos(idx, e)" />
                    <input type="checkbox" data-id="shi" @change="(e) => setHeFenPos(idx, e)" />
                    <input type="checkbox" data-id="ge" @change="(e) => setHeFenPos(idx, e)" />
                  </div>
                  <input class="ws-input mt-[2px]" type="text" style="width: 75px;" :value="item.cnt" @input="
                    (e) => {
                      set(item, 'cnt', e.target.value);
                      inputNumOnly('heFen.setCnt.' + idx + '.cnt', e);
                    }
                  " />
                </td>
              </tr>
              <tr class="ws-unmerge-row">
                <td colspan="5"> <span class="ws-c-vred">不定位合分</span>
                  <label>
                    <input class="ws-radio-rev" type="checkbox" key="ershuhe_check"
                      v-model="buDingHeFen.hasErShuHe" />两数合</label>
                  <input class="ws-input" type="text" key="ershuhe_inp" style="width: 75px;"
                    :value="buDingHeFen.erShuHe" @input="
                      (e) => {
                        set(buDingHeFen, 'erShuHe', e.target.value);
                        inputNumOnly('buDingHeFen.erShuHe', e);
                      }
                    " />

                  <template v-if="hasBuDingHeFen > 2">
                    <label>
                      <input class="ws-radio-rev" type="checkbox" key="sanshuhe_check"
                        v-model="buDingHeFen.hasSanShuHe" />三数合</label>
                    <input class="ws-input" type="text" key="sanshuhe_inp" style="width: 75px;"
                      :value="buDingHeFen.sanShuHe" @input="
                        (e) => {
                          set(buDingHeFen, 'sanShuHe', e.target.value);
                          inputNumOnly('buDingHeFen.sanShuHe', e);
                        }
                      " />
                  </template>

                  <template v-if="hasZhiWei">
                    <span class="ws-c-vred ml-[6px]">值范围</span>

                    <span class="ws-c-vred mx-[4px]">从</span>
                    <input class="ws-input" type="text" style="width: 50px;" :value="zhiWei.start" @input="
                      (e) => {
                        set(zhiWei, 'start', e.target.value);
                        inputNum('zhiWei.start', e);
                      }
                    " />
                    <span class="ws-c-vred mx-[4px]">到</span>
                    <input class="ws-input" type="text" style="width: 50px;" :value="zhiWei.end" @input="
                      (e) => {
                        set(zhiWei, 'end', e.target.value);
                        inputNum('zhiWei.end', e);
                      }
                    " />
                  </template>
                </td>
              </tr>
              <tr class="ws-series-row">
                <td colspan="5">
                  <span class="ws-c-vred mr-[2px]">全转</span>
                  <input class="ws-input" type="text" style="width: 75px;" :value="quanZhuan.cnt" @input="
                    (e) => {
                      set(quanZhuan, 'cnt', e.target.value);
                      inputNum('quanZhuan.cnt', e);
                    }
                  " />

                  <span class="ws-c-vred  mx-[2px]">上奖</span>
                  <input class="ws-input" type="text" style="width: 75px;" :value="shangJiang.cnt" @input="
                    (e) => {
                      set(shangJiang, 'cnt', e.target.value);
                      inputNum('shangJiang.cnt', e);
                    }
                  " />

                  <span class="ws-c-vred  mx-[2px]">排除</span>
                  <input class="ws-input" type="text" style="width: 75px;" :value="paiChu.cnt" @input="
                    (e) => {
                      set(paiChu, 'cnt', e.target.value);
                      inputNum('paiChu.cnt', e);
                    }
                  " />

                  <span class="ws-c-vred  ml-[2px]">乘号位置</span>
                  <input type="checkbox" name="seize" data-id="bai" @change="setChaHaoWeiZhiPos" />
                  <input type="checkbox" name="seize" data-id="shi" @change="setChaHaoWeiZhiPos" />
                  <input type="checkbox" name="seize" data-id="ge" @change="setChaHaoWeiZhiPos" />
                </td>
              </tr>
              <tr class="ws-icom-row">
                <td colspan="5">
                  <label><input class="ws-radio-rev" type="checkbox" v-model="buDingWeiZhi.exc"
                      @change="checkBoxChange('buDingWeiZhi.exc', 'buDingWeiZhi.inc', 'buDingWeiZhi.exc')">除</label>
                  <label><input class="ws-radio-rev" type="checkbox" v-model="buDingWeiZhi.inc"
                      @change="checkBoxChange('buDingWeiZhi.inc', 'buDingWeiZhi.inc', 'buDingWeiZhi.exc')">取</label>
                  <label>{{ curPlay === 'twoSet' ? '二' : curPlay === 'threeSet' ? '三' : '四' }}定含
                    <input class="ws-input" type="text" style="width: 75px;" :value="buDingWeiZhi.han" @input="
                      (e) => {
                        set(buDingWeiZhi, 'han', e.target.value);
                        inputNum('buDingWeiZhi.han', e);
                      }
                    " />
                  </label>
                  <label>{{ curPlay === 'twoSet' ? '二' : curPlay === 'threeSet' ? '三' : '四' }}定复式
                    <input class="ws-input" type="text" style="width: 75px;" :value="buDingWeiZhi.fushi" @input="
                      (e) => {
                        set(buDingWeiZhi, 'fushi', e.target.value);
                        inputNum('buDingWeiZhi.fushi', e);
                      }
                    " />
                  </label>
                </td>
              </tr>
              <tr>
                <td colspan="5">
                  <label>
                    <input class="ws-radio-rev" type="checkbox" v-model="chongFu.erChong.exc"
                      @change="checkBoxChange('chongFu.erChong.exc', 'chongFu.erChong.inc', 'chongFu.erChong.exc')" />除</label>
                  <label>
                    <input class="ws-radio-rev" type="checkbox" v-model="chongFu.erChong.inc"
                      @change="checkBoxChange('chongFu.erChong.inc', 'chongFu.erChong.inc', 'chongFu.erChong.exc')">取</label>
                  (<span class="ws-c-vred">双重</span>)

                  <template v-if="hasChongFu >= 3">
                    <label>
                      <input class="ws-radio-rev" type="checkbox" v-model="chongFu.sanChong.exc"
                        @change="checkBoxChange('chongFu.sanChong.exc', 'chongFu.sanChong.inc', 'chongFu.sanChong.exc')" />除</label>
                    <label>
                      <input class="ws-radio-rev" type="checkbox" v-model="chongFu.sanChong.inc"
                        @change="checkBoxChange('chongFu.sanChong.inc', 'chongFu.sanChong.inc', 'chongFu.sanChong.exc')">取</label>
                    (<span class="ws-c-vred">三重</span>)

                  </template>
                </td>
              </tr>
              <tr>
                <td colspan="5">
                  <label><input class="ws-radio-rev" type="checkbox" v-model="xiongDi.erXiongdi.exc"
                      @change="checkBoxChange('xiongDi.erXiongdi.exc', 'xiongDi.erXiongdi.inc', 'xiongDi.erXiongdi.exc')">除</label>
                  <label><input class="ws-radio-rev" type="checkbox" v-model="xiongDi.erXiongdi.inc"
                      @change="checkBoxChange('xiongDi.erXiongdi.inc', 'xiongDi.erXiongdi.inc', 'xiongDi.erXiongdi.exc')">取</label>
                  (<span class="ws-c-vred">二兄弟</span>)

                  <template v-if="hasXiongDi >= 3">
                    <label><input class="ws-radio-rev" type="checkbox" v-model="xiongDi.sanXiongdi.exc"
                        @change="checkBoxChange('xiongDi.sanXiongdi.exc', 'xiongDi.sanXiongdi.inc', 'xiongDi.sanXiongdi.exc')">除</label>
                    <label><input class="ws-radio-rev" type="checkbox" v-model="xiongDi.sanXiongdi.inc"
                        @change="checkBoxChange('xiongDi.sanXiongdi.inc', 'xiongDi.sanXiongdi.inc', 'xiongDi.sanXiongdi.exc')">取</label>
                    (<span class="ws-c-vred">三兄弟</span>)
                  </template>
                </td>
              </tr>
              <tr class="ws-loga-row">
                <td colspan="5">
                  <label><input class="ws-radio-rev" type="checkbox" v-model="duiShu.exc"
                      @change="checkBoxChange('duiShu.exc', 'duiShu.inc', 'duiShu.exc')">除</label>
                  <label><input class="ws-radio-rev" type="checkbox" v-model="duiShu.inc"
                      @change="checkBoxChange('duiShu.inc', 'duiShu.inc', 'duiShu.exc')">取</label>
                  (<span class="ws-c-vred">对数</span>)
                 
                </td>
              </tr>
              <tr class="ws-oddev-row">
                <td colspan="5">
                  <label><input class="ws-radio-rev" type="checkbox" v-model="danShuang.dan.exc"
                      @change="checkBoxChange('danShuang.dan.exc', 'danShuang.dan.inc', 'danShuang.dan.exc')">除</label>
                  <label><input class="ws-radio-rev" type="checkbox" v-model="danShuang.dan.inc"
                      @change="checkBoxChange('danShuang.dan.inc', 'danShuang.dan.inc', 'danShuang.dan.exc')">取</label>
                  (<span class="ws-c-vred">单</span>)
                  <input type="checkbox" data-id="bai" @change="(e) => setDanShuangPos(e, 'dan')">
                  <input type="checkbox" data-id="shi" @change="(e) => setDanShuangPos(e, 'dan')">
                  <input type="checkbox" data-id="ge" @change="(e) => setDanShuangPos(e, 'dan')">

                  <label style="margin-left: 15px;">
                    <input class="ws-radio-rev" type="checkbox" v-model="danShuang.shuang.exc"
                      @change="checkBoxChange('danShuang.shuang.exc', 'danShuang.shuang.inc', 'danShuang.shuang.exc')">除</label>
                  <label><input class="ws-radio-rev" type="checkbox" v-model="danShuang.shuang.inc"
                      @change="checkBoxChange('danShuang.shuang.inc', 'danShuang.shuang.inc', 'danShuang.shuang.exc')">取</label>
                  (<span class="ws-c-vred">双</span>)
                  <input type="checkbox" data-id="bai" @change="(e) => setDanShuangPos(e, 'shuang')">
                  <input type="checkbox" data-id="shi" @change="(e) => setDanShuangPos(e, 'shuang')">
                  <input type="checkbox" data-id="ge" @change="(e) => setDanShuangPos(e, 'shuang')">
                </td>
              </tr>
            </tbody>
          </table>
          <div class="ws-text-c" style="margin-top: 3px;"> <a class="ws-btn ws-btn-yellow ws-submit" href="javascript:;"
              @click="gen">生成</a> <a @click="resetCode" class="ws-btn ws-btn-green ws-reset" href="javascript:;">重置</a>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import { defineComponent, getCurrentInstance, computed, ref, onUnmounted, watch } from 'vue';
import { useStore } from 'vuex';
import { Qt } from '@/utils/filter.js';
import Info from '../components/Info.vue';
import PermutationFiveService from '../service/permutationFive.service';
import PermutationService from '../service/permutation.service';
import LotteryService from '../service/lottery.service';
import useUserStore from '@/stores/userStore';
import { debounce } from 'lodash-es';
import { lotteryQuickBet } from '@/api/lotteryApi';
import { storeToRefs } from 'pinia';
import Big from 'big.js';

export default defineComponent({
  name: 'GuoLvPcpl3',
  extends: Qt,
  components: { Info },
  computed: {
    // Fallback for playOdd used in header; prefer maxRange from Qt
    playOdd() {
      const mr = this.maxRange;
      const b = this.peiLvBfb;
      return mr != null ? mr : b != null ? b : 0;
    },
    calculatedAmount() {
      console.log("calculatedAmount", this.betArrayCount.value)
      return new Big(this.betArrayCount.value || 0)
        .times(new Big(this.betMoney || 0))
        .times(new Big(this.betUnit || 0))
        .toNumber();
    },
  },
  props: {
    gameActiveData: {
      type: Object,
      default: () => ({}),
    },
  },
  emits: ['refreshOrder'],
  setup(props, { emit }) {
    const { submitShow, popupPlayOrder, allBetOrder } = PermutationFiveService();
    const { fetchUserInfo } = useUserStore();
    const { currentIssue } = PermutationService();
    const { gameActiveId } = LotteryService();
    const { proxy } = getCurrentInstance();
    const submitLoading = ref(false);
    const betUnit = ref(1);
    const betMoney = ref('');
    const { userInfo, isLogin } = storeToRefs(useUserStore());

    // 金额输入框引用
    const moneyInputRef = ref();

    // 聚焦到金额输入框并滚动页面
    const focusMoneyInput = () => {
      if (moneyInputRef.value) {
        moneyInputRef.value.focus();
        // 滚动到金额输入框位置
        moneyInputRef.value.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    // 允许输入小数（仅一个小数点，至多两位小数）
    const onBetMoneyInput = (event) => {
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

      if (!isNaN(value)) {
        // 更新所有订单项的金额
        // allBetOrder.value.items.forEach((item) => {
        //   item.singleBetAmount = value;
        // });
        betTotalAmount.value = value * betArrayCount.value
      }

    };

    // blur事件:失去焦点时,如果为空或0则重置为空
    const handleBlur = () => {
      if (betMoney.value === '' || betMoney.value === null || betMoney.value <= 0) {
        betMoney.value = '';
      }
      // 更新所有订单项的金额
      allBetOrder.value.items.forEach((item) => {
        item.singleBetAmount = betMoney.value;
      });
    };

    // 处理金额输入框回车事件
    const handleMoneyEnter = () => {
      // 先执行校验逻辑
      handleBlur();
      // 然后提交订单
      submit();
    };

    let store = null;

    // 同步服务中的 betUnit 与 UI（Qt 扩展 data）
    // try { if (typeof proxy?.betUnit !== 'undefined') proxy.betUnit = betUnit.value } catch {}
    // watch(
    //   () => proxy?.betUnit,
    //   (val) => {
    //     const n = Number(val);
    //     if (!Number.isNaN(n)) betUnit.value = n;
    //   }
    // );

    //单位切换
    const onChangeBetUnit = () => {
      if (allBetOrder.value.items.length === 0) return;
      allBetOrder.value.items.forEach((item) => {
        item.betUnit = betUnit.value;
      });
    };

    try {
      store = useStore();
    } catch (e) {
      store = null;
    }
    const set = (obj, key, val) => {
      obj[key] = val;
    };

    const wrap =
      (name) =>
        (...args) =>
          proxy[name](...args);

    // Composition-wrapped state (data/computed) to remove template `this` dependency
    const curPlay = computed({
      get: () => proxy.$data.curPlay,
      set: (v) => (proxy.$data.curPlay = v),
    });
    const playDataId = computed({
      get: () => proxy.$data.playDataId,
      set: (v) => (proxy.$data.playDataId = v),
    });
    const showChangePlayConfirm = computed({
      get: () => proxy.$data.showChangePlayConfirm,
      set: (v) => (proxy.$data.showChangePlayConfirm = v),
    });
    const alertTitle = computed({
      get: () => proxy.$data.alertTitle,
      set: (v) => (proxy.$data.alertTitle = v),
    });

    // 计算属性：去掉号码第一位的X用于显示
    const realAllNum = computed(() => {
      if (proxy.allNum && proxy.allNum.length > 0) {
        return proxy.allNum.map((item) => item.substring(1)).join(',');
      }
      return '';
    });

    const showAlert = ref(false);
    const sheetVisible = proxy.sheetVisible;

    const hasDingWeiDan = computed(() => proxy.hasDingWeiDan);
    const hasDingWei = proxy.hasDingWei;
    const hasHeFen = ref(true);
    const hasBuDingHeFen = proxy.hasBuDingHeFen;
    const hasZhiWei = proxy.hasZhiWei;
    const hasQuanZhuan = ref(true);
    const hasShangJiang = ref(true);
    const hasPaiChu = ref(true);
    const hasChaHaoWeiZhi = proxy.hasChaHaoWeiZhi;
    const hasBuDingWeiZhi = proxy.hasBuDingWeiZhi;
    const hasChongFu = proxy.hasChongFu;
    const hasXiongDi = proxy.hasXiongDi;
    const hasDuiShu = proxy.hasDuiShu;
    const hasDanShuang = proxy.hasDanShuang;
    const hasDaXiao = proxy.hasDaXiao;
    const spriceBet = proxy.spriceBet;
    const alertText = ref('');
    // const betArray = proxy.bet

    // Re-implement selected computeds (fallback to legacy when store not present)
    const playType = computed(() => {
      switch (curPlay.value) {
        case 'oneSet':
          return '定位胆';
        case 'twoSet':
          return '二定';
        case 'threeSet':
          return '三定';
        case 'fourSet':
          return '四定';
        case 'twoHas':
          return '二字现';
        case 'threeHas':
          return '三字现';
        default:
          return '';
      }
    });

    // 定位置点击隐藏配数全转
    const handleDWZClick = (e, str) => {
      if (str === 'inc') proxy.dingWei.exc = false;
      else proxy.dingWei.inc = false;
      if (proxy.dingWei.inc) {
        checkBoxChange('dingWei.inc', 'dingWei.inc', 'dingWei.exc');
      }
      if (proxy.dingWei.exc) {
        checkBoxChange('dingWei.exc', 'dingWei.inc', 'dingWei.exc');
        return;
      }
    };

    // 配数全转点击隐藏定位置
    const handlePSQClick = (e, str) => {
      if (str === 'inc') proxy.peiShuQ.exc = false;
      else proxy.peiShuQ.inc = false;
      if (proxy.peiShuQ.inc) {
        checkBoxChange('peiShuQ.inc', 'peiShuQ.inc', 'peiShuQ.exc');
      }
      if (proxy.peiShuQ.exc) {
        checkBoxChange('peiShuQ.exc', 'peiShuQ.inc', 'peiShuQ.exc');
        return;
      }
    };

    // Prefer store peiLv when available, fallback to legacy proxy.maxRange
    const maxRange = computed(() => {
      try {
        const cfg = store && store.state && store.state.lottery && store.state.lottery.peiLv && store.state.lottery.peiLv.configures;
        const key = playType.value ? playType.value + '.all' : null;
        if (cfg && key && cfg[key] && typeof cfg[key].backRate !== 'undefined') {
          return cfg[key].backRate;
        }
      } catch (e) { }
      return proxy.maxRange;
    });

    const hasSetFilter = proxy.hasSetFilter;

    // Helpers to read/write nested reactive state without using `this`
    const getNestedValue = (path) => {
      return path.split('.').reduce((acc, key) => (acc ? acc[key] : acc), proxy);
    };
    const setNestedValue = (path, value) => {
      const keys = path.split('.');
      const last = keys.pop();
      const parent = keys.reduce((acc, key) => (acc ? acc[key] : acc), proxy);
      if (parent && last != null) parent[last] = value;
    };

    // First batch migrated to Composition: inputNum, inputNumOnly, checkBoxChange
    const inputNum = (path, e) => {
      let v = e.target.value;
      v = v.replace(/[^\d]/g, '');
      setNestedValue(path, v);
    };

    const inputNumOnly = (path, e) => {
      let v = e.target.value;
      v = v.replace(/[^\d]/g, '');
      const seen = new Set();
      let out = '';
      for (const ch of v) {
        if (!seen.has(ch)) {
          seen.add(ch);
          out += ch;
        }
      }
      setNestedValue(path, out);
    };

    const checkBoxChange = (t, e, i) => {
      if (t === e && getNestedValue(e)) setNestedValue(i, false);
      if (t === i && getNestedValue(i)) setNestedValue(e, false);
    };

    // Position toggles migrated to Composition
    const setDingWeiDanPos = (ev) => {
      const el = ev && ev.target;
      if (!el || el.nodeName !== 'LI') return;
      const id = el.getAttribute('data-id');
      if (!id) return;
      proxy.dingWeiDan[id] = !proxy.dingWeiDan[id];
      if (['da', 'xiao', 'dan', 'shuang'].includes(id) && typeof proxy.getDingWeiDanNum === 'function') {
        proxy.getDingWeiDanNum();
      }
    };

    const setDingWeiDanNum = (ev) => {
      const el = ev && ev.target;
      if (!el || el.nodeName !== 'LI') return;
      const id = el.getAttribute('data-id');
      if (id == null) return;
      const n = Number(id);
      if (Number.isNaN(n)) return;
      proxy.dingWeiDan.num[n] = !proxy.dingWeiDan.num[n];
    };

    const setHeFenPos = (idx, ev) => {
      const el = ev && ev.target;
      // if (!el || el.nodeName !== 'LI') return;
      if (!el) return;
      const id = el.getAttribute('data-id');
      if (!id) return;
      const row = proxy.heFen.setCnt[idx];
      // if (row && Object.prototype.hasOwnProperty.call(row, id)) {
      //   row[id] = !row[id];
      // }
      row[id] = el.checked;
      // console.log("hefen", row, proxy.heFen.setCnt)
    };

    const setChaHaoWeiZhiPos = (ev) => {
      const el = ev && ev.target;
      // if (!el || el.nodeName !== 'LI') return;
      if (!el) return;
      const id = el.getAttribute('data-id');
      if (!id) return;
      // proxy.chaHaoWeiZhi[id] = !proxy.chaHaoWeiZhi[id];
      proxy.chaHaoWeiZhi[id] = el.checked;
      // console.log("proxy.chaHaoWeiZhi", proxy.chaHaoWeiZhi,el.checked)
    };

    const setDanShuangPos = (ev, which) => {
      const el = ev && ev.target;
      // if (!el || el.nodeName !== 'LI') return;
      if (!el) return
      const id = el.getAttribute('data-id');
      if (!id) return;
      const group = proxy.danShuang[which];
      if (group && Object.prototype.hasOwnProperty.call(group, id)) {
        // group[id] = !group[id];
        group[id] = el.checked;
      }
    };

    const setDaXiaoPos = (ev, which) => {
      const el = ev && ev.target;
      if (!el || el.nodeName !== 'LI') return;
      const id = el.getAttribute('data-id');
      if (!id) return;
      const group = proxy.daXiao[which];
      if (group && Object.prototype.hasOwnProperty.call(group, id)) {
        group[id] = !group[id];
      }
    };

    // Dialog/confirm logic migrated to Composition
    const alertHelp = (title, text) => {
      proxy.$data.alertTitle = title;
      proxy.$data.alertText = text;
      alertText.value = text;
      // proxy.$data.showAlert = true;
      showAlert.value = true;
    };
    const cancelChangePlay = () => {
      proxy.$data.showChangePlayConfirm = false;
    };
    const sureChangePlay = () => {
      proxy.$data.curPlay = proxy.playDataId;
      proxy.$data.showChangePlayConfirm = false;
    };

    // Basic UI actions migrated
    const closeSh = () => {
      proxy.$data.sheetVisible = false;
    };

    const setPlay = (ev) => {
      const el = ev && ev.target;
      if (!el || !el.matches || !el.matches('.filter_mode')) return;
      const id = el.getAttribute('data-id');
      if (!id) return;
      proxy.$data.playDataId = id;
      if (proxy.$data.curPlay === id) return;
      if (proxy.hasSetFilter) {
        proxy.$data.showChangePlayConfirm = true;
        return;
      }
      proxy.$data.curPlay = proxy.playDataId;
    };

    // 新增方法：清空所有过滤条件
    const clearAll = () => {
      // 重置所有过滤条件
      if (proxy.dingWeiDan) {
        Object.keys(proxy.dingWeiDan).forEach((key) => {
          if (key !== 'num' && typeof proxy.dingWeiDan[key] === 'boolean') {
            proxy.dingWeiDan[key] = false;
          }
        });
        if (proxy.dingWeiDan.num) {
          proxy.dingWeiDan.num = proxy.dingWeiDan.num.map(() => false);
        }
      }
      // 可以继续添加其他过滤条件的重置逻辑
      // proxy.$data.betNum = 0;
      proxy.$data.allNum = 0;
    };

    // 新增方法：确认过滤
    const confirmFilter = () => {
      // 这里可以添加过滤逻辑
      console.log('确认过滤', {
        curPlay: curPlay.value,
        dingWeiDan: proxy.dingWeiDan,
      });
      // 可以触发过滤计算
      if (typeof proxy.filter === 'function') {
        proxy.filter();
      }
    };

    const clearFilterResult = proxy.clearFilterResult;
    const betNum = proxy.betNum;

    const submit = debounce(async () => {
      if (!isLogin.value) {
        alert('请先登录账号');
        return;
      }

      // 檢查投注金額是否為空
      if (!betMoney.value || betMoney.value === '' || betMoney.value <= 0) {
        alert('请输入投注金额');
        return;
      }

      proxy.betNum();

      if (proxy.allNum.length) {
        const playType = proxy.curPlay === 'twoSet' ? '二定' : 'threeSet' ? '三定' : '四定';

        allBetOrder.value = {
          issue: props.gameActiveData.issue,
          lotteryId: props.gameActiveData.id,
          betCount: proxy.allNum.length,
          gameType: `${playType}#单式`,
          code: proxy.allNum.join(','),
          items: [
            {
              betCount: proxy.allNum.length,
              betUnit: betUnit.value,
              playType: '单式',
              betNum: proxy.allNum.join(','),
              singleBetAmount: betMoney.value,
            },
          ],
        };

        const betTotalMoney = betMoney.value * betUnit.value * allBetOrder.value.betCount;
        if (Number(userInfo.value.account.lotteryBalance) < betTotalMoney) {
          alert('账户余额不足');
          return;
        }
        proxy.clearFilterResult();

        let params = {
          issue: props.gameActiveData.issue,
          lotteryId: props.gameActiveData.id,
          betUnit: betUnit.value,
          singleBetAmount: betMoney.value,
          items: allBetOrder.value.code.split(','),
        };

        submitLoading.value = true;
        const { code } = await lotteryQuickBet(params);
        submitLoading.value = false;
        if (code === 0) {
          submitShow.value = false;

          // showToast({
          // 	message: '下注成功',
          // 	icon: SuccessImg,
          // 	iconSize: '60px',
          // 	className: 'toast-success',
          // });
          alert('下注成功')
          fetchUserInfo();
          // 触发父组件的refreshOrder事件
          emit('refreshOrder');
        }
      }
    }, 500);

    const resetCode = () => {
      betMoney.value = '';
      betUnit.value = 1;
      proxy.clearFilterResult();
      betArray.value = []
      betArrayCount.value = 0
      betTotalAmount.value = 0

    };

    onUnmounted(() => {
      proxy.clearFilterResult();
    });

    // 表格专用
    const betArray = ref([]);
    const betArrayCount = ref(0);
    const betTotalAmount = ref(0);

    // 生成
    const gen = () => {
      const array = realAllNum.value.split(',')
      const rowSize = 10
      const result = Array.from(
        { length: Math.ceil(array.length / rowSize) },
        (_, rowIndex) => {
          const start = rowIndex * rowSize;
          const row = array.slice(start, start + rowSize);
          return [...row, ...Array(rowSize - row.length).fill("--")];
        }
      );

      if (array.length && array[0] !== '') {
        betArray.value = result
        betArrayCount.value = array.length
        // betTotalAmount.value = this.calculatedAmount

        if (!isNaN(betMoney.value)) {
          betTotalAmount.value = Number(betMoney.value) * betArrayCount.value
        }

      } else {
        betArray.value = []
        betArrayCount.value = 0
        betTotalAmount.value = 0
      }
    }

    return {
      set,
      curPlay,
      playDataId,
      showChangePlayConfirm,
      alertTitle,
      alertText,
      showAlert,
      sheetVisible,
      hasDingWeiDan,
      hasPeiShuQ: proxy.hasPeiShuQ,
      hasHeFen,
      hasBuDingHeFen,
      hasZhiWei,
      hasQuanZhuan,
      hasShangJiang,
      hasPaiChu,
      hasChaHaoWeiZhi,
      hasBuDingWeiZhi,
      hasChongFu,
      hasXiongDi,
      hasDuiShu,
      hasDanShuang,
      hasDaXiao,
      playType,
      maxRange,
      hasSetFilter,
      closeSh,
      setPlay,
      setDingWeiDanPos,
      setDingWeiDanNum,
      setHeFenPos,
      setChaHaoWeiZhiPos,
      setDanShuangPos,
      setDaXiaoPos,
      cancelChangePlay,
      sureChangePlay,
      alertHelp,
      inputNumOnly,
      inputNum,
      checkBoxChange,
      clearAll,
      confirmFilter,
      handleDWZClick,
      handlePSQClick,
      clearFilterResult,
      spriceBet,
      betNum,
      submit,
      onChangeBetUnit,
      resetCode,
      betMoney,
      betUnit,
      submitLoading,
      realAllNum,
      moneyInputRef,
      focusMoneyInput,
      handleBlur,
      handleMoneyEnter,
      onBetMoneyInput,
      gen,
      betArray,
      betArrayCount,
      betTotalAmount
    };
  },
});
</script>

<style lang="scss" scoped>
.custom-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

svg {
  cursor: pointer;
}

.label {
  width: 140px;
  justify-content: right;
  margin-right: 10px;
}

input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  border: 1px solid #666;
  border-radius: 3px;
  background-color: #f9f9f9;
  position: relative;
  margin: 0 4px;
  transform: translateY(3px);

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
</style>
