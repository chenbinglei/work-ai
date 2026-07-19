<template>
	<view class="container">
		<sm-custom-head title="申请开票" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="invoice-select">
		<view class="month-bar" @click="clickSettingBut()">
			<view><view class="month-bar__label">开票月份</view><view class="month-bar__value">{{ date }}</view></view>
			<view :class="['month-bar__arrow', deteTimeVisible ? 'month-bar__arrow--up' : '']">⌄</view>
		</view>
		<view v-if="cardList.length > 0" class="card-list">
			<view class="order-card" v-for="(item, index) in cardList" :key="index" @click="toggleItem(item)">
				<view class="order-card__head">
					<checkbox :value="item.id" :checked="selectedItems.includes(item)" class="order-checkbox" />
					<view class="order-card__site twoShowText">{{ item.siteName }}</view>
					<view class="order-card__amount">￥{{ item.actualTotalCost | moneyTwoNum }}</view>
				</view>
				<view class="order-card__grid">
					<view><text>订单编号</text><view>{{ item.orderNum }}</view></view>
					<view><text>充电电量</text><view>{{ item.chargeQt }}度</view></view>
					<view class="order-card__time"><text>订单推送时间</text><view>{{ item.startTime }}</view></view>
				</view>
			</view>
		</view>
		<view class="null_data flex-jc-ai-center card-lists" v-else><sm-null-data></sm-null-data></view>
		<view class="footer-spacer"></view>
		<view class="invoice-footer">
			<view class="invoice-footer__check" @click="toggleAll"><checkbox :value="isAllSelected" :checked="isAllSelected" /><text>全选</text></view>
			<view class="invoice-footer__total"><text>合计</text><view>￥{{ totalAmount | moneyTwoNum }}</view></view>
			<view class="invoice-footer__button" @click="nextStep()">下一步</view>
		</view>
		<sm-time-selector ref="timeSelectorRef" showType="yearAndMonth" @btnConfirm="btnConfirm"></sm-time-selector>
		</view>
	</view>
</template>

<script>
import { findOrderAppShowList } from "@/secondPackage/api/index.js"
export default {
	data () { return { deteTimeVisible: false, date: '', cardList: [], selectedItems: [], isAllSelected: false, totalAmount: 0 } },
	onShow () { uni.$on('refreshData', () => { this.queryOrderAppShowList() }); },
	onLoad () { const now = new Date(); this.date = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}`; this.queryOrderAppShowList() },
	methods: {
		queryOrderAppShowList () { findOrderAppShowList({ queryDate: this.date }).then(res => { this.cardList = res.data }) },
		nextStep () { if (this.selectedItems.length == 0) { uni.showToast({ icon: 'none', duration: 2500, title: '请选择开票项目' }); } else { uni.navigateTo({ url: `/secondPackage/Invoice/saveApply?invoiceType=${encodeURIComponent(JSON.stringify(this.selectedItems))}` }) } },
		toggleItem (val) { const index = this.selectedItems.indexOf(val); index === -1 ? this.selectedItems.push(val) : this.selectedItems.splice(index, 1); this.totalAmount = this.selectedItems.reduce((sum, item) => sum + (parseFloat(item.actualTotalCost) || 0), 0); this.isAllSelected = this.selectedItems.length === this.cardList.length; },
		toggleAll () { this.selectedItems = this.isAllSelected ? [] : this.cardList.map(item => item); this.totalAmount = this.selectedItems.reduce((sum, item) => sum + (parseFloat(item.actualTotalCost) || 0), 0); this.isAllSelected = !this.isAllSelected; },
		clickSettingBut () { this.deteTimeVisible = !this.deteTimeVisible; this.$refs.timeSelectorRef.openSelect(); },
		btnConfirm (timer) { const date = new Date(timer); this.date = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; this.deteTimeVisible = false; this.queryOrderAppShowList(); }
	}
}
</script>

<style scoped lang="scss">
.invoice-select { padding: 24rpx 32rpx 0; }.month-bar { display: flex; align-items: center; justify-content: space-between; padding: 24rpx 28rpx; border-radius: 24rpx; color: var(--ec-text); background: var(--ec-surface); box-shadow: 0 10rpx 24rpx rgba(23,35,58,.05); }.month-bar__label { color: var(--ec-text-secondary); font-size: 22rpx; }.month-bar__value { margin-top: 4rpx; font-size: 32rpx; font-weight: 600; }.month-bar__arrow { color: var(--ec-primary); font-size: 38rpx; transition: .2s; }.month-bar__arrow--up { transform: rotate(180deg); }
.card-list { padding-bottom: 8rpx; }.order-card { margin-top: 22rpx; padding: 26rpx; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.order-card__head { display: flex; align-items: flex-start; }.order-checkbox { flex: 0 0 auto; margin: 3rpx 16rpx 0 0; transform: scale(.82); transform-origin: left top; }.order-card__site { min-width: 0; flex: 1; color: var(--ec-text); font-size: 30rpx; font-weight: 600; line-height: 40rpx; }.order-card__amount { margin-left: 14rpx; color: var(--ec-primary); font-size: 30rpx; font-weight: 600; white-space: nowrap; }.order-card__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18rpx 24rpx; margin: 24rpx 0 0 48rpx; padding-top: 20rpx; border-top: 1rpx solid var(--ec-border); color: var(--ec-text); font-size: 23rpx; }.order-card__grid text { display: block; margin-bottom: 6rpx; color: var(--ec-text-tertiary); font-size: 21rpx; }.order-card__time { grid-column: 1 / -1; }
.card-lists { flex: 1; display: flex; justify-content: center; align-items: center; }.footer-spacer { height: calc(142rpx + constant(safe-area-inset-bottom)); height: calc(142rpx + env(safe-area-inset-bottom)); }.invoice-footer { position: fixed; z-index: 20; right: 0; bottom: 0; left: 0; display: flex; align-items: center; height: calc(126rpx + constant(safe-area-inset-bottom)); height: calc(126rpx + env(safe-area-inset-bottom)); padding: 16rpx 32rpx calc(16rpx + constant(safe-area-inset-bottom)); padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); box-shadow: 0 -8rpx 24rpx rgba(23,35,58,.06); }.invoice-footer__check { display: flex; align-items: center; color: var(--ec-text-secondary); font-size: 24rpx; }.invoice-footer__check checkbox { transform: scale(.8); }.invoice-footer__total { min-width: 0; flex: 1; margin-left: 22rpx; text-align: right; color: var(--ec-text-secondary); font-size: 21rpx; }.invoice-footer__total view { margin-top: 2rpx; color: var(--ec-primary); font-size: 32rpx; font-weight: 700; }.invoice-footer__button { min-width: 174rpx; margin-left: 20rpx; padding: 24rpx 28rpx; border-radius: 18rpx; color: #fff; background: var(--ec-primary); box-shadow: 0 10rpx 20rpx rgba(30,94,255,.22); font-size: 29rpx; font-weight: 600; text-align: center; }
</style>
