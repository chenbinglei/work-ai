<template>
	<view class="orderListCard" @click="clickOrderCard">
		<view class="order_li_title">
			<view class="order_li_title_left">
				<text class="text twoShowText">{{ orderInfo.siteName | moreData }}</text>
				<text class="order_title_arrow">›</text>
			</view>
			<view class="order_li_title_right" :class="'order-status--' + orderInfo.orderStatus">
				<text>{{ orderStatusText }}</text>
			</view>
		</view>

		<view class="order_number">
			<text class="order_number_value twoShowText">{{ orderInfo.orderNum | moreData }}</text>
			<view class="copy_order" @click.stop="clickCopyBut">复制</view>
		</view>

		<view class="order_overview">
			<view class="amount_block">
				<text class="amount_label">{{ orderInfo.orderStatus == 6 ? '预付金额' : '订单金额' }}</text>
				<view class="amount_value">¥{{ (orderInfo.orderStatus == 6 ? orderInfo.prepayMoney : orderInfo.totalCost) | moneyTwoNum }}</view>
			</view>
			<view class="order_time">
				<text>{{ orderInfo.orderStatus == 6 ? '预约时间' : '开始时间' }}</text>
				<text>{{ (orderInfo.orderStatus == 6 ? orderInfo.clockingTime : orderInfo.startTime) | moreData }}</text>
			</view>
		</view>

		<view class="order_metrics" v-if="orderInfo.orderStatus == 1 || orderInfo.orderStatus == 2">
			<view class="metric_item"><text>订单时长</text><text>{{ orderInfo.chargeDuration | moreData }}</text></view>
			<view class="metric_item"><text>{{ '充电电量' | textValue(orderInfo.chargeMode) }}</text><text>{{ orderInfo.totalQt | moreData }}度</text></view>
		</view>
		<view class="order_li_bottom">
			<view class="text" v-if="!orderInfo.orderStatus">订单未进行</view>
			<view class="button" v-if="orderInfo.orderStatus == 1" :class="orderInfo.chargeMode == 1 ? 'charge' : 'disCharge'" @click.stop="clickStopPile(1)">
				{{ '停止充电' | textValue(orderInfo.chargeMode) }}
			</view>
			<view class="text order_result" v-if="orderInfo.orderStatus == 2">
				<text>{{ orderInfo.endTime | moreData }}</text>
				<text v-if="orderInfo.stopDetailReason">{{ orderInfo.stopDetailReason | moreData }}</text>
			</view>
			<view class="text" v-if="orderInfo.orderStatus == 3">充电桩启动失败</view>
			<view class="text" v-if="orderInfo.orderStatus == 4">订单挂起，可联系客服处理</view>
			<view class="text" v-if="orderInfo.orderStatus == 5">订单已关闭</view>
			<view class="button subscribe" v-if="orderInfo.orderStatus == 6" @click.stop="clickStopPile(2)">取消预约</view>
			<view class="text" v-if="orderInfo.orderStatus == 8">{{ orderInfo.endTime | moreData }} 取消预约，结算完成</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "OrderListCard",
		props: {
			orderInfo: { type: Object, default: () => ({}) }
		},
		computed: {
			orderStatusText() {
				const statusMap = { 1: '进行中', 2: '已完成', 3: '启动失败', 4: '订单挂起', 5: '已取消', 6: '已预约', 8: '已取消' };
				return statusMap[this.orderInfo.orderStatus] || '订单未进行';
			}
		},
		methods: {
			clickOrderCard() {
				if (this.orderInfo.orderStatus == 2) {
					uni.navigateTo({ url: `/firstPackage/orderManagement/orderDetails?orderNum=${this.orderInfo.orderNum}` });
				}
			},
			clickCopyBut() {
				uni.setClipboardData({ data: this.orderInfo.orderNum, success: function() { console.log('success'); } });
			},
			clickStopPile(operationType) {
				let chargeText = this.orderInfo.chargeMode === 2 ? "放电" : "充电";
				uni.showModal({
					title: '提示',
					content: `确定取消${operationType == 2 ? '预约' : chargeText}吗？`,
					success: (res) => {
						if (res.confirm) {
							let data = { gunCode: this.orderInfo.gunCode, pileCode: this.orderInfo.pileCode, orderNum: String(this.orderInfo.orderNum), operationType };
							uni.navigateTo({ url: `/secondPackage/orderManagement/orderSettlement?data=${encodeURIComponent(JSON.stringify(data))}` });
						}
					}
				});
			}
		}
	}
