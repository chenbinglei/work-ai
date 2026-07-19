<template>
	<view class="container">
		<sm-custom-head title="钱包提现" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<scroll-view class="wallet-scroll" scroll-y>
			<view class="card_li userInfo account-card">
				<view class="wallet-mark"><text class="iconfont icon-qianbao"></text></view>
				<view class="card_title">
					<view class="eyebrow">放电钱包</view>
					<view class="company-user twoShowText">{{ mchName }}</view>
					<view class="company-money-label">可用余额（元）</view>
					<view class="company-money">{{ balance | moneyTwoNum }}</view>
				</view>
			</view>

			<view class="card_li destination-card">
				<view class="field-label">提现至</view>
				<view class="userInfo destination-row">
					<view class="wechat-icon"><uni-icons type="weixin" size="20" color="#15B892"></uni-icons></view>
					<view class="card_title">微信钱包零钱</view>
				</view>
			</view>

			<view class="card_li amount-card">
				<view class="field-label">提现金额</view>
				<view class="userInfo amount-row">
					<text class="money-symbol">￥</text>
					<input class="amount-input" type="digit" v-model="wallet" placeholder="请输入金额">
					<text class="all-money" @click="allMoney">全部</text>
				</view>
				<view class="amount-tip">单笔最多可提现 200 元</view>
				<view class="warning" v-if="isBalance">输入金额大于可用余额</view>
			</view>

			<view class="card_Button">
				<button type="default" class="withdraw-button" @click="clickWithdrawalBut" :disabled="!Iswalletdisabled">提现</button>
			</view>
			<view class="wallet-tips">
				<view class="tips-title">提示</view>
				<view class="tips-content">
					<view>1、关联的运营商微信商户需开通【商家转账】【运营账户】功能，并确保运营账户中余额充足。</view>
					<view>2、单笔提现最大限额不超过200 元；</view>
					<view>3、单用户单日提现最大限额不超过2000 元；</view>
					<view>4、运营商单日转账最大额度不超过50000 元，单月转账最大额度 3000 万元。</view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
import { withdrawMoney } from '@/thirdPackage/Wallet/api/index.js'
export default {

	data () {
		return {
			wallet: '', // 提现金额
			disWalletId: "",//小程序放电钱包id
			balance: "",
			mchName: "",//商户名称

			Iswalletdisabled: true,
			isBalance: false, // 是否余额不足,
			mchId: "",//商户id

		}
	},
	watch: {
		wallet: function (val) {
			const value = parseFloat(val);
			if (!isNaN(value)) {
				// 如果大于 200，设置为 200
				if (value > 200) {
					this.wallet = 200;
					uni.showToast({
						title: '最多可提现200元',
						icon: 'none'
					});
				} else if (value > 0 && value <= this.balance) {
					this.Iswalletdisabled = true;
					this.isBalance = false;
				} else {
					this.Iswalletdisabled = false;
					this.isBalance = true;
				}
			} else {
				this.Iswalletdisabled = false;
				this.isBalance = true;
			}
		}
	},
	onLoad (options) {
		this.disWalletId = options.disWalletId;
		this.balance = options.money;
		this.mchName = options.mchName;
		this.mchId = options.mchId;


	},

	methods: {

		allMoney () {
			this.wallet = this.balance > 200 ? 200 : this.balance;
		},
		clickWithdrawalBut () {

			// uni.navigateTo({
			// 	url: '/thirdPackage/Wallet/walletSuccess'
			// });

			if (wx.canIUse('requestMerchantTransfer')) {
				let data = { disWalletId: this.disWalletId, money: this.wallet };
				console.log(data, this.mchId);
				withdrawMoney(data).then(res => {
					if (res.success === true) {
						console.log("请求成功!", res.data);
						wx.requestMerchantTransfer({
							mchId: this.mchId, // 商户号
							appId: wx.getAccountInfoSync().miniProgram.appId, // 小程序AppID
							package: res.data.packageInfo,
							// nonceStr: '随机字符串',
							// signType: 'MD5', // 签名类型
							// paySign: '签名', // 签名
							success: (res) => {
								console.log('请求成功:', res);
								if (res.result === 'success') {
									console.log('支付成功');
									uni.navigateTo({
										url: `/thirdPackage/Wallet/walletSuccess?money=${this.wallet}`
									});
								}
							},
							fail: (err) => {
								console.error('请求失败:', err);
								wx.showToast({
									title: '转账失败',
								});
							},
						});
					}

				})
				console.log('支持发起转账', wx.getAccountInfoSync().miniProgram.appId);

			} else {
				wx.showModal({
					content: '你的微信版本过低，请更新至最新版本。',
					showCancel: false,
				});
			}
		}
	},
	name: "Withdraw"
};
</script>

