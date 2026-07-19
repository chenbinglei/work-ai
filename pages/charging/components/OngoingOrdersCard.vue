<template>
	<view class="order_card" :class="{ 'v2g-active-card': startMode == 2 && orderInfo.workState != 8 }">
		<view class="order_card_top">
			<view class="order_card_top_left" @click="clickSiteName">
				<text class="siteName twoShowText">{{ orderInfo.siteName | moreData }}</text>
				<text class="u-arrow u-arrow-right"></text>
			</view>
			<view class="order_card_top_right" @click="displayVisible = !displayVisible">
				<view v-if="startMode == 2 && orderInfo.workState != 8" class="v2g-live-badge"><text class="live-dot"></text><text>实时放电</text></view>
				<text class="textClass">{{ displayVisible ? '收起' : '展开' }}</text>
				<text class="u-arrow" :class="[displayVisible ? 'u-arrow-up' : 'u-arrow-down']"></text>
			</view>
		</view>
		
		<ChargingAndDisAnimation :startSoc="orderInfo.startSoc" :batterySOC="orderInfo.batterySoc" :startMode="startMode"
		        :workState="orderInfo.workState" :pileCode="orderInfo.pileCode" :gunCode="orderInfo.gunCode"></ChargingAndDisAnimation>
				
		<view class="content_body" v-if="displayVisible">
			
			<!-- 充电或者放电中展示 -->
			<template v-if="orderInfo.workState != 8">
				<view class="content_body_list">
					<view class="content_body_li">
						<view class="content_body_li_top">
							<text class="number">{{ orderInfo.voltage | moreData }}</text>
							<text class="unit">V</text>
						</view>
						<view class="content_body_li_bottom">电压</view>
					</view>
					<view class="content_body_li">
						<view class="content_body_li_top">
							<text class="number">{{ orderInfo.current | moreData }}</text>
							<text class="unit">A</text>
						</view>
						<view class="content_body_li_bottom">电流</view>
					</view>
					<view class="content_body_li">
						<view class="content_body_li_top">
							<text class="number">{{ orderInfo.power | moreData }}</text>
							<text class="unit">kW</text>
						</view>
						<view class="content_body_li_bottom">功率</view>
					</view>
					<view class="content_body_li">
						<view class="content_body_li_top">
							<text class="number">{{ orderInfo.batterySoc | moreData }}</text>
							<text class="unit">%</text>
						</view>
						<view class="content_body_li_bottom">Soc</view>
					</view>
				</view>
				
				<view class="content_card_list">
					<view class="content_card_li">
						<view class="content_card_li_left">
							<text class="iconfont icon-dianliang"></text>
							<text class="textClass">{{ "已充电量" | textValue(startMode) }}</text>
						</view>
						<view class="content_card_li_right">
							<text class="number">{{ orderInfo.totalQt | moreData }}</text>
							<text class="unit">kW·h</text>
						</view>
					</view>
					<view class="content_card_li">
						<view class="content_card_li_left">
							<text class="iconfont icon-shijian"></text>
							<text class="textClass">{{ "已充时长" | textValue(startMode) }}</text>
						</view>
						<view class="content_card_li_right">
							<text class="number">{{ setDurationFun(orderInfo.chargeTime) | moreData }}</text>
							<text class="margin_class">剩余</text>
							<text class="number">{{ setDurationFun(orderInfo.remainTime) | moreData }}</text>
						</view>
					</view>
					
					<view class="content_card_li" v-if="orderInfo.prepayMoney > 0 && startMode == 1">
						<view class="content_card_li_left">
							<text class="iconfont icon-jine"></text>
							<text class="textClass">已充金额</text>
						</view>
						<view class="content_card_li_right">
							<text class="number">{{ orderInfo.totalCost | moneyTwoNum }}</text>
							<text class="unit">元</text>
						</view>
					</view>
					
					<view class="content_card_li" v-if="startMode == 2">
						<view class="content_card_li_left">
							<text class="iconfont icon-jine"></text>
							<text class="textClass">收益金额</text>
						</view>
						<view class="content_card_li_right">
							<text class="number">{{ orderInfo.totalCost | moneyTwoNum }}</text>
							<text class="unit">元</text>
						</view>
					</view>
				</view>
				
				<view class="stop_button">
					<view class="stop_slider" @touchstart.stop="stopSlideStart" @touchmove.stop="stopSlideMove" @touchend.stop="stopSlideEnd" @touchcancel.stop="resetStopSlider">
						<view class="stop_slider_hint">{{ startMode == 2 ? '滑动结束放电' : '滑动停止充电' }}</view>
						<view class="stop_slider_thumb" :style="{ transform: 'translateX(' + stopSlideOffset + 'px)' }"><text>›</text></view>
					</view>
				</view>
			</template>

			<!-- 预约中展示 -->
			<template v-if="orderInfo.workState == 8">
				<view class="content_card_list">
					<view class="content_card_li" v-if="orderInfo.prepayMoney > 0 && startMode == 1">
						<view class="content_card_li_left">
							<text class="iconfont icon-jine"></text>
							<text class="textClass">预付金额</text>
						</view>
						<view class="content_card_li_right">
							<text class="number">{{ orderInfo.prepayMoney | moneyTwoNum }}</text>
							<text class="unit">元</text>
						</view>
					</view>
					<view class="content_card_li">
						<view class="content_card_li_left">
							<text class="iconfont icon-shijian"></text>
							<text class="textClass">预约时间</text>
						</view>
						<view class="content_card_li_right twoShowText">
							<text class="number">{{ orderInfo.clockingTime | moreData }}</text>
						</view>
					</view>
					<view class="content_card_li">
						<view class="content_card_li_left">
							<text class="iconfont icon-dingdanbianhao"></text>
							<text class="textClass">订单编号</text>
						</view>
						<view class="content_card_li_right twoShowText">
							<text class="number">{{ orderInfo.orderNum | moreData }}</text>
						</view>
					</view>
				</view>
				<view class="content_button">
					<view class="button cancelBut" @click="clickCancelBut(2)">取消预约</view>
					<view class="button startBut uni-flex-item" @click="clickStartBut">立即启动</view>
				</view>
			</template>
			
		</view>
	</view>