</script>

<style scoped lang="scss">
.orderListCard {
	margin-bottom: 22rpx;
	padding: 28rpx;
	border-radius: 24rpx;
	box-sizing: border-box;
	background: var(--ec-surface);
	box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055);
}
.order_li_title { display: flex; align-items: center; justify-content: space-between; padding-bottom: 24rpx; }
.order_li_title_left { min-width: 0; flex: 1; display: flex; align-items: center; }
.order_li_title_left .text { min-width: 0; color: var(--ec-text); font-size: 32rpx; font-weight: 600; -webkit-line-clamp: 1; }
.order_title_arrow { margin-left: 10rpx; color: var(--ec-text-tertiary); font-size: 34rpx; }
.order_li_title_right { flex: 0 0 auto; margin-left: 16rpx; padding: 6rpx 16rpx; border-radius: 99rpx; font-size: 22rpx; }
.order-status--1 { color: #0FAD8A; background: var(--ec-energy-soft); }
.order-status--2 { color: var(--ec-primary); background: var(--ec-primary-soft); }
.order-status--3, .order-status--4 { color: var(--ec-danger); background: #FFF0F0; }
.order-status--5, .order-status--6, .order-status--8 { color: var(--ec-text-secondary); background: #EEF2F7; }
.order_overview { display: flex; align-items: flex-end; justify-content: space-between; padding: 22rpx 24rpx; border-radius: 18rpx; background: linear-gradient(110deg, #F6F9FF, #EEF5FF); }
.amount_block { display: flex; flex-direction: column; }
.amount_label, .order_time > text:first-child { color: var(--ec-text-secondary); font-size: 22rpx; }
.amount_value { margin-top: 8rpx; color: var(--ec-primary); font-size: 40rpx; font-weight: 700; line-height: 1; }
.order_time { display: flex; flex-direction: column; align-items: flex-end; max-width: 56%; }
.order_time > text:last-child { margin-top: 9rpx; color: var(--ec-text); font-size: 23rpx; white-space: nowrap; }
.order_metrics { display: flex; margin-top: 22rpx; padding: 0 4rpx; }
.metric_item { flex: 1; display: flex; flex-direction: column; }
.metric_item + .metric_item { padding-left: 28rpx; border-left: 1rpx solid var(--ec-border); }
.metric_item > text:first-child { color: var(--ec-text-secondary); font-size: 22rpx; }
.metric_item > text:last-child { margin-top: 8rpx; color: var(--ec-text); font-size: 26rpx; font-weight: 600; }
.order_number { display: flex; align-items: center; min-width: 0; margin-bottom: 20rpx; padding-top: 18rpx; border-top: 1rpx solid var(--ec-border); }
.order_number_value { min-width: 0; flex: 1; color: var(--ec-text); font-size: 28rpx; font-weight: 500; line-height: 42rpx; -webkit-line-clamp: 1; }
.copy_order { flex: 0 0 auto; min-width: 76rpx; height: 42rpx; margin-left: 16rpx; border: 1rpx solid var(--ec-primary); border-radius: 99rpx; color: var(--ec-primary); font-size: 21rpx; text-align: center; line-height: 40rpx; }
.order_li_bottom { display: flex; align-items: center; justify-content: flex-end; min-height: 30rpx; padding-top: 20rpx; }
.order_li_bottom .text { color: var(--ec-text-secondary); font-size: 22rpx; }
.order_li_bottom .order_result { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.55; }
.order_li_bottom .order_result > text:first-child { color: var(--ec-text); font-size: 23rpx; }
.order_li_bottom .button { min-width: 142rpx; height: 62rpx; margin-left: 16rpx; border-radius: 99rpx; font-size: 22rpx; text-align: center; line-height: 58rpx; }
.disCharge { border: 2rpx solid var(--ec-energy); color: #0FAD8A; }
.charge { border: 2rpx solid var(--ec-primary); color: var(--ec-primary); }
.subscribe { border: 2rpx solid #199D7C; color: #199D7C; }
</style>
