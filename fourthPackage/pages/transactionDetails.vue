<template>
	<view class="container">
		<sm-custom-head title="明细" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<scroll-view class="details-scroll" scroll-y>
		<view class="company-user">
			<view class="top_left">
				<view class="wallet-mark"><text class="iconfont icon-qianbao"></text></view>
				<view>
					<view class="wallet-label">放电钱包</view>
					<view class="wallet-name twoShowText">{{ mchName }}</view>
				</view>
			</view>
			<detail-search-from ref="detailSearchFromRef" @headerFormEvent="pagingReload"></detail-search-from>
		</view>
		<view v-if="walletList.length === 0" class="empty-wrap">
			<sm-null-data slot="empty" title="当前暂无明细"></sm-null-data>
		</view>
		<view v-else class="details-list">
			<view v-for="(item, index) in walletList" :key="index" class="content_card">
				<view class="content_card_body">
					<view class="timer">{{ item.date }}</view>
					<view class="card_body_bottom">
						<view class="card_body_bottom_li outcome">
							<text class="text">支出</text>
							<text class="number">-{{ item.outcomeMoney | moneyTwoNum }}</text>
							<text class="unit">元</text>
						</view>
						<view class="card_body_bottom_li income">
							<text class="text">收入</text>
							<text class="number">+{{ item.incomeMoney | moneyTwoNum }}</text>
							<text class="unit">元</text>
						</view>
					</view>
				</view>
				<view class="content_card_border" v-for="items in item.tradeDetailList" :key="items.id">
					<view class="content_card_list_li top">
						<view>{{ items.tradeType == 1 ? 'V2G收益存入' : '余额提现' }}</view>
						<view :class="items.tradeType == 1 ? 'income-money' : 'outcome-money'">{{ items.tradeType == 1 ? '+' : '-'
							}}{{ items.tradeMoney| moneyTwoNum  }}</view>
					</view>
					<view class="content_card_list_li bottom">
						<view>{{ items.createTime }}</view>
						<view>余额 {{ items.tradeBalance| moneyTwoNum  }}</view>
					</view>
				</view>
			</view>
		</view>
		</scroll-view>
	</view>
</template>

<script>
import {
	queryAppletTradeList
} from "@/fourthPackage/api/index.js"
import DetailListCard from "@/fourthPackage/components/transactionDetails/DetailListCard.vue";
import DetailSearchFrom from "@/fourthPackage/components/transactionDetails/DetailSearchFrom.vue";

export default {
	name: "transactionDetails",
	components: {
		DetailSearchFrom,
		DetailListCard
	},
	data () {
		return {
			list: [],
			dataList: [],
			accountId: "",
			walletList: [],
			// expendMoney: 0,
			// incomeMoney: 0,
			selectFromData: {},
			mchName: "",
			// date:""

		}
	},
	onLoad (options) {
		this.accountId = options.accountId;
		this.mchName = options.mchName;
		this.findMyDetailListByPage()
	},
	methods: {
		pagingReload () {
			console.log('pagingReload');
			let selectFromData = JSON.parse(JSON.stringify(this.$refs.detailSearchFromRef.selectFromData));
			this.selectFromData = JSON.parse(JSON.stringify(selectFromData));
			console.log(this.selectFromData);
			this.findMyDetailListByPage()
		},
		findMyDetailListByPage () {
			let data = {
				disWalletId: this.accountId,
				...this.selectFromData
			}
			queryAppletTradeList(data).then(res => {
				this.walletList = res.data
			})
		},
	}
}
</script>

<style scoped lang="scss">
.container {
	overflow: hidden;
	background: #F4F8FC;

	.details-scroll { flex: 1; min-height: 0; }

	.company-user {
		margin: 24rpx 32rpx 0;
		border-radius: 28rpx;
		background: linear-gradient(135deg, #FFFFFF, #F1F7FF);
		box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06);
		overflow: visible;

		.top_left {
			height: 122rpx;
			color: #17233A;
			display: flex;
			align-items: center;
			padding: 22rpx 28rpx 10rpx;
			box-sizing: border-box;

			.wallet-mark {
				width: 72rpx; height: 72rpx; margin-right: 18rpx; border-radius: 22rpx;
				display: flex; align-items: center; justify-content: center;
				background: linear-gradient(135deg, #E8F0FF, #E4F8F3);
			}

			.iconfont {
				color: #1E5EFF;
				font-size: 40rpx;
			}

			.wallet-label { font-size: 22rpx; color: #8594AA; margin-bottom: 4rpx; }
			.wallet-name { max-width: 480rpx; font-size: 30rpx; font-weight: 600; }
		}

	}

	.content_card {
		margin-bottom: 20rpx;
		border-radius: 28rpx;
		overflow: hidden;
		background: #FFFFFF;
		box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06);
		box-sizing: border-box;

		.content_card_body {
			padding: 24rpx 28rpx;
			background: linear-gradient(90deg, #F5F8FF, #EDF8F6);
			box-sizing: border-box;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.timer { font-size: 28rpx; font-weight: 600; color: #17233A; }

			.card_body_top {
				display: flex;
				align-items: center;

				.timer {
					font-size: 28rpx;
					font-weight: 600;
					color: #17233A;
				}

				.text {
					margin: 0 12rpx;
				}
			}

			.card_body_bottom {
				display: flex;
				align-items: center;
				justify-content: space-between;
					width: auto;
					gap: 26rpx;

				.card_body_bottom_li {
						font-size: 22rpx;

					.text {
							margin-right: 6rpx;
							color: #7C8BA0;
					}

					.number {
						font-size: 28rpx;
							font-weight: 650;
						margin-right: 4rpx;
					}
				}
			}

			.outcome .number { color: #4C5D76; }
			.income .number { color: #15B892; }
		}

		.content_card_border {
			background-color: #fff;
			padding: 30rpx 28rpx;
			border-bottom: 1rpx solid #E9EFF7;

			.content_card_list_li {
				display: flex;
				justify-content: space-between;
			}

			.top {
			font-weight: 600;
			font-size: 30rpx;
			color: #17233A;

			}

			.bottom {
				margin-top: 16rpx;

				font-size: 24rpx;
				color: #8594AA;
			}

			.income-money { color: #15B892; }
			.outcome-money { color: #E87827; }
		}
	}

	.details-list { padding: 20rpx 32rpx calc(44rpx + env(safe-area-inset-bottom)); }
	.empty-wrap { min-height: 680rpx; padding: 30rpx 32rpx; box-sizing: border-box; }

	.container_content {
		display: initial;

		.detail_list {
			width: 100%;
			padding: 24rpx 32rpx;
			box-sizing: border-box;
		}
	}
}
</style>