</template>

<script>
	import { mapState } from 'vuex';
	import { pileStart } from '@/api/home.js';
	import { gunStatusToastTitle } from "@/common/common.js";
	import ChargingAndDisAnimation from "./ChargingAndDisAnimation.vue"
	
	export default {
		name: "OngoingOrdersCard",
		components:{ ChargingAndDisAnimation },
		props: {
			orderInfo: {
				type: Object,
				default: () => {
					return {}
				}
			},
			// 1: 充  2：放
			startMode: {
				type: [String, Number],
				default: 1
			},
		},
		computed: {
			...mapState(['userInfo', 'appConfig'])
		},
		data() {
			return {
				displayVisible: false,
				stopSlideStartX: 0,
				stopSlideOffset: 0,
				stopSlideTriggered: false
			}
		},
		methods: {
			stopSliderMax() {
				return uni.getSystemInfoSync().windowWidth * .64;
			},
			stopSlideStart(event) {
				this.stopSlideStartX = event.touches && event.touches[0] ? event.touches[0].clientX : 0;
				this.stopSlideTriggered = false;
			},
			stopSlideMove(event) {
				if (!event.touches || !event.touches[0]) return;
				const distance = event.touches[0].clientX - this.stopSlideStartX;
				this.stopSlideOffset = Math.max(0, Math.min(distance, this.stopSliderMax()));
			},
			stopSlideEnd() {
				if (this.stopSlideOffset >= this.stopSliderMax() * .86 && !this.stopSlideTriggered) {
					this.stopSlideTriggered = true;
					this.stopSlideOffset = this.stopSliderMax();
					this.changEvent({ type: "clickCloseBut" });
					return;
				}
				this.resetStopSlider();
			},
			resetStopSlider() {
				this.stopSlideOffset = 0;
				this.stopSlideTriggered = false;
			},
			clickSiteName() {
				uni.navigateTo({
					url: `/firstPackage/pages/stationDetails?siteRecordId=${this.orderInfo.siteId}`,
				})
			},
			changEvent(data){
				if(data.type === "clickCloseBut"){
					
					if (this.orderInfo.workState > 2) {
						let alterTiltle = gunStatusToastTitle(this.orderInfo.workState);
						uni.showToast({ icon:"none", title: alterTiltle });
						return;
					}
					
					if (!this.orderInfo.orderNum || this.orderInfo.orderNum === 'undefined') {
						uni.showToast({ icon:"none", title:"系统错误，请稍后重试！" })
						return;
					}
					
					let data = {
						operationType: 1, // 1: 停止  2；取消预约
						gunCode: this.orderInfo.gunCode,
						orderNum: this.orderInfo.orderNum, // 订单编号
						pileCode: this.orderInfo.pileCode,
					};
					
					uni.navigateTo({
						url: `/secondPackage/orderManagement/orderSettlement?data=${encodeURIComponent(JSON.stringify(data))}`,
						success: () => {
							this.resetStopSlider();
						}
					});
				}
			},
			setDurationFun(duration) {
			    let durationStr = "";
			    if (duration) {
					let durationArr = duration.split(":");
					durationStr = `${durationArr[0] * 1}小时${durationArr[1] * 1}分`;
					if(durationArr[2]) durationStr = `${ durationStr }${durationArr[2] * 1}秒`;
			    }
			    return durationStr;
			},
			clickCancelBut(operationType){
				uni.showModal({
					title: '提示',
					content: `确定取消${ operationType == 2 ? '预约' : '充电' }吗？`,
					success: (res) => {
						if (res.confirm) {
							let data = {
								gunCode: this.orderInfo.gunCode,
								pileCode: this.orderInfo.pileCode,
								orderNum: String(this.orderInfo.orderNum), // 订单编号
								operationType: operationType //1 -> 结束充电 2 ->取消预约
							};
							
							uni.navigateTo({
								url: `/secondPackage/orderManagement/orderSettlement?data=${encodeURIComponent(JSON.stringify(data))}`
							});
						}
					}
				});
			},
			clickStartBut(){
				uni.showModal({
					title: '提示',
					content: `确定启动充电桩吗？`,
					success: (res) => {
						if (res.confirm) {
							pileStart({
								type: 0, //充电方式 0-立即充电 1-定时充电 2-自动充电
								starter: 1, // 发起者 1-APP 2-电桩屏幕登录启动 3-电卡 4-VIN码
								accountType: 3, //账号类型 1-充/放电卡 2-VIN码 3-手机号
								siteId: this.orderInfo.siteId,
								gunCode: this.orderInfo.gunCode,
								pileCode: this.orderInfo.pileCode,
								runMode: this.startMode - 1,  // 运行模式 -1-未知 0-充电模式 1-放电模式
								serialNum: this.orderInfo.orderNum,
								accountData: this.userInfo.mobile, //账号数据  手机号
								strategy: this.orderInfo.strategy, //0:自动充满  1 ：soc电量 2：金额 3：电量
								prepayMoney: this.orderInfo.prepayMoney, //账户余额(冻结金额，本次充电金额)
								stopCode: String(this.userInfo.mobile).substr(7), //停止码
								strategyCfg: this.orderInfo.strategy != 1 ? this.orderInfo.strategyCfg * 1000 : this.orderInfo.strategyCfg, // 0:自动充满  1 ：soc电量 2：金额 3：电量
							}).then(res=>{
								uni.showToast({ icon:"success", title:"启动成功，请查看！" });
							})
						}
					}
				});
			}
		}
	}
</script>

<style scoped lang="scss">
	.order_card {
		border-radius: 12rpx;
		padding: 28rpx 0;
		box-sizing: border-box;
		background-color: #ffffff;
		margin-bottom: 20rpx;
		box-shadow: 0rpx 0rpx 16rpx rgba(244, 245, 249, 0.5);

		.order_card_top {
			display: flex;
			align-items: center;
			padding: 0 24rpx;
			box-sizing: border-box;

			.order_card_top_left {
				flex: 1;
				display: flex;
				align-items: center;

				.siteName {
					color: #030303;
					font-size: 28rpx;
					font-weight: 600;
					-webkit-line-clamp: 1;
				}

				.u-arrow {
					margin-left: 12rpx;
					border-color: #A1A1A1;
				}
			}

			.order_card_top_right {
				color: #979797;
				font-size: 24rpx;
				margin-left: 12rpx;
				display: flex;
				align-items: center;

				.u-arrow {
					margin-left: 12rpx;
					transition: all 0.28s;
					border-color: #A1A1A1;
				}
			}
		}

		.content_body {
			// padding-top: 12rpx;
			transition: all 0.28s;
			
			.content_button{
				display: flex;
				align-items: center;
				padding: 0 24rpx;
				box-sizing: border-box;
				
				.button{
					height: 68rpx;
					background: #476AE2;
					border-radius: 10rpx;
					margin-right: 24rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					justify-content: center;
					color: #FFFFFF;
					font-size: 28rpx;
					
					&:last-child{
						margin-right: 0;
					}
				}
				
				.cancelBut{
					width: 200rpx;
					color: #242424;
					background: none;
					border: 2rpx solid #B0B0B0;
				}
			}

			.content_body_list {
				display: flex;
				padding: 14rpx 0;
				border-top: 2rpx solid #F4F5F9;

				.content_body_li {
					flex: 1;
					display: flex;
					flex-direction: column;
					align-items: center;
					border-right: 2rpx solid #F4F5F9;

					.content_body_li_top {
						color: #476AE2;
						font-size: 32rpx;
						font-weight: 500;
					}

					.content_body_li_bottom {
						margin-top: 10rpx;
						font-size: 24rpx;
						color: #7E89B2;
					}
				}
			}

			.content_card_list {
				padding: 12rpx 0 18rpx 0;
				border-top: 2rpx dashed #F4F5F9;

				.content_card_li {
					display: flex;
					align-items: center;
					padding: 18rpx 32rpx;
					box-sizing: border-box;

					.content_card_li_left {
						font-size: 24rpx;
						color: #7E89B2;

						.iconfont {
							font-size: 32rpx;
							margin-right: 12rpx;
						}

						.icon-dianliang {
							font-size: 37rpx;
						}
					}

					.content_card_li_right {
						flex: 1;
						color: #476AE2;
						font-size: 28rpx;
						font-weight: 500;
						margin-left: 12rpx;
						text-align: right;
						-webkit-line-clamp: 1;
						
						.margin_class{
							margin: 0 12rpx;
						}
					}
				}
			}

			.stop_button {
				display: flex;
				flex-direction: column;
				align-items: center;
				padding-top: 28rpx;
				border-top: 2rpx dashed #F4F5F9;
				box-sizing: border-box;

				.stop_slider {
					position: relative;
					display: block;
					width: 100%;
					height: 100rpx;
					overflow: hidden;
					border: 1rpx solid #FFD7E0;
					border-radius: 50rpx;
					box-sizing: border-box;
					background: linear-gradient(90deg, #FFF9FA, #FFF1F4);
					box-shadow: inset 0 0 0 1rpx rgba(255, 255, 255, .88);
				}

				.stop_slider_hint {
					position: absolute;
					left: 48rpx;
					right: 0;
					top: 0;
					height: 100rpx;
					color: #D93D5B;
					font-size: 30rpx;
					font-weight: 600;
					line-height: 100rpx;
					text-align: center;
					letter-spacing: 1rpx;
				}

				.stop_slider_thumb {
					position: absolute;
					z-index: 2;
					left: 6rpx;
					top: 6rpx;
					width: 88rpx;
					height: 88rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					border-radius: 50%;
					background: linear-gradient(135deg, #F15B78, #DE385B);
					box-shadow: 0 8rpx 18rpx rgba(222, 56, 91, .28);
					text { margin-top: -5rpx; color: #FFFFFF; font-size: 62rpx; font-weight: 300; line-height: 1; }
				}
			}
		}
	}

	.order_card.v2g-active-card {
		padding: 0 0 28rpx;
		border-radius: 30rpx;
		box-shadow: 0 18rpx 42rpx rgba(26, 67, 123, 0.09);
		overflow: hidden;

		.order_card_top {
			min-height: 92rpx;
			padding: 0 30rpx;
			background: linear-gradient(90deg, #FFFFFF, #F8FCFF);
			border-bottom: 1rpx solid #EDF3FA;

			.siteName { color: #17233A; font-size: 32rpx; font-weight: 600; }
			.order_card_top_right { color: #7E8EA6; font-size: 23rpx; }
		}

		.v2g-live-badge {
			display: flex;
			align-items: center;
			gap: 8rpx;
			margin-right: 14rpx;
			padding: 7rpx 12rpx;
			border-radius: 99rpx;
			background: #E8F8F4;
			color: #15B892;
			font-size: 21rpx;
			font-weight: 600;
			.live-dot { width: 9rpx; height: 9rpx; border-radius: 50%; background: #15B892; box-shadow: 0 0 0 5rpx rgba(21, 184, 146, .12); }
		}

		.content_body {
			padding-top: 8rpx;

			.content_body_list {
				display: flex;
				margin: 10rpx 24rpx 0;
				padding: 20rpx 0;
				border: 1rpx solid #E9F0FA;
				border-radius: 22rpx;
				background: linear-gradient(135deg, #F8FBFF, #F3FBF8);

				.content_body_li {
					min-height: 74rpx;
					align-items: center;
					justify-content: center;
					padding: 0 8rpx;
					box-sizing: border-box;
					border: 0;
					border-right: 1rpx solid rgba(30, 94, 255, .10);
					background: transparent;
					&:last-child { border-right: 0; }
					&:nth-child(3) .content_body_li_top { color: #1E5EFF; }
					&:nth-child(4) .content_body_li_top { color: #15B892; }
					.content_body_li_top { color: #17233A; font-size: 34rpx; font-weight: 600; letter-spacing: -.4rpx; .unit { margin-left: 6rpx; color: inherit; font-size: 21rpx; font-weight: 500; letter-spacing: 0; } }
					.content_body_li_bottom { margin-top: 8rpx; color: #718198; font-size: 22rpx; }
				}
			}

			.content_card_list {
				display: grid;
				grid-template-columns: repeat(2, minmax(0, 1fr));
				grid-template-areas: 'energy income' 'duration duration';
				margin: 18rpx 24rpx 0;
				padding: 0;
				border: 1rpx solid #E9F0FA;
				border-radius: 22rpx;
				background: #FFFFFF;

				.content_card_li {
					min-height: 96rpx;
					padding: 0 18rpx;
					flex-direction: column;
					align-items: flex-start;
					justify-content: center;
					box-sizing: border-box;
					border-bottom: 0;
					&:nth-child(1) { grid-area: energy; border-right: 1rpx solid #EDF3FA; }
					&:nth-child(2) { grid-area: duration; min-height: 88rpx; flex-direction: row; align-items: center; justify-content: space-between; border-top: 1rpx solid #EDF3FA; }
					&:nth-child(3) { grid-area: income; }
					.content_card_li_left { color: #718198; font-size: 23rpx; .iconfont { color: #15B892; font-size: 27rpx; margin-right: 10rpx; } }
					.content_card_li_right { flex: none; margin: 7rpx 0 0; color: #17233A; font-size: 31rpx; font-weight: 600; text-align: left; .unit { margin-left: 8rpx; color: #718198; font-size: 21rpx; font-weight: 400; } .margin_class { margin: 0 10rpx; color: #718198; font-size: 21rpx; font-weight: 400; } }
					&:nth-child(2) .content_card_li_right { margin: 0; text-align: right; font-size: 27rpx; }
				}
			}

			.stop_button {
				margin: 22rpx 24rpx 0;
				padding: 20rpx 12rpx 8rpx;
				border-top: 1rpx solid #EDF3FA;
			}
		}

		::v-deep .progress-button { display: block; width: 100%; }
	}
</style>
