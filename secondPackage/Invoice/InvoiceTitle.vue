<template>
	<view class="container">
		<sm-custom-head title="开票抬头" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="title-page">
		<view v-if="cardList.length > 0" class="title-list">
			<view class="title-card" v-for="(item, index) in cardList" :key="index" @click="isInvoiceType ? handleClick(item) : null">
				<view class="title-card__main"><view class="title-card__head"><view v-if="item.isDefault == '1'" class="default-tag">默认</view><view class="title-card__name twoShowText">{{ item.invoiceTitle }}</view></view><view class="title-card__tax">{{ item.taxNumber }}</view></view>
				<view class="title-card__edit iconfont icon-bianji" @click.stop="clickEditIcon(item)"></view>
			</view>
		</view>
		<view class="null_data flex-jc-ai-center title-empty" v-else><sm-null-data></sm-null-data></view>
		<view class="footer-spacer"></view>
		<view class="title-footer"><view class="title-footer__button" @click="clickSettingBut()"><text class="title-footer__plus">＋</text>添加发票抬头</view></view>
		</view>
	</view>
</template>

<script>
import { findInvoiceTitleList } from "@/secondPackage/api/index.js"
export default {
	data () { return { cardList: [], isInvoiceType: "" } },
	onLoad (options) { this.getfindInvoiceTitleList(); this.isInvoiceType = options.invoiceType },
	onShow () { uni.$on('refreshData', () => { this.getfindInvoiceTitleList(); }); },
	methods: {
		clickSettingBut () { uni.navigateTo({ url: '/secondPackage/Invoice/AddInvoiceTitle' }) },
		handleClick (item) { uni.$emit('selectedItem', item); uni.navigateBack(); },
		clickEditIcon (item) { uni.navigateTo({ url: `/secondPackage/Invoice/AddInvoiceTitle?list=${encodeURIComponent(JSON.stringify(item))}` }) },
		getfindInvoiceTitleList () { findInvoiceTitleList().then(res => { this.cardList = res.data }) }
	}
}
</script>

<style lang="scss" scoped>
.title-page { padding: 24rpx 32rpx 0; }.title-card { display: flex; align-items: center; min-height: 138rpx; margin-bottom: 20rpx; padding: 26rpx 28rpx; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.title-card__main { min-width: 0; flex: 1; }.title-card__head { display: flex; align-items: center; }.default-tag { flex: 0 0 auto; margin-right: 12rpx; padding: 4rpx 12rpx; border-radius: 99rpx; color: var(--ec-primary); background: var(--ec-primary-soft); font-size: 21rpx; }.title-card__name { min-width: 0; color: var(--ec-text); font-size: 30rpx; font-weight: 600; }.title-card__tax { margin-top: 11rpx; color: var(--ec-text-secondary); font-size: 23rpx; }.title-card__edit { flex: 0 0 54rpx; color: var(--ec-primary); font-size: 42rpx; text-align: right; }.title-empty { flex: 1; display: flex; align-items: center; justify-content: center; }.footer-spacer { height: calc(132rpx + constant(safe-area-inset-bottom)); height: calc(132rpx + env(safe-area-inset-bottom)); }.title-footer { position: fixed; z-index: 10; bottom: 0; left: 0; right: 0; padding: 16rpx 32rpx calc(16rpx + constant(safe-area-inset-bottom)); padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); box-shadow: 0 -8rpx 24rpx rgba(23,35,58,.06); }.title-footer__button { height: 88rpx; display: flex; align-items: center; justify-content: center; border-radius: 18rpx; color: #fff; background: var(--ec-primary); font-size: 30rpx; font-weight: 600; }.title-footer__plus { margin-right: 8rpx; font-size: 36rpx; font-weight: 400; }
</style>
