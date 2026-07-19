<template>
	<view class="dischargeWallet">
		<template v-if="walletList && walletList.length">
			<swiper class="content_body" circular :autoplay="autoplay" :indicator-dots="walletList.length > 1"
				:indicator-color="indicatorColor" :indicator-active-color="indicatorActiveColor">
				<swiper-item v-for="(item, index) in walletList" :key="index">
					<view class="content_li">
						<view class="content_top">
							<view class="content_top_right">
								<text class="active_index">{{ index + 1 }}</text>
								<text class="text">/</text>
								<text class="assemble">{{ walletList.length }}</text>
							</view>
						</view>
						<view class="content_center">
							<view class="wallet-row merchant-row"><text class="row-label">商户名称</text><text class="row-value twoShowText">{{ item.mchName | numberNull }}</text></view>
							<view class="wallet-row"><text class="row-label">可用余额（元）</text><text class="row-value balance-value">{{ item.balance | moneyTwoNum }}</text></view>
							<view class="wallet-row"><text class="row-label">冻结余额（元）</text><text class="row-value freeze-value">{{ item.freezeBalance | moneyTwoNum }}</text></view>
						</view>
						<view class="content_bottom">
							<view class="content_flex transaction-action" @click="clickDetailBut(item)"><image class="action-icon" src="/static/image/v2g-transaction-detail-icon-v2.png" mode="aspectFit"></image><text>交易明细</text></view>
							<view class="content_flex withdraw-action" @click="clickWithdrawalBut(item)"><image class="action-icon" src="/static/image/v2g-balance-withdraw-icon-v2.png" mode="aspectFit"></image><text>余额提现</text></view>

						</view>
					</view>
				</swiper-item>
			</swiper>
		</template>
		<template v-else>
			<view class="content_body">
				<sm-null-data title="暂无放电钱包"></sm-null-data>
			</view>
		</template>

		<sm-popup ref="smPopupRef" :footerVisible="false" title="可使用场站">
			<template v-slot:content>
				<view class="content_list">
					<view class="content_li" v-for="(item, index) in siteNameList" :key="index">
						<text class="siteName twoShowText">{{ item }}</text>
					</view>
				</view>
			</template>
		</sm-popup>
	</view>
</template>

<script>
import { findAppletDisWalletListById } from "@/fourthPackage/api/index.js"

export default {
	name: "DischargeWallet",
	options: { styleIsolation: 'shared' }, //解决 ::v-deep 样式穿透不生效**
	data () {
		return {
			walletList: [
				// {
				// 	balance: 1000,
				// 	accountId: 1,
				// 	mchName: "测试放电钱包"

				// }
			],
			siteNameList: [],
			autoplay: false, //是否自动切换
			indicatorDots: false, //是否显示面板指示点
			indicatorColor: "rgba(0,0,0,0.46)", //指示点颜色
			indicatorActiveColor: "#1F74E2", //当前选中的指示点颜色
		}
	},
	methods: {
		// 查询会员放电钱包账户列表
		queryAppMemberBagAccountList () {
			findAppletDisWalletListById({}).then(res => {
				let list = res.data ? res.data : [];
				this.walletList = JSON.parse(JSON.stringify(list));
			})
		},
		clickDetailBut (item) {
			uni.navigateTo({
				url: `/fourthPackage/pages/transactionDetails?accountId=${item.id}&&mchName=${item.mchName}`

			});
		},
		clickWithdrawalBut (item) {
			console.log(item,'item')
			uni.navigateTo({
				url: `/thirdPackage/Wallet/walletMoney?disWalletId=${item.id}&&money=${item.balance}&&mchName=${item.mchName}&&mchId=${item.mchId}`

			});
			// uni.showToast({
			// 	icon: "none",
			// 	title: "该功能暂未开放！"
			// });
		},
		clickLookButFun (item) {
			this.siteNameList = item.siteNameList;
			this.$refs.smPopupRef.openPopupFun();
		}
	}
}
</script>

<style scoped lang="scss">
.dischargeWallet {
	padding: 24rpx 32rpx 0;
	box-sizing: border-box;

		.content_body {
			height: 380rpx;
		border-radius: 28rpx;
		background: linear-gradient(135deg, #FFFFFF 0%, #F1F7FF 100%);
		box-shadow: 0 16rpx 36rpx rgba(31, 73, 132, 0.08);
		overflow: hidden;

		.content_li {
			position: relative;
			height: 100%;
			padding: 20rpx 32rpx 0;
			box-sizing: border-box;
			&::after {
				content: '';
				position: absolute;
				right: -70rpx;
				top: -94rpx;
				width: 300rpx;
				height: 300rpx;
				border-radius: 50%;
				background: radial-gradient(circle, rgba(21, 207, 166, 0.16), rgba(30, 94, 255, 0) 68%);
				pointer-events: none;
			}

			.content_top {
				height: 30rpx;
				margin-bottom: 6rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.content_top_right {
					margin-left: auto;
					color: #94A3B8;
					font-size: 24rpx;
					margin-left: 12rpx;

					.active_index {
						color: #17233A;
						font-size: 26rpx;
						font-weight: bold;
					}
				}
			}

			.content_center {
				position: relative;
				z-index: 1;
				padding: 0;
				box-sizing: border-box;
				.wallet-row { height: 64rpx; display: flex; align-items: center; justify-content: space-between; border-bottom: 1rpx solid #EEF3F9; }
				.wallet-row:last-child { border-bottom: none; }
				.row-label { font-size: 26rpx; color: #718198; }
				.row-value { max-width: 440rpx; font-size: 29rpx; font-weight: 600; color: #17233A; text-align: right; }
				.balance-value { color: #1E5EFF; font-size: 34rpx; }
				.freeze-value { color: #E87827; font-size: 34rpx; }

				.caidan_class {
					position: absolute;
					right: 24rpx;
					top: 24rpx;

					.iconfont {
						font-size: 100rpx;
						color: rgba(0, 0, 0, 0.46);
					}
				}
			}

			.content_bottom {
				position: relative;
				z-index: 1;
				margin-top: 22rpx;
				padding: 22rpx 0;
				display: flex;
				align-items: center;
				border-top: 1rpx solid #E7EEF8;

				.content_flex {
					flex: 1;
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 10rpx;
					font-size: 27rpx;
					font-weight: 600;
					text-align: center;
					border-right: 1rpx solid #E7EEF8;
					box-sizing: border-box;
					.action-icon { width: 44rpx; height: 44rpx; flex: 0 0 44rpx; }

					&:last-child {
						border-right: none;
					}
				}

				.transaction-action { color: #1E5EFF; }
				.withdraw-action { color: #15B892; }
			}
		}

		::v-deep .nullDataImage {
			width: 200rpx;
			height: 200rpx;
		}
	}


	.content_list {
		max-height: 380rpx;
		padding: 24rpx 32rpx;
		box-sizing: border-box;
		overflow-y: auto;

		.content_li {
			padding: 12rpx 0;

			.siteName {
				font-size: 28rpx;
				-webkit-line-clamp: 1;
			}
		}
	}
}
</style>
