<template>
	<view class="container">
		<sm-custom-head title="站点详情" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="container_content">
			<view class="container_flex">
				<view class="container_top">
					<view class="swiper_top" v-if="siteImage && siteImage.length">
						<swiper circular class="swiper" :autoplay="autoplay" :interval="interval" :indicator-dots="indicatorDots"
							:indicator-color="indicatorColor" :indicator-active-color="indicatorActiveColor" >
							<swiper-item v-for="(item, index) in siteImage" :key="index">
								<image class="swiper-item" :src="item"></image>
							</swiper-item>
						</swiper>
					</view>
					<view class="site_card">
						<sm-station-card :siteInfo="siteInfo" :isClick="false"></sm-station-card>
					</view>
					<view class="section_caption">充电服务</view>
					<view class="out_card">
						<SwitchTableCard :tabsArray="tabsArray" :tabsIndex="tabsIndex" @changEvent="changeEvent">
							<template v-slot:slotContent>
								<view class="content_body">
									<!-- 价格信息 -->
									<PriceInformation v-if="tabsIndex === 1" :deviceId="siteRecordId" :parkCostType="parkCostType"></PriceInformation>
									<FastAndSlowCharging :tabsIndex="tabsIndex" v-if="tabsIndex === 2 || tabsIndex === 3" :pileInfo="pileInfo"></FastAndSlowCharging>
								</view>
							</template>
						</SwitchTableCard>
					</view>
					<!-- 电站信息 -->
					<view class="section_caption">场站服务</view>
					<view class="out_card"><StationInfo :siteInfo="siteInfo" :operator="operator"></StationInfo></view>
				</view>
				
				<view class="container_bottom">
					<view class="bottom_left">
						<view class="number">{{ siteInfo.chargePrice | moneyTwoNum }}</view>
						<view class="unit">元/度</view>
					</view>
					<view class="saoma_black" @click="$noMultipleClicks(goToPage,'/fourthPackage/pages/scanCode')">
						<text class="iconfont icon-saoma"></text>
						<text class="text">立即充电</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import SwitchTableCard from '@/firstPackage/components/SwitchTableCard.vue';
	import StationInfo from '@/firstPackage/components/stationDetails/StationInfo.vue';
	import FastAndSlowCharging from '@/firstPackage/components/stationDetails/FastAndSlowCharging.vue';
	import PriceInformation from '@/firstPackage/components/stationDetails/PriceInformation.vue';
	import { querySiteDetailsDataById, querySitePileDetailsDataById } from '@/firstPackage/api/index.js';
	
	export default {
		name: "stationDetails",
		options: { styleIsolation: 'shared' }, //解决 ::v-deep 样式穿透不生效**
		components: { SwitchTableCard, PriceInformation, FastAndSlowCharging, StationInfo },
		data() {
			return {
				siteInfo: {},
				priceInfo: {},
				chargerPriceList: [], // 价格详情数据
				
				siteRecordId: "",
				distance: "", // 距离
				operator: "", // 运营商
				parkCostType: "", // 停车费用类型
				occupyingPileCost: null, // 占桩费用信息
				siteImage: [], // 站点图片，
				pileInfo: {}, // 电桩信息
				
				noClick: true,
				interval: 3000, //自动切换时间间隔
				autoplay: true, //是否自动切换
				indicatorDots: true, //是否显示面板指示点
				indicatorActiveColor: '#FFFFFF', //当前选中的指示点颜色
				indicatorColor: 'rgba(255, 255, 255, .5)', //	指示点颜色
				
				tabsIndex: 1,
				tabsArray: [
					{ id: 1, name: '价格信息' },
					{ id: 2, name: '快充' },
					{ id: 3, name: '慢充' }
				],
			}
		},
		onLoad: function (options) {
			this.siteRecordId = options.siteRecordId;
			this.distance = options.distance;
		},
		mounted() {
			this.getStationInfo();
			this.getSitePileDetails();
		},
		methods: {
			// 获取站点详情
			getStationInfo() {
				querySiteDetailsDataById({ siteId: this.siteRecordId }).then(res => {
					let siteImage = [];  // 站点图片
					let dataInfo = res.data ? res.data : {};
					let siteInfo = res.data ? res.data : {};
					this.parkCostType = dataInfo.parkCostType;
					
					// // 当前价格信息
					// if(dataInfo.chargerPrice){
					// 	let electMoney = dataInfo.chargerPrice.electMoney ?? 0;
					// 	let serviceMoney = dataInfo.chargerPrice.serviceMoney ?? 0;
					// 	dataInfo.chargerPrice.totalCost = electMoney + serviceMoney;
					// 	this.priceInfo = dataInfo.chargerPrice; 
					// }
					
					if(dataInfo.location) siteInfo.stationAddress = JSON.parse(dataInfo.location).address;
					
					siteInfo.distance = this.distance;
					if (siteInfo.image) siteImage = siteInfo.image.split(',');
					if(siteInfo.chargerPrice) siteInfo.chargePrice = dataInfo.chargerPrice.electMoney;
					
					this.siteImage = siteImage;
					// this.chargerPriceList = dataInfo.chargerPriceList;
					this.siteInfo = JSON.parse(JSON.stringify(siteInfo));
				})
			},
			// 查询站点下电桩详情信息
			getSitePileDetails() {
				querySitePileDetailsDataById({ siteId: this.siteRecordId }).then(res => {
					let reaData = res.data ? res.data : {};
					this.pileInfo = res.data ? res.data : {};
					this.tabsArray = [
						{ id: 1, name: '价格信息' },
						{ 
							id: 2, 
							name: `快充 ${ reaData.fastIdleNum }/${ reaData.fastTotalNum }`
						},
						{ 
							id: 3, 
							name: `慢充 ${ reaData.slowIdleNum }/${ reaData.slowTotalNum }`
						}
					]
				})
			},
			changeEvent(data) {
				if(data.type === "SwitchTableCard"){
					uni.showLoading({ mask: true, title: "加载中.." });
					this.tabsIndex = data.tabsIndex;
					this.$nextTick(()=>{
						setTimeout(()=>{
							uni.hideLoading();
						},200)
					})
				}
			},
			goToPage(pageName) {
				// 查看用户是否登录
				if (this.$lockUserIfLogin(2)) {
					uni.navigateTo({ url: pageName });
				}
			}
		}
	}
