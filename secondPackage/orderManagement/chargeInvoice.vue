<template>
	<view class="container">
		<sm-custom-head title="我的发票" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="invoice-home">
		<view class="invoice-actions">
			<view class="invoice-action" @click="ApplyInvoice()">
				<image class="invoice-icon" src="/static/image/invoice-apply-icon-v2.png" mode="aspectFit"></image>
				<view class="invoice-action__copy"><view class="invoice-action__name">申请开票</view><view class="invoice-action__desc">申请电子发票</view></view><view class="invoice-action__arrow">›</view>
			</view>
			<view class="invoice-action" @click="InvoiceRecor()">
				<image class="invoice-icon" src="/static/image/invoice-record-icon-v2.png" mode="aspectFit"></image>
				<view class="invoice-action__copy"><view class="invoice-action__name">开票记录</view><view class="invoice-action__desc">查看历史开票记录</view></view><view class="invoice-action__arrow">›</view>
			</view>
			<view class="invoice-action" @click="InvoiceTitle()">
				<image class="invoice-icon" src="/static/image/invoice-title-icon-v2.png" mode="aspectFit"></image>
				<view class="invoice-action__copy"><view class="invoice-action__name">发票抬头</view><view class="invoice-action__desc">管理常用发票抬头</view></view><view class="invoice-action__arrow">›</view>
			</view>
		</view>
		<view class="invoice-notice"><view class="invoice-notice__title">开票说明</view>
			<view class="invoice-notice__item">1、通过网上支付平台(支付宝、微信支付)支付的充电订单费用,可用于开具发票。以代金券、优惠券或营销活动支付或冲抵的费用,不支持开具发票。</view>
			<view class="invoice-notice__item">2、您可在【我的】-【我的发票】中提交开票申请。</view>
			<view class="invoice-notice__item">3、电站运营商开具经主管税务机关批准的增值税电子普通发票。根据税务法律规定,如需要纸质发票的,客户可以自行打印增值税电子普通发票的PDF版式文件。增值税电子普通发票打印后,其法律效力、基本用途、基本使用规定等与税务机关监制的增值税普通发票相同。</view>
			<view class="invoice-notice__item">4、如购买方为企业的,除发票抬头填写全称外,还需提供准确的纳税人识别号或统一社会信用代码,以免无法正常报销。</view>
		</view>
		</view>
	</view>
</template>
<script>
export default { methods: { ApplyInvoice () { uni.navigateTo({ url: '/secondPackage/Invoice/ApplyInvoice' }); }, InvoiceRecor () { uni.navigateTo({ url: '/secondPackage/Invoice/InvoiceRecor' }); }, InvoiceTitle () { uni.navigateTo({ url: '/secondPackage/Invoice/InvoiceTitle' }); } } }
</script>
<style scoped lang="scss">
.invoice-home { padding: 24rpx 32rpx 56rpx; }.invoice-actions { display: flex; flex-direction: column; gap: 20rpx; }.invoice-action { min-height: 166rpx; display: flex; align-items: center; padding: 28rpx 30rpx; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.invoice-action__copy { min-width: 0; flex: 1; margin-left: 30rpx; }.invoice-action__name { color: var(--ec-text); font-size: 33rpx; font-weight: 600; }.invoice-action__desc { margin-top: 10rpx; color: var(--ec-text-secondary); font-size: 25rpx; }.invoice-action__arrow { color: var(--ec-text-tertiary); font-size: 54rpx; font-weight: 300; line-height: 1; }.invoice-icon { width: 80rpx; height: 88rpx; flex: 0 0 80rpx; transform: scale(1.5); transform-origin: left center; }.invoice-notice { margin-top: 56rpx; padding: 0 18rpx; }.invoice-notice__title { color: var(--ec-text); font-size: 30rpx; font-weight: 600; }.invoice-notice__item { margin-top: 20rpx; color: var(--ec-text-secondary); font-size: 23rpx; line-height: 39rpx; }
</style>
