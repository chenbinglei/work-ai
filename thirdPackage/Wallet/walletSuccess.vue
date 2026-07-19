<template>
	<view class="container">
		<sm-custom-head title="提现成功" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="card_li">
			<view class="walletStauts">
				提现成功
			</view>
			<view class="walletMoney">
				￥ {{ balance | moneyTwoNum }}

			</view>
			<view class="walletTip">
				可在“我的-V2G-交易明细”查看明细
			</view>
		</view>
		<view class="card_Button">
			<!-- 可在这里添加按钮点击事件 -->
			<button type="default" class='btn-disabled' @click="backMessage">
				返回
			</button>
		</view>
	</view>
</template>

<script>
export default {

	data () {
		return {
			balance:"",
		}
	},
		onLoad (options) {
		this.balance = options.money;


	},
	methods: {
		backMessage () {
			uni.navigateBack(
				{ delta: 2 }
			);
		},
	},
	name: "WalletSuccess"
};
</script>

<style scoped lang="scss">
.container {
	box-sizing: border-box;
	text-align: center;

	.card_li {
		width: 100%;
		padding: 24rpx 32rpx;
		box-sizing: border-box;
		background-color: #fff;
		font-size: 24rpx;
		height: 35%;
		color: rgba(0, 0, 0, 0.8);
	}

	.walletStauts {
		font-size: 32rpx;
		margin-top: 10%;
		color: #000000;
		font-weight: 500;

	}

	.walletMoney {
		margin-top: 7%;
		font-size: 64rpx;
		font-weight: 550;
		color: #000000;
		font-family: "PingFang SC";
	}

	.walletTip {
		margin-top: 8%;
		font-size: 24rpx;
	}

	.card_Button {
		width: 96%;
		margin: 15% auto;
	}

	.btn-disabled {
		background-color: #929292;
		color: #FFFFFF;
		border-radius: 0;
	}

}
</style>
