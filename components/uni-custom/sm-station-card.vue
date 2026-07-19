<template>
	<view class="site_li" @click="clickSite">
		<view class="li_title">
			<view class="li_title_left twoShowText">
				<u-parse :content="siteInfo.siteName ? siteInfo.siteName : '--'"></u-parse>
			</view>
			<view class="li_title_right" @click.stop="openLocationMap">
				<uni-icons type="paperplane-filled" size="12" color="#64748B"></uni-icons>
				<view class="km_n">{{ siteInfo.distance | moreData }}km</view>
			</view>
		</view>
		<view class="site_lable">
			<view class="site_lable_li" v-if="siteInfo.parkCostType">{{ siteInfo.parkCostType | parkCostType }}</view>
			<template v-if="siteInfo.siteLabel && siteInfo.siteLabel.length">
				<view v-for="(item,index) in siteInfo.siteLabel" :key="index" class="site_lable_li">{{ item | moreData }}</view>
			</template>
		</view>
		
		<view class="site_address" v-if="siteInfo.stationAddress">{{ siteInfo.stationAddress | moreData }}</view>

		<view class="site_bottom">
			<view class="bottom_left">
				<view class="number">{{ siteInfo.chargePrice | moneyTwoNum }}</view>
				<view class="unit">元/度起</view>
			</view>
			<view v-if="!isShowRight" class="bottom_right">
				<view class="r_left">
					<view class="unit">
						<text class="text">快</text>
					</view>
					<view class="number">
						<view class="left_n">{{ siteInfo.fastIdleNum | moreData }}</view>
						<view class="right_n">/{{ siteInfo.fastTotalNum | moreData }}</view>
					</view>
				</view>
				<view class="r_left">
					<view class="unit">
						<text class="text">慢</text>
					</view>
					<view class="number">
						<view class="left_n">{{ siteInfo.slowIdleNum | moreData }}</view>
						<view class="right_n">/{{ siteInfo.slowTotalNum | moreData }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import uParse from '@/components/u-parse/u-parse.vue'
export default {
	name: 'SiteListCard',
	components:{uParse},
	props: {
		siteInfo: {
			type: Object,
			default: () => {
				return { };
			}
		},
		// 是否可点击
		isClick: {
			type: Boolean,
			default: true
		},
		// 右下角是否展示
		isShowRight: {
			type: Boolean,
			default: false
		}
	},
	data() {
		return {};
	},
	methods: {
		clickSite() {
			if(this.isClick && this.$lockUserIfLogin(2)){
				uni.navigateTo({
					url: `/firstPackage/pages/stationDetails?siteRecordId=${this.siteInfo.siteId}&distance=${this.siteInfo.distance}`,
					success: () => {
						this.$emit('siteListsEvent', this.siteInfo.siteId);
					}
				});
			}
		},
		openLocationMap(){
			// console.log(this.siteInfo);
			if(!this.siteInfo.location){
				uni.showToast({ icon:'none', title:"该站点未配置位置信息！" });
				return
			}
			
			try{
				let locationInfo = JSON.parse(this.siteInfo.location);
				// console.log(locationInfo);
				
				uni.openLocation({
					name: locationInfo.address,
					address: locationInfo.address,
					latitude: Number(locationInfo.latitude),
					longitude: Number(locationInfo.longitude),
					success: function () {
						console.log('success');
					},
					fail: function (err) {
						console.log(err);
						uni.showToast({ icon:'none', title:"打开地图失败！" });
					},
				});
				
			}catch(e){
				//TODO handle the exception
				uni.showToast({ icon:'none', title:"位置信息解析错误！" });
			}
		}
	}
};
</script>

<style scoped lang="scss">
.site_li {
	background: #FFFFFF;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	padding: 28rpx 32rpx 26rpx;
	box-sizing: border-box;
	transition: all 0.28s;
	box-shadow: 0 12rpx 32rpx rgba(30, 41, 59, 0.08);

	.li_title {
		display: flex;
		align-items: center;

		.li_title_left {
			flex: 1;
			-webkit-line-clamp: 1;
			font-size: 32rpx;
			font-weight: 600;
			color: #1E293B;
		}

		.li_title_right {
			display: flex;
			align-items: center;
			margin-left: 20rpx;
			color: #64748B;
			font-size: 24rpx;
			
			.km_n{
				margin-left: 4rpx;
			}
		}
	}

	.site_lable {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		margin-top: 12rpx;
		
		.site_lable_li {
			height: 36rpx;
			line-height: 36rpx;
			color: #356BFF;
			font-size: 20rpx;
			padding: 0 14rpx;
			margin-right: 10rpx;
			border-radius: 8rpx;
			background: #E7F1FF;
			
			&:last-child{
				margin-right: 0;
			}
		}
	}
	
	.site_address{
		color: #64748B;
		font-size: 24rpx;
		margin-top: 12rpx;
	}

	.site_bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 24rpx;

		.bottom_left {
			font-size: 22rpx;
			color: #64748B;
			display: flex;
			align-items: flex-end;

			.number {
				font-size: 48rpx;
				font-weight: 600;
				color: #356BFF;
				margin-right: 6rpx;
			}
		}

		.bottom_right {
			display: flex;
			align-items: center;

			.r_left {
				display: flex;
				height: 42rpx;
				align-items: center;
				margin-right: 10rpx;
				border-radius: 10rpx;
				border: 2rpx solid #BBD5FF;
				box-sizing: border-box;
				position: relative;

				.unit {
					width: 48rpx;
					height: 42rpx;
					background: #356BFF;
					border-radius: 8rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					
					.text{
						font-size: 20rpx;
						font-weight: 600;
						color: #ffffff;
					}
				}

				.number {
					display: flex;
					align-items: center;
					padding: 0 10rpx 0 8rpx;
					font-size: 22rpx;
					color: #64748B;

					.left_n {
						font-size: 26rpx;
						font-weight: 500;
						color: #356BFF;
					}
				}
			}

			.r_left:last-child {
				margin-right: 0;
				border: 2rpx solid #9BE0CD;

				.unit {
					background: #18B58B;
				}
				.number {
					.left_n {
						color: #18B58B;
					}
				}
			}
		}
	}
}
</style>