</script>

<style scoped lang="scss">
.container_flex {
	.container_top {
		flex: 1;
		height: 2rpx;
		box-sizing: border-box;
		overflow: auto;
		
		
		.swiper_top {
			height: 440rpx;
		
			.swiper {
				width: 100%;
				height: 100%;
		
				.swiper-item {
					width: 100%;
					height: 100%;
				}
			}
		
			::v-deep .nullData {
				height: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 32rpx 0;
				box-sizing: border-box;
		
				.nullDataImage {
					width: 280rpx;
					height: 200rpx;
				}
			}
		}
		
		.site_card {
			padding: 24rpx 32rpx 0;
			box-sizing: border-box;
			transition: all 0.28s;
		}
		
		.section_caption {
			margin: 32rpx 32rpx 16rpx;
			color: #1E293B;
			font-size: 32rpx;
			font-weight: 600;
		}

		.out_card{
			background-color: #fff;
			margin: 0 32rpx 24rpx;
			border-radius: 24rpx;
			box-sizing: border-box;
			box-shadow: 0 12rpx 32rpx rgba(30, 41, 59, 0.06);
		}
	}
	
	.container_bottom{
		width: 100%;
		display: flex;
		justify-content: space-between;
		padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom));
		box-sizing: border-box;
		background-color: #FFFFFF;
		box-shadow: 0 -8rpx 24rpx rgba(30, 41, 59, 0.08);
		
		.bottom_left {
			color: #64748B;
			font-size: 24rpx;
			display: flex;
			align-items: flex-end;
			margin-right: 32rpx;
		
			.number {
				color: #356BFF;
				font-size: 52rpx;
				font-weight: 600;
				margin-left: 4rpx;
			}
		}
		
		.saoma_black{
			flex: 1;
			height: 88rpx;
			background: #356BFF;
			border-radius: 24rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			
			.iconfont,.text {
				color: #FFFFFF;
				font-size: 36rpx;
				font-weight: 500;
			}
		}
	}
}
</style>
