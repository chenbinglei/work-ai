<template>
  <view class="container">
    <sm-custom-head title="详情" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
    <view class="details-page">
    <view class="details-summary">
      <view class="details-summary__top"><view><view class="details-summary__label">发票金额</view><view class="details-summary__amount">￥{{ InvoiceRecordDetails.invoiceAmount | moneyTwoNum }}</view></view><view class="record-status" :class="'record-status--' + InvoiceRecordDetails.invoiceStatus">{{ InvoiceRecordDetails.invoiceStatus == 1 ? '待开票' : InvoiceRecordDetails.invoiceStatus == 2 ? '开票中' : InvoiceRecordDetails.invoiceStatus == 3 ? '已开票' : '已撤销' }}</view></view>
      <view class="details-row"><text>抬头名称</text><view>{{ InvoiceRecordDetails.invoiceTitle }}</view></view>
      <view class="details-row"><text>申请时间</text><view>{{ InvoiceRecordDetails.createTime }}</view></view>
      <view class="details-row"><text>收票邮箱</text><view>{{ InvoiceRecordDetails.receiptEmail }}</view></view>
    </view>
    <view class="details-orders">
      <view class="details-orders__title"><view class="details-orders__line"></view>开票订单<text>共{{ InvoiceRecordDetails.invoiceOrderList ? InvoiceRecordDetails.invoiceOrderList.length : 0 }}笔</text></view>
      <view class="details-order" v-for="(item, index) in InvoiceRecordDetails.invoiceOrderList" :key="index">
        <view class="details-order__top"><view class="twoShowText">{{ item.siteName }}</view><view>￥{{ item.actualTotalCost | moneyTwoNum }}</view></view>
        <view class="details-order__meta"><view><text>订单号</text>{{ item.orderNum }}</view><view><text>充电电量</text>{{ item.chargeQt }}</view><view><text>运营商</text>{{ item.operatorName }}</view></view>
      </view>
    </view>
    <view class="footer-spacer" v-if="InvoiceRecordDetails.invoiceStatus == 1 || InvoiceRecordDetails.invoiceStatus == 3"></view>
    <view class="details-footer" v-if="InvoiceRecordDetails.invoiceStatus == 1"><view class="details-footer__button details-footer__button--plain" @click="CancelApplication(InvoiceRecordDetails.id)">撤销申请</view></view>
    <view class="details-footer" v-if="InvoiceRecordDetails.invoiceStatus == 3"><view class="details-footer__button" @click="checkPdf(InvoiceRecordDetails.invoiceFilePath)">查看发票</view></view>
    </view>
  </view>
</template>

<script>
import { findInvoiceDetailById, revokeInvoice } from "@/secondPackage/api/index.js";
export default {
  data () { return { InvoiceRecordDetails: [] } },
  onLoad (options) { this.initAppInvoiceDetails(options.id) },
  methods: {
    initAppInvoiceDetails (id) { findInvoiceDetailById({ id }).then(res => { this.InvoiceRecordDetails = res.data }) },
    checkPdf (val) { uni.downloadFile({ url: val, success: (res) => { uni.saveFile({ tempFilePath: res.tempFilePath, success: (saveRes) => { uni.openDocument({ filePath: saveRes.savedFilePath, fileType: 'pdf', success: () => console.log('PDF 打开成功'), fail: (err) => console.error('打开失败', err) }); }, fail: (err) => console.error('保存失败', err) }); }, fail: (err) => console.error('下载失败', err) }); },
    CancelApplication (val) { uni.showModal({ title: '', content: '撤销开票申请？', showCancel: true, cancelText: '取消', confirmText: '确认', success: function (res) { if (res.confirm) { revokeInvoice({ id: val }).then(res => { if (res.success) { uni.showToast({ icon: 'none', title: '操作成功' }); uni.navigateBack({ success: () => { uni.$emit('refreshData'); } }); } }) } } }); }
  }
}
</script>

<style lang="scss" scoped>
.details-page { padding: 24rpx 32rpx 48rpx; }.details-summary, .details-orders { padding: 28rpx; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.details-summary__top { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 24rpx; border-bottom: 1rpx solid var(--ec-border); }.details-summary__label { color: var(--ec-text-secondary); font-size: 22rpx; }.details-summary__amount { margin-top: 6rpx; color: var(--ec-text); font-size: 40rpx; font-weight: 700; }.record-status { padding: 5rpx 14rpx; border-radius: 99rpx; font-size: 22rpx; }.record-status--1 { color: #B66B00; background: #FFF4DE; }.record-status--2 { color: var(--ec-primary); background: var(--ec-primary-soft); }.record-status--3 { color: #0FAD8A; background: var(--ec-energy-soft); }.record-status--4 { color: var(--ec-text-secondary); background: #EEF2F7; }.details-row { display: flex; padding-top: 22rpx; color: var(--ec-text); font-size: 25rpx; }.details-row text { flex: 0 0 136rpx; color: var(--ec-text-secondary); }.details-row view { min-width: 0; flex: 1; overflow: hidden; text-align: right; text-overflow: ellipsis; white-space: nowrap; }.details-orders { margin-top: 22rpx; }.details-orders__title { display: flex; align-items: center; color: var(--ec-text); font-size: 30rpx; font-weight: 600; }.details-orders__title text { margin-left: auto; color: var(--ec-text-secondary); font-size: 22rpx; font-weight: 400; }.details-orders__line { width: 6rpx; height: 28rpx; margin-right: 12rpx; border-radius: 99rpx; background: var(--ec-primary); }.details-order { padding: 24rpx 0; border-bottom: 1rpx solid var(--ec-border); }.details-order:last-child { padding-bottom: 0; border-bottom: 0; }.details-order__top { display: flex; justify-content: space-between; color: var(--ec-text); font-size: 27rpx; font-weight: 600; }.details-order__top view:first-child { min-width: 0; flex: 1; }.details-order__top view:last-child { margin-left: 16rpx; color: var(--ec-primary); white-space: nowrap; }.details-order__meta { display: grid; grid-template-columns: 1fr 1fr; gap: 15rpx 16rpx; margin-top: 18rpx; color: var(--ec-text-secondary); font-size: 22rpx; }.details-order__meta text { display: block; margin-bottom: 5rpx; color: var(--ec-text-tertiary); font-size: 20rpx; }.details-order__meta view:last-child { grid-column: 1 / -1; }.footer-spacer { height: calc(132rpx + env(safe-area-inset-bottom)); }.details-footer { position: fixed; z-index: 20; bottom: 0; left: 0; right: 0; padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); box-shadow: 0 -8rpx 24rpx rgba(23,35,58,.06); }.details-footer__button { height: 88rpx; border-radius: 18rpx; color: #fff; background: var(--ec-primary); font-size: 30rpx; font-weight: 600; line-height: 88rpx; text-align: center; }.details-footer__button--plain { color: var(--ec-primary); background: var(--ec-primary-soft); }
</style>