<style scoped lang="scss">
.container {
	overflow: hidden;
	background: #F4F8FC;

	.wallet-scroll { flex: 1; min-height: 0; padding: 24rpx 32rpx calc(44rpx + env(safe-area-inset-bottom)); box-sizing: border-box; }
	.warning { margin-top: 10rpx; color: #E87827; font-size: 24rpx; }
	.iconfont { color: #1E5EFF; font-size: 42rpx; }

	.card_li {
		width: 100%; padding: 28rpx; box-sizing: border-box; background-color: #fff; border-radius: 28rpx;
		font-size: 26rpx; color: #17233A; margin-bottom: 20rpx; box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06);
		.card_title { margin-left: 22rpx; }
		.company-user { max-width: 480rpx; color: #17233A; font-weight: 600; font-size: 32rpx; }
		.company-money { color: #1E5EFF; font-weight: 650; font-size: 48rpx; margin-top: 4rpx; }
	}

	.userInfo { display: flex; align-items: center; justify-content: flex-start; }
	.card_Button { width: 100%; margin: 32rpx auto 36rpx; }
	.withdraw-button {
		height: 94rpx; line-height: 94rpx; border-radius: 20rpx; background: linear-gradient(90deg, #1E5EFF, #277BFF);
		color: #fff; font-size: 32rpx; font-weight: 600; box-shadow: 0 12rpx 24rpx rgba(30, 94, 255, 0.2);
		&[disabled] { background: #B9C8E8; box-shadow: none; color: rgba(255, 255, 255, 0.88); }
	}

	.wallet-tips {
		width: 100%; padding: 24rpx 28rpx; border-radius: 24rpx; background: #EEF5FF; font-size: 23rpx;
		color: #7A8AA2; line-height: 38rpx; box-sizing: border-box;
		.tips-title { font-size: 28rpx; font-weight: 600; color: #52627A; }
		.tips-content { margin-top: 14rpx; }
	}

	.account-card { min-height: 176rpx; background: linear-gradient(135deg, #FFFFFF, #EDF7F8); }
	.wallet-mark { width: 82rpx; height: 82rpx; margin-right: 22rpx; border-radius: 26rpx; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #E8F0FF, #E4F8F3); }
	.eyebrow, .company-money-label { font-size: 22rpx; color: #8594AA; }
	.eyebrow { margin-bottom: 6rpx; }
	.company-money-label { margin-top: 14rpx; }
	.field-label { font-size: 28rpx; font-weight: 600; color: #17233A; }
	.destination-row { margin-top: 22rpx; }
	.wechat-icon { width: 52rpx; height: 52rpx; display: flex; align-items: center; justify-content: center; border-radius: 16rpx; background: #E4F8F3; }
	.destination-card .card_title { font-size: 28rpx; font-weight: 500; }
	.amount-row { margin-top: 24rpx; padding-bottom: 18rpx; border-bottom: 1rpx solid #E5ECF5; }
	.money-symbol { margin-right: 12rpx; font-size: 44rpx; font-weight: 600; color: #17233A; }
	.amount-input { flex: 1; min-width: 0; font-size: 34rpx; font-weight: 500; color: #17233A; }
	.all-money { margin-left: 14rpx; font-size: 28rpx; font-weight: 600; color: #1E5EFF; }
	.amount-tip { margin-top: 14rpx; font-size: 22rpx; color: #8594AA; }
}
</style>
