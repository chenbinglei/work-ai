<template>
  <view class="container">
    <sm-custom-head title="保存申请" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
    <view class="contents">
    <form @submit="handleSubmit" class="formSubmit">
      <view class="form-group">
        <text class="label">发票类型：</text>
        <view class="list">
          <template v-for="(item, index) in invoiceTypeArray">
            <view class="list_li_content" :key="index">
              <view class="list_li" :class="{ active_li: formData.invoiceType === item.id }"
                @click="clickItemButton('invoiceType', item.id)">
                <text>{{ item.label }}</text>
              </view>
            </view>
          </template>
        </view>
      </view>
      <view class="form-group">
        <text class="label">抬头类型：</text>
        <view class="list">
          <template v-for="(item, index) in titleTypeArray">
            <view class="list_li_content" :key="index">
              <view class="list_li" :class="{ active_li: formData.titleType === item.id }"
                @click="clickItemButton('titleType', item.id)">
                <text>{{ item.label }}</text>
              </view>
            </view>
          </template>
        </view>
      </view>
      <view class="form-group">
        <text class="label">发票金额：</text>
        <input type="text" name="name" disabled v-model="formData.totalAmount" placeholder="请输入姓名" />
      </view>
      <view class="form-group form-group--picker" @click="goInvoiceTitle()">
        <text class="label">抬头名称：</text>
        <input type="text" name="name" v-model="formData.invoiceTitle" placeholder="请输入发票抬头" />
        <view class="triangle-arrowLeft "></view>
      </view>
      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">单位税号：</text>
        <input type="text" name="name" v-model="formData.taxNumber" placeholder="请输入单位税号" />
      </view>
      <view class="form-group">
        <text class="label">收票邮箱：</text>
        <input type="text" name="name" v-model="formData.receiptEmail" placeholder="请输入收票邮箱" />
      </view>
      <view v-if="isCompanyTitle && deteTimeVisible">
        <view class="form-group">
          <text class="label">注册地址：</text>
          <input type="text" name="name" v-model="formData.registeredAddress" placeholder="选填" />
        </view>
        <view class="form-group">
          <text class="label">注册电话：</text>
          <input type="text" name="name" v-model="formData.registeredPhone" placeholder="选填" />
        </view>
        <view class="form-group">
          <text class="label">开户银行：</text>
          <input type="text" name="name" v-model="formData.bankName" placeholder="选填" />
        </view>
        <view class="form-group">
          <text class="label">银行账号：</text>
          <input type="text" name="name" v-model="formData.bankAccount" placeholder="选填" />
        </view>
      </view>
      <view class="details-from" v-if="isCompanyTitle" @click="clickSettingBut()">
        <text>其他发票类型</text>
        <view :class="['triangle-down', deteTimeVisible ? 'arrowTop' : 'arrowBottom']">
        </view>
      </view>

    </form>
    <view class="form-group-details" v-if="isCompanyTitle">
      <view class="text">温馨提示</view>
      <view class="text">
        应国家税务总局要求,您若开具增值税普通发票。须同时提供企业拍头级纳税人识别号,否则发票将无法用于企业报销</view>
    </view>
    <view class="card_footer">
      <view class="card_footer_button" @click="saveApplyInvoice">提交申请</view>
    </view>
    </view>
  </view>
</template>

<script>
import { applyInvoice, findInvoiceTitleList } from "@/secondPackage/api/index.js"
export default {
  data () {
    return {
      deteTimeVisible: false,
      formData: {
        totalAmount: 0,
        invoiceType: 1,
        titleType: 1,
      },
      emailError: '', // 新增
      orderIds: '',
      // 发票类型
      invoiceTypeArray: [
        { label: '普通发票', id: 1 },
        // { label: '专用发票', id: 2 }
      ],
      // 专用类型
      titleTypeArray: [
        { label: '个人', id: 1 },
        { label: '单位', id: 2 }
      ],
    }
  },
  computed: {
    isCompanyTitle () { return Number(this.formData.titleType) === 2; }
  },
  onLoad (options) {
    const invoiceType = JSON.parse(decodeURIComponent(options.invoiceType));
    this.formData.totalAmount = '￥' + invoiceType.reduce((sum, item) => {
      return sum + (parseFloat(item.actualTotalCost) || 0);
    }, 0).toFixed(2); // 保留两位小数
    const idArray = invoiceType.map(item => item.id);
    this.orderIds = idArray


    // if (formData.invoiceTitle||formData.invoiceTitle) {
    //   this.getfindInvoiceTitleList();
    // }
    if (this.isOnlyAllowedFieldsHaveValue(this.formData)) {
      this.getfindInvoiceTitleList();
    }

  },
  methods: {
    isOnlyAllowedFieldsHaveValue (formData) {
      const allowedFields = ['invoiceType', 'titleType', 'totalAmount'];
      const otherFields = Object.keys(formData).filter(field => !allowedFields.includes(field));

      return otherFields.every(field => formData[field] === undefined || formData[field] === null || formData[field] === '');
    },


    getfindInvoiceTitleList () {
      findInvoiceTitleList().then(res => {
        // 找到默认的发票抬头
        const defaultInvoice = res.data.find(item => item.isDefault === 1);
       
        if (defaultInvoice) {
          this.formData = { ...defaultInvoice, ...this.formData }; // 将默认项赋值给 formData

        } 
        // else {
        //   this.formData = {}; // 没有默认项时清空 formData
        // }
      });
    },
    validateEmail () {
      const email = this.formData.receiptEmail;
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!pattern.test(email)) {
        this.emailError = '请输入有效的邮箱地址';
      } else {
        this.emailError = '';
      }
    },
    onShow () {
      uni.$on('selectedItem', (item) => {
        let obj = {
          ...item,
          totalAmount: this.formData.totalAmount
        }
        const safeList = Object.keys(obj).reduce((acc, key) => {
          acc[key] = obj[key] === "null" ? '' : obj[key];
          return acc;
        }, {});

        this.formData = safeList;
        console.log('接收到的 item:', obj, item, this.formData.totalAmount);
        // 可以在这里处理接收到的数据
      });


    },
    // 跳转值发票抬头
    goInvoiceTitle () {
      uni.navigateTo({
        url: '/secondPackage/Invoice/InvoiceTitle?invoiceType=1'
      })
    },
    clickSettingBut () {
      this.deteTimeVisible = !this.deteTimeVisible;
    },
    saveApplyInvoice () {
      // 1. 邮箱格式校验
      this.validateEmail();

      // 2. 必填字段校验
      const requiredFields = [
        { field: 'invoiceTitle', message: '请输入发票抬头' },
        { field: 'receiptEmail', message: '请输入收票邮箱' },
      ];
      if (this.isCompanyTitle) requiredFields.splice(1, 0, { field: 'taxNumber', message: '请输入单位税号' });

      for (const field of requiredFields) {
        if (!this.formData[field.field]) {
          uni.showToast({
            title: field.message,
            icon: 'none'
          });
          return; // 验证失败，退出方法
        }
      }

      // 3. 检查邮箱是否合法
      if (this.emailError) {
        uni.showToast({
          title: this.emailError,
          icon: 'none'
        });
        return;
      }

      // 4. 构造提交数据
      let obj = {
        ...this.formData,
        orderIds: JSON.stringify(this.orderIds)
      };
			if (!this.isCompanyTitle) Object.assign(obj, { taxNumber: '', registeredAddress: '', registeredPhone: '', bankName: '', bankAccount: '' });
      // 5. 调用接口
      applyInvoice(obj).then(res => {
        if (res.success) {
          uni.showModal({
            title: '',
            content: '发票申请提交成功!',
            showCancel: true,
            cancelText: '关闭',
            confirmText: '查看记录',
            success: function (res) {
              if (res.confirm) {
                // 点击了“查看记录”
                // 跳转到记录页面
                uni.navigateTo({
                  url: '/secondPackage/Invoice/InvoiceRecor'
                });
              } else if (res.cancel) {
                uni.navigateBack({
                  success: () => {
                    uni.$emit('refreshData'); // 触发刷新事件
                  }
                });
              }
            }
          });
        }
      }).catch(err => {
        console.error('提交失败:', err);
        uni.showToast({
          title: '提交失败，请重试',
          icon: 'none'
        });
      });
    },
    clickItemButton (fieldName, id) {
      if (fieldName === "invoiceType") {
        this.formData.invoiceType = id;
      } else {
        this.formData.titleType = id;
      }
    }
  },



}
</script>

<style scoped lang="scss">
.container { overflow: hidden; }.contents { min-height: 0; flex: 1; overflow-y: auto; padding: 24rpx 32rpx calc(132rpx + env(safe-area-inset-bottom)); }.formSubmit { overflow: hidden; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.form-group { min-height: 112rpx; display: flex; align-items: center; padding: 20rpx 28rpx; border-bottom: 1rpx solid var(--ec-border); font-size: 27rpx; }.label { flex: 0 0 150rpx; color: var(--ec-text-secondary); }.form-group input { min-width: 0; flex: 1; color: var(--ec-text); font-size: 27rpx; text-align: right; }.form-group--picker { position: relative; }.form-group--picker input { padding-right: 54rpx; }.list { display: flex; min-width: 0; flex: 1; gap: 14rpx; }.list_li_content { flex: 1; }.list_li { height: 62rpx; border-radius: 14rpx; color: var(--ec-text-secondary); background: #F2F5F9; font-size: 23rpx; line-height: 62rpx; text-align: center; }.active_li { color: var(--ec-primary); background: var(--ec-primary-soft); box-shadow: inset 0 0 0 1rpx var(--ec-primary); }.details-from { display: flex; align-items: center; justify-content: center; padding: 24rpx 0; color: var(--ec-primary); font-size: 24rpx; }.details-from .triangle-down { margin-left: 12rpx; transition: .2s; }.details-from .arrowTop { transform: rotate(180deg); }.form-group-details { margin-top: 22rpx; padding: 26rpx 28rpx; border-radius: 20rpx; color: var(--ec-text-secondary); background: #EEF5FF; font-size: 22rpx; }.form-group-details .text { line-height: 38rpx; }.form-group-details .text:first-child { margin-bottom: 8rpx; color: var(--ec-text); font-size: 26rpx; font-weight: 600; }.card_footer { position: fixed; z-index: 20; right: 0; bottom: 0; left: 0; padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); box-shadow: 0 -8rpx 24rpx rgba(23,35,58,.06); }.card_footer_button { height: 88rpx; border-radius: 18rpx; color: #fff; background: var(--ec-primary); font-size: 30rpx; font-weight: 600; line-height: 88rpx; text-align: center; }.triangle-arrowLeft { z-index: 2; position: absolute; right: 28rpx; top: 50%; width: 14rpx; height: 14rpx; border-top: 2rpx solid var(--ec-primary); border-right: 2rpx solid var(--ec-primary); pointer-events: none; transform: translateY(-50%) rotate(45deg); }
</style>
