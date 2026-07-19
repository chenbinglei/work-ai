<template>
	<view class="container">
		<detail-search-from ref="detailSearchFromRef" @headerFormEvent="pagingReload"></detail-search-from>
		<view class="content_card">
			<view class="content_card_body">
				<view class="card_body_top">
					<view class="timer">{{ selectFromData.startTime }}</view>
					<view class="text">至</view>
					<view class="timer">{{ selectFromData.endTime }}</view>
				</view>
				<view class="card_body_bottom">
					<view class="card_body_bottom_li">
						<text class="text">支出</text>
						<text class="number">{{ expendMoney | moneyTwoNum }}</text>
						<text class="unit">元</text>
					</view>
					<view class="card_body_bottom_li">
						<text class="text">收入</text>
						<text class="number">{{ incomeMoney | moneyTwoNum }}</text>
						<text class="unit">元</text>
					</view>
				</view>
			</view>
		</view>
		<view class="container_content">
			<z-paging ref="pagingRef" :fixed="false" :auto="false" v-model="dataList" @query="findMyDetailListByPage" 
			          @onRefresh="pagingRefreshFun">
				<!-- 设置自己的emptyView组件，非必须。空数据时会自动展示空数据组件，不需要自己处理 -->
				<sm-null-data slot="empty" title="当前暂无明细"></sm-null-data>
				<view class="detail_list">
					<detail-list-card v-for="(item, index) in list" :key="index" :detailInfo="item"></detail-list-card>
				</view>
			</z-paging>
		</view>
	</view>
</template>

<script>
	import { getNowDate } from "@/common/dateTime.js";
	import { findBagTradeDetailList } from "@/fourthPackage/api/index.js"
	import DetailListCard from "@/fourthPackage/components/transactionDetails/DetailListCard.vue";
	import DetailSearchFrom from "@/fourthPackage/components/transactionDetails/DetailSearchFrom.vue";

	export default {
		name: "transactionDetails",
		components: { DetailSearchFrom,DetailListCard },
		data() {
			return {
				list: [],
				dataList: [],
				accountId: "",
				expendMoney: 0,
				incomeMoney: 0,
				selectFromData: {},
			}
		},
		onLoad(options) {
			this.accountId = options.accountId;
			this.pagingReload();
		},
		methods: {
			pagingReload() {
				let selectFromData = JSON.parse(JSON.stringify(this.$refs.detailSearchFromRef.selectFromData));
				if (selectFromData.endDate) selectFromData.endTime = selectFromData.endDate;
				if (selectFromData.startDate) selectFromData.startTime = selectFromData.startDate;
				this.selectFromData = JSON.parse(JSON.stringify(selectFromData));
				delete this.selectFromData.startDate;
				delete this.selectFromData.endDate;
				this.$refs.pagingRef.reload();
			},
			pagingRefreshFun(){
				this.list = [];
			},
			findMyDetailListByPage(pageNo, pageSize) {
				findBagTradeDetailList({ page: pageNo,size: pageSize,accountId: this.accountId, ...this.selectFromData }).then(res => {
					this.expendMoney = res.data.expendMoney;
					this.incomeMoney = res.data.incomeMoney;
					let list = res.data && res.data.appBagTradePageDto ? res.data.appBagTradePageDto.items : [];

					for(let i = 0;i < list.length; i++){
						let dataTime = list[i].createTime ? getNowDate(list[i].createTime) : '未知';
						let findIndex = this.list.findIndex(item => item.dataTime === dataTime);
						if(findIndex === -1){
							this.list.push({ dataTime: dataTime,children: [list[i]] });
						} else {
							this.list[findIndex].children.push(list[i]);
						}
					}
					
					//请勿在网络请求回调中给dataList赋值！！只需要调用complete就可以了
					this.$refs.pagingRef.complete(list);
				}).catch(res => {
					//如果请求失败写this.$refs.paging.complete(false)，会自动展示错误页面
					//注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
					//在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
					this.$refs.pagingRef.complete(false);
				});
			}
		}
	}
</script>

<style scoped lang="scss">
	.container {

		.content_card {
			padding: 12rpx 32rpx;
			box-sizing: border-box;

			.content_card_body {
				border-radius: 8rpx;
				background-color: #E5EFFF;
				padding: 12rpx 32rpx;
				box-sizing: border-box;

				.card_body_top {
					display: flex;
					align-items: center;

					.timer {
						font-size: 28rpx;
						font-weight: bold;
					}

					.text {
						margin: 0 12rpx;
					}
				}

				.card_body_bottom {
					margin-top: 12rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.card_body_bottom_li {
						font-size: 24rpx;

						.text {
							margin-right: 8rpx;
						}

						.number {
							font-size: 28rpx;
							font-weight: bold;
							margin-right: 4rpx;
						}
					}
				}
			}
		}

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