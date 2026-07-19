<template>
	<view class="container">
		<sm-custom-head title="开票记录" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="invoice-records">
		<view v-if="cardList.length > 0" class="record-list">
			<view class="record-card" v-for="(item, index) in cardList" :key="index" @click="clickDetailBut(item)">
				<view class="record-card__top"><view class="record-card__amount">￥{{ item.invoiceAmount | moneyTwoNum }}</view><view class="record-status" :class="'record-status--' + item.invoiceStatus">{{ item.invoiceStatus == 1 ? '待开票' : item.invoiceStatus == 2 ? '开票中' : item.invoiceStatus == 3 ? '已开票' : '已撤销' }}</view></view>
				<view class="record-card__title twoShowText">{{ item.invoiceTitle }}</view>
				<view class="record-card__time">申请时间 {{ item.createTime }}</view>
				<view class="record-card__bottom"><text>查看详情</text><text class="record-card__arrow">›</text></view>
			</view>
		</view>
		<view class="null_data flex-jc-ai-center record-empty" v-else><sm-null-data></sm-null-data></view>
		</view>
	</view>
</template>

<script>
import { findInvoiceRecordList } from "@/secondPackage/api/index.js"
export default {
	data () { return { cardList: [] } },
	onShow () { uni.$on('refreshData', () => { this.getfindInvoiceRecordList() }); },
	onLoad () { this.getfindInvoiceRecordList() },
	methods: { getfindInvoiceRecordList () { findInvoiceRecordList().then(res => { this.cardList = res.data }) }, clickDetailBut (item) { uni.navigateTo({ url: `/secondPackage/Invoice/checkDetails?id=${item.id}` }); } }
}
</script>

<style lang="scss" scoped>
.invoice-records { padding: 24rpx 32rpx 48rpx; }.record-card { margin-bottom: 20rpx; padding: 28rpx; border-radius: 24rpx; background: var(--ec-surface); box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }.record-card__top { display: flex; align-items: center; justify-content: space-between; }.record-card__amount { color: var(--ec-text); font-size: 38rpx; font-weight: 700; }.record-status { padding: 5rpx 14rpx; border-radius: 99rpx; font-size: 22rpx; }.record-status--1 { color: #B66B00; background: #FFF4DE; }.record-status--2 { color: var(--ec-primary); background: var(--ec-primary-soft); }.record-status--3 { color: #0FAD8A; background: var(--ec-energy-soft); }.record-status--4 { color: var(--ec-text-secondary); background: #EEF2F7; }.record-card__title { margin-top: 22rpx; color: var(--ec-text); font-size: 29rpx; font-weight: 600; }.record-card__time { margin-top: 10rpx; color: var(--ec-text-secondary); font-size: 22rpx; }.record-card__bottom { display: flex; align-items: center; justify-content: flex-end; margin-top: 22rpx; padding-top: 18rpx; border-top: 1rpx solid var(--ec-border); color: var(--ec-primary); font-size: 24rpx; }.record-card__arrow { margin-left: 8rpx; font-size: 34rpx; line-height: 24rpx; }.record-empty { flex: 1; display: flex; align-items: center; justify-content: center; }
</style>
