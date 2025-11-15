<template>
  <div class="side-left w-[203px] ml-[2px]" id="side-left" style="height: auto;">
    <div class="panel panel-success">
      <div class="panel-heading">
        <div class="panel-title text-center">会员信息</div>
      </div>
      <div class="panel-body pd0">
        <div class="memberinfo-txt">
          <p>账号：<span id="account">zxc025888</span></p>
          <!-- <p>信用：<span id="surp"></span></p>
              <p>已用：<span id="huse"></span></p> -->
          <p>可用：<span id="curr">0</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a id="refMoney" class="ref_btn"
              href="javascript:;">刷新</a></p>
          <p>期号：<span id="index_num">3356112</span></p>
        </div>
      </div>
    </div>
    <div class="panel panel-success">
      <div class="panel-heading">
        <div class="panel-title text-center">开奖号码</div>
      </div>
      <div class="panel-body pd0">
        <div class="memberinfo-txt">
          <p>期号：<span id="prelttnum">3356111</span></p>
          <p>号码：<span id="period" style="color:red;">0,6,6</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <a href="javascript:;" class="ref_btn">刷新</a>
          </p>
        </div>
      </div>
    </div>
    <div class="panel panel-warm">
      <a class="layui-btn text-[16px] layui-btn-warm " style="width: 100%" href="/printSetting.html"
        target="view_frame">打印设置教程</a>
    </div>
    <div class="panel panel-success" id="cart_parent">
      <div class="panel-heading">
        <div class="panel-title text-center">加拿大28</div>
      </div>
      <div class="panel-body pd0 pdb10 ws-side-wrapper" id="cart">


        <div id="print_content1">


          <table class="ws-table ws-print">
            <tbody>
              <tr>
                <td width="50">会员</td>
                <td id="WS_printname">
                  zxc025888
                </td>
              </tr>
              <tr>
                <td>期数</td>
                <td id="WS_cart_periodno"> - </td>
              </tr>
              <tr>
                <td>时间</td>
                <td id="WS_cart_time"> - </td>
              </tr>
              <tr>
                <td>编号</td>
                <td id="WS_cart_orderno"> - </td>
              </tr>
            </tbody>
          </table>
          <table class="ws-table ws-print">
            <thead id="WS_cart_list_thead">
              <tr class="align-c">
                <td>号码</td>
                <td>赔率</td>
                <td>金额</td>
              </tr>
            </thead>
            <tbody id="WS_cart_list">
            </tbody>
            <tfoot>
              <tr class="align-c">
                <td colspan="3">
                  总笔: <span class="ws-c-red" id="WS_cart_sum">0</span>
                  总金额: <span class="ws-c-red" id="WS_cart_total">0</span>
                </td>
              </tr>
              <tr class="align-c">
                <td colspan="3">3天内有效！！！</td>
              </tr>
              <!-- <tr class="align-c ws-cart-btn no-print">
                <td colspan="3">
                  <button class="ws-btn ws-btn-green ws-clear">清除</button>
                  <button class="ws-btn ws-btn-yellow ws-print">打印</button>
                </td>
              </tr> -->
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">

</script>

<style lang="scss" scoped>


.panel {
  border: 1px solid #92b9e0;
  margin-bottom: 10px;
  box-shadow: 0px 1px 5px #adb5bf;

}

.panel-default .panel-heading {
  background: #26d0c0;
}

.panel-warm .panel-heading {
  background: #f17c67;
}

.panel-success .panel-heading {
  color: #000;
  background: #eaf2ff;
  border: 1px solid #d0ddec;
  background-image: -webkit-linear-gradient(to top, #eaf2ff, #ffffff);
  background-image: -o-linear-gradient(to top, #eaf2ff, #ffffff);
  background-image: linear-gradient(to top, #eaf2ff, #ffffff);
}

.text-center {
  text-align: center !important;
}

.panel-heading {
  padding: 0 8px;
  line-height: 30px;
}

.pd5 {
  padding: 5px !important;
}

.mgr5 {
  margin-right: 5px;
}

.pd0 {
  padding: 0 !important;
}

.pdb10 {
  padding-bottom: 10px !important;
}

.panel-body {
  background: #fff;
  border-radius: 4px;
}

/*panel.css end*/

/* side-left.css begin*/
.side-left {
  /* position: absolute;
  left: 10px;
  top: 108px;
  z-index: 10;
  height: 100%;
  width: 218px; */
  /* overflow-y: scroll; */
  /* background: #e8ebf1; */
  color:#000;
}

.side-left{
  .panel{
      color:#000;
  }
}

.side-left .memberinfo-txt {
  padding: 5px;
  font-size: 12px;
}

.side-left .memberinfo-txt p {
  line-height: 22px;
}

.side-left .memberinfo-txt span {
  /* margin-left: 15px; */
}


#WS-subnav>a {
  padding: 0px 13px !important;
}

/* side-left.css end*/


/*table.css begin*/
.table {
  margin-bottom: 10px;
  background-color: #fff;
  width: 100%;
}

.table .layui-form-radio {
  margin: 0;
}

.table .layui-layedit {
  background: #fff;
}

.table .sort-num {
  width: 48px;
  font-weight: bold;
  color: blue;
  float: left;
}

.table .row-red {
  color: #e64100;
}

.table-select>tbody>tr>td {
  cursor: pointer;
}

.table-select tbody tr td.hover {
  background: #ffffad;
}

.table tr th {
  font-weight: normal
}

.table tr td,
.table tr th,
.table>tfoot>tr>td {
  border: solid 1px #ccc;
  padding: 2px;
  line-height: 26px;
  text-align: center;
}

.table-bd tr td,
.table-bd tr th,
.table>tfoot>tr>td {
  border-color: #d0ddec !important;
}

.table-hover>tbody>tr:hover td {
  background: #fff4df !important;
}

.table-lotTwo .num-left {
  float: left;
  width: 40%;
  text-align: center;
  display: block;
}

.table-lotTwo.table tr td,
.table-lotTwo.table tr th,
.table-lotTwo.table>tfoot>tr>td {
  border-color: #000 !important;
}

.table-lotTwo .odd-right {
  float: right;
  width: 40%;
  text-align: center;
  display: block;
}

/*table.css end*/

.ref_btn {
  border: 1px solid #92b9e0;
  padding: 2px;
}

</style>