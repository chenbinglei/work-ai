<template>
  <view class="container">
    <sm-custom-head title="添加发票抬头" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
    <view class="contents">
    <form @submit="handleSubmit" class="formSubmit">
      <view class="form-group">
        <text class="label">发票类型：</text>
        <view class="list">
          <template v-for="(item, index) in invoiceTypeArray">
            <view class="list_li_content" :key="index">
              <view class="list_li" :class="{
                active_li: formData.invoiceType === item.id,
                red_color: item.id === 2
              }" @click="item.id !== 2 ? clickItemButton('invoiceType', item.id) : null">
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
        <text class="label">抬头名称：</text>
        <input type="text" name="name" v-model="formData.invoiceTitle" placeholder="请输入发票抬头" />
      </view>
      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">单位税号：</text>
        <input type="text" name="name" v-model="formData.taxNumber" placeholder="请输入单位税号" />
      </view>

      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">注册地址：</text>
        <input type="text" name="name" v-model="formData.registeredAddress" placeholder="选填" />
      </view>
      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">注册电话：</text>
        <input type="text" name="name" v-model="formData.registeredPhone" placeholder="选填" />
      </view>
      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">开户银行：</text>
        <input type="text" name="name" v-model="formData.bankName" placeholder="选填" />
      </view>
      <view class="form-group" v-if="isCompanyTitle">
        <text class="label">银行账号：</text>
        <input type="text" name="name" v-model="formData.bankAccount" placeholder="选填" />
      </view>
      <view class="form-groups">
        <text class="label">设为默认发票抬头</text>
        <switch :checked="switchInvoiceTitle" @change="onSwitchInvoiceTitleChange" />
      </view>
    </form>

    <view class="card_footer">
      <view class="card_footer_button" @click="saveApplyInvoice">提交</view>
    </view>
    </view>
  </view>
</template>

<script>
import { saveInvoiceTitle } from "@/secondPackage/api/index.js"
export default {
  data () {
    return {
      switchInvoiceTitle: false, // 改为布尔值
      invoiceTypeArray: [
        { label: '普通发票', id: 1 },
        // { label: '专用发票', id: 2 }
      ],
      // 专用类型
      titleTypeArray: [
        { label: '个人', id: 1 },
        { label: '单位', id: 2 }
      ],
      formData: {
        invoiceType: 1,
        titleType: 1,
        invoiceTitle: "",
        taxNumber: "",
        registeredAddress: "",
        registeredPhone: "",
        bankName: "",
        bankAccount: ""

      },
      id: "",
    }
  },
  computed: {
    isCompanyTitle () { return Number(this.formData.titleType) === 2; }
  },
  onLoad (options) {
    console.log('options', options)
    this.id = options.id
    if (options.list) {
      const list = JSON.parse(decodeURIComponent(options.list));

      // 将 "null" 字符串替换为空字符串 ''
      const safeList = Object.keys(list).reduce((acc, key) => {
        acc[key] = list[key] === "null" ? '' : list[key];
        return acc;
      }, {});

      this.formData = safeList;
      this.switchInvoiceTitle = safeList.isDefault === 1; // 转为布尔值
      console.log(safeList, 'safeList', this.switchInvoiceTitle)
    }
  },
  methods: {

    onSwitchInvoiceTitleChange (e) {
      this.isDefault = e.detail.value ? 1 : 2;
      console.log('开关状态:', this.isDefault);
    },
    clickItemButton (fieldName, id) {
      console.log("d剪辑", fieldName, id);
      if (fieldName === "invoiceType") {
        this.formData.invoiceType = id;
      } else {
        this.formData.titleType = id;
      }
    },
    saveApplyInvoice () {
      // 必填字段
      const requiredFields = [{ field: 'invoiceTitle', message: '请输入发票抬头' }];
      if (this.isCompanyTitle) requiredFields.push({ field: 'taxNumber', message: '请输入单位税号' });

      // 校验必填字段
      for (const field of requiredFields) {
        if (!this.formData[field.field]) {
          uni.showToast({
            icon: 'none',
            duration: 2500,
            title: field.message
          });
          return;
        }
      }
      // 如果通过校验，执行提交逻辑
      uni.showLoading({ title: '提交中...' });
      let obj = {
        ...this.formData,
        isDefault: this.isDefault ? this.isDefault : this.switchInvoiceTitle ? 1 : 2 // 根据 switch 状态设置

      }
			if (!this.isCompanyTitle) Object.assign(obj, { taxNumber: '', registeredAddress: '', registeredPhone: '', bankName: '', bankAccount: '' });
      saveInvoiceTitle(obj).then(res => {
        uni.hideLoading();
        uni.showToast({ title: '提交成功' });
        uni.navigateBack({
          success: () => {
            uni.$emit('refreshData'); // 触发刷新事件
          }
        });
      }).catch(err => {
        uni.hideLoading();
        uni.showToast({ title: '提交失败', icon: 'none' });
      });
    },
  },



}
</script>

<style scoped lang="scss">
.container { overflow: hidden; }
.contents { min-height: 0; flex: 1; overflow-y: auto; padding: 24rpx 32rpx calc(132rpx + env(safe-area-inset-bottom)); }
.formSubmit { overflow: hidden; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }
.form-group, .form-groups { min-height: 112rpx; display: flex; align-items: center; padding: 20rpx 28rpx; border-bottom: 1rpx solid var(--ec-border); font-size: 27rpx; }
.form-groups { justify-content: space-between; border-bottom: 0; }.label { flex: 0 0 150rpx; color: var(--ec-text-secondary); }.form-group input { min-width: 0; flex: 1; color: var(--ec-text); font-size: 27rpx; text-align: right; }.list { display: flex; min-width: 0; flex: 1; gap: 14rpx; }.list_li_content { flex: 1; }.list_li { height: 62rpx; border-radius: 14rpx; color: var(--ec-text-secondary); background: #F2F5F9; font-size: 23rpx; line-height: 62rpx; text-align: center; }.active_li { color: var(--ec-primary); background: var(--ec-primary-soft); box-shadow: inset 0 0 0 1rpx var(--ec-primary); }.red_color { color: var(--ec-text-tertiary) !important; }.card_footer { position: fixed; z-index: 20; right: 0; bottom: 0; left: 0; padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); box-shadow: 0 -8rpx 24rpx rgba(23,35,58,.06); }.card_footer_button { height: 88rpx; border-radius: 18rpx; color: #fff; background: var(--ec-primary); font-size: 30rpx; font-weight: 600; line-height: 88rpx; text-align: center; }
</style>
