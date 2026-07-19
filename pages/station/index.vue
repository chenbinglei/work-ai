<template>
	<view class="container station-page">
		<sm-custom-head title="地图找桩" themeColor="#17233A" titleSize="36rpx" :arrowStatus="false" backgroundColor="#FFFFFF"></sm-custom-head>
		<!-- <sm-custom-head title="地图找桩" :arrowStatus="false"></sm-custom-head> -->
		<view class="container_content">
			<view class="bottom_search">
				<view class="search_left" @click="goToPage('/fourthPackage/pages/stationSearch')">
					<uni-easyinput type="search" v-model="siteNmae" prefixIcon="search" placeholder="搜索充电站" :inputBorder="false" 
					            :styles="inputStyle" disabled></uni-easyinput>
				</view>
				<view class="search_right" @click="goToPage('/fourthPackage/pages/stationList')">
					<text class="iconfont icon-liebiao"></text>
				</view>
			</view>
			<StationMap ref="stationMapRef" @changEvent="changEvent"></StationMap>
			<view class="content_bottom">
				<view class="mapBottomBut">
					<view class="but_class" @click="clickMapScreen">
						<text class="iconfont icon-shaixuan"></text>
					</view>
					<view class="but_class" @click="clickMapToLocation">
						<text class="iconfont icon-weizhigengxin"></text>
					</view>
				</view>
				<view class="site-card">
					<sm-station-card v-if="markerStatus" :siteInfo="markerInfo"></sm-station-card>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import StationMap from "./components/StationMap.vue";
	export default {
		name: "station",
		components: { StationMap },
		data() {
			return {
				siteNmae: '',
				markerInfo: {},
				locationInfo: null, // 当前经纬度坐标
				markerStatus: false, // 现在当前点击的站点卡片
				
			inputStyle: {
				height: '68rpx',
				color: '#64748B',
				disableColor: '#FFFFFF',
				borderColor: '#FFFFFF',
				borderRadius: '20rpx',
					fontSize: '28rpx'
				},
			}
		},
		onShow() {
			this.getLocation();
		},
		methods: {
			// 获取当前位置
			getLocation() {
				uni.getLocation({
					type: 'wgs84',
					success: (res) => {
						// console.log(res);
						this.locationInfo = {
							centerLon: res.longitude, //中心经度
							centerLat: res.latitude //中心纬度
						};
					},
					fail: eroor => {
						// console.log(eroor);
						this.locationInfo = {
							centerLon: 120.15507, //中心经度
							centerLat: 30.274084 //中心纬度
						};
					},
					complete: () => {
						// console.log(this.locationInfo);
						this.$store.dispatch('alterlatAndLon', this.locationInfo);
						this.$refs.stationMapRef.getMapSiteList(); // 获取地图站点列表
					}
				});
			},
			// 点击回到自身位置
			clickMapToLocation(){
				this.$refs.stationMapRef.moveTolocation(); 
			},
			// 打开当前站点卡片
			changEvent(data){
				this.markerInfo = data.markerInfo;
				this.markerStatus = data.markerStatus;
			},
			goToPage(pageName) {
				// 查看用户是否登录
				if (this.$lockUserIfLogin(2)) {
					uni.navigateTo({ url: pageName });
				}
			},
			clickMapScreen(){
				this.$refs.stationMapRef.openScreenPopup();
			}
		}
	}
</script>

<style scoped lang="scss">
	.station-page {
		background: var(--ec-page);
	}

	.container_content {
		display: initial;
		position: relative;

		.content_bottom {
			width: 100%;
			z-index: 10000;
			position: absolute;
			left: 0;
			bottom: 0;

			.mapBottomBut {
				display: flex;
				flex-direction: column;
				align-items: flex-end;
				box-sizing: border-box;
				position: absolute;
				right: 32rpx;
				top: -192rpx;

				.but_class {
					width: 72rpx;
					height: 72rpx;
					background: #FFFFFF;
					border-radius: 20rpx;
					text-align: center;
					line-height: 72rpx;
					box-shadow: 0 8rpx 20rpx rgba(30, 41, 59, 0.14);
					margin-bottom: 16rpx;
					
					.iconfont{
						color: #356BFF;
						font-size: 42rpx;
					}
				}
			}
			
			.site-card{
				padding: 0 32rpx 24rpx;
				box-sizing: border-box;
			}
		}
	}
	.bottom_search{
		z-index: 10001;
		position: absolute;
		top: 20rpx;
		left: 32rpx;
		right: 32rpx;
		width: auto;
		padding: 12rpx 16rpx 12rpx 24rpx;
		box-sizing: border-box;
		background-color: #FFFFFF;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 24rpx;
		box-shadow: 0 12rpx 28rpx rgba(30, 41, 59, 0.14);
		
		.search_left{
			flex: 1;
		}
		
		.search_right{
			width: 64rpx;
			height: 64rpx;
			margin-left: 12rpx;
			border-radius: 16rpx;
			background: #E7F1FF;
			display: flex;
			align-items: center;
			justify-content: center;
			
			.iconfont{
				color: #356BFF;
				font-size: 38rpx;
				font-weight: 500;
			}
		}
	}
</style>
