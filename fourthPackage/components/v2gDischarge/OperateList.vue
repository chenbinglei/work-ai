<template>
	<view class="operateList">
		<view class="content_body">
			<view class="card_li" v-for="(item,index) in iconList" :key="index" @click="goToPage(item)">
				<view :class="['icon-wrap', index === 0 ? 'icon-scan' : 'icon-order']"><view :class="['iconfont', item.icon]"></view></view>
				<view class="content-text"><view class="text">{{ item.name }}</view><view class="description">{{ item.description }}</view></view>
				<text class="arrow">›</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "OperateList",
		data(){
			return{
				iconList: [{
						name: "扫码放电",
						description: "扫描放电桩二维码",
						icon: "icon-saoma",
						pageName: "/fourthPackage/pages/scanCode?startMode=2"
					},
					{
						name: "放电订单",
						description: "查看放电历史订单",
						icon: "icon-chargeAndDisRecord",
						pageName: "/secondPackage/orderManagement/orderlist?orderType=2"
					}
				]
			}
		},
		methods:{
			goToPage(item) {
				uni.navigateTo({ url: item.pageName });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.operateList {
		padding: 16rpx 32rpx 0;
		box-sizing: border-box;

		.content_body {
			display: flex;
			flex-wrap: wrap;
			border-radius: 28rpx;
			box-sizing: border-box;
			background-color: #FFFFFF;
			padding: 0 28rpx;
			box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06);
			
			.card_li {
				width: 100%;
				height: 132rpx;
				position: relative;
				display: flex;
				flex-direction: row;
				align-items: center;
			
				&:first-child { border-bottom: 1rpx solid #E7EEF8; }

				.icon-wrap {
					width: 86rpx;
					height: 86rpx;
					border-radius: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-right: 22rpx;
				}

				.icon-scan { background: #E8F0FF; }
				.icon-order { background: #E4F8F3; }

				.iconfont {
					color: #1E5EFF;
					font-size: 50rpx;
				}

				.icon-order .iconfont { color: #15B892; }
			
				.content-text { flex: 1; min-width: 0; }

				.text {
					font-size: 30rpx;
					font-weight: 600;
					color: #17233A;
				}

				.description { margin-top: 6rpx; font-size: 24rpx; color: #8594AA; }
				.arrow { color: #9AA9BC; font-size: 50rpx; font-weight: 300; line-height: 1; }
			}
		}
	}
</style>
