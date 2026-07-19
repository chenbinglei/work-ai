<template>
	<view class="container">
		<sm-custom-head title="V2G" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<scroll-view class="v2g-content" scroll-y>
			<view class="content_body_top wallet-section-title">
				<view class="line"></view>
				<view class="text">放电钱包</view>
			</view>
			<discharge-wallet ref="dischargeWalletRef"></discharge-wallet>
			<view class="content_operate">
				<view class="content_body_top operate">
					<view class="line"></view>
					<view class="text">常用功能</view>
				</view>
				<operate-list ref="operateListRef"></operate-list>
			</view>

			<!-- 实时监控 -->
			<view class="content_body">
				<view class="content_body_top">
					<view class="line"></view>
					<view class="text">实时监控</view>
				</view>
				<view class="content_list">
					<ongoing-orders ref="ongoingOrdersRef" :startMode="2" emptyTitle="暂无进行中放电订单" emptyIcon="icon-shujutongji"></ongoing-orders>
				</view>
			</view>
		</scroll-view>

	</view>
</template>

<script>
import OngoingOrders from "@/pages/charging/components/OngoingOrders.vue";
import OperateList from "@/fourthPackage/components/v2gDischarge/OperateList.vue";
import DischargeWallet from "@/fourthPackage/components/v2gDischarge/DischargeWallet.vue";

export default {
	name: "v2gDischarge",
	components: { OngoingOrders, DischargeWallet, OperateList },
	onShow () {
		this.$refs.ongoingOrdersRef.connectSocketInit();
		this.$refs.dischargeWalletRef.queryAppMemberBagAccountList();
	},
	onHide () {
		this.$refs.ongoingOrdersRef.closeWebSocket();
	},
	data () {
		return {

		}
	},
	methods: {

	},
	beforeDestroy () {
		console.log("页面销毁前！！！");
		this.$refs.ongoingOrdersRef.closeWebSocket();
	},
}
</script>

<style scoped lang="scss">
.operate {
	padding: 30rpx 32rpx 0;
	margin-bottom: 0rpx !important;
}

.wallet-section-title { padding: 30rpx 32rpx 0; }

.container {
	overflow: hidden;
}

.v2g-content {
	flex: 1;
	min-height: 0;
	background: #F4F8FC;
}

.content_body {
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	min-height: 520rpx;
	padding: 30rpx 32rpx calc(44rpx + env(safe-area-inset-bottom));

	.content_list {
		flex: 1;
		height: 2rpx;
	}
}

.content_body_top {
	display: flex;
	align-items: center;
	margin-bottom: 16rpx;

	.line {
		width: 7rpx;
		height: 28rpx;
		margin-right: 12rpx;
		border-radius: 8rpx;
		background: linear-gradient(180deg, #1E5EFF 0%, #15CFA6 100%);
	}

	.text {
		font-weight: 600;
		font-size: 30rpx;
		color: #17233A;
	}
}

.content_list ::v-deep .ongoingOrders {
	min-height: 410rpx;
	height: auto;
	padding-bottom: 0;
	overflow: visible;
}

.content_list ::v-deep .null_data {
	min-height: 368rpx;
	height: auto;
	padding: 18rpx 0 28rpx;
	box-sizing: border-box;
	border-radius: 28rpx;
	background: #FFFFFF;
	box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06);
}

.content_list ::v-deep .null_data .button {
	margin-top: 24rpx;
	transform: translateY(20rpx);
	padding: 18rpx 34rpx;
	border: 1rpx solid rgba(30, 94, 255, 0.2);
	border-radius: 18rpx;
	color: #1E5EFF;
	font-size: 28rpx;
	font-weight: 600;
	box-shadow: none;
}
</style>
