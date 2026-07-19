<template>
	<view class="chargingAndDisAnimation" :class="startMode == 2 ? 'disChargeAnimation' : 'chargeAnimation'">
		<view class="energy_stage">
			<!-- SOC 仪表由真实 batterySoc/startSoc 驱动，车辆与电桩插画仅承载视觉表现。 -->
			<view class="soc_gauge">
				<view v-for="tick in 25" :key="tick" class="soc_tick" :class="{ active: tick <= socTickCount }" :style="{ transform: 'rotate(' + (-90 + (tick - 1) * 7.5) + 'deg)' }"></view>
				<view class="soc_marker" :style="socMarkerStyle"></view>
				<view class="soc_reading"><text class="soc_number">{{ socValue }}</text><text class="soc_percent">%</text><text class="soc_label">SOC</text></view>
			</view>

			<image class="energy_illustration" src="/static/image/v2g-vehicle-pile-reference-v1.png" mode="aspectFit"></image>
			<!-- 粒子只沿枪线移动：放电为车辆到电桩，充电为电桩到车辆。 -->
			<view class="cable_flow_dot"><view class="flow_core"></view></view>
			<view class="device_code"><text class="device_label">设备编号：</text><text class="device_value">{{ deviceCode }}</text></view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "ChargingAndDisAnimation",
		props: {
			startSoc: {
				type: [Number, String],
				default: 0
			},
			batterySOC: {
				type: [Number, String],
				default: 0
			},
			startMode: {
				type: [Number, String],
				default: 1
			},
			workState: {
				type: [Number, String],
				default: 1
			},
			pileCode: {
				type: [Number, String],
				default: ''
			},
			gunCode: {
				type: [Number, String],
				default: ''
			}
		},
		computed: {
			socValue() {
				const value = Number(this.batterySOC || this.startSoc || 0);
				return Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 0;
			},
			socTickCount() {
				return Math.round(this.socValue / 100 * 25);
			},
			socMarkerStyle() {
				const angle = Math.PI + this.socValue / 100 * Math.PI;
				const x = 156 + Math.cos(angle) * 142 - 14;
				const y = 158 + Math.sin(angle) * 142 - 14;
				return 'left:' + x + 'rpx;top:' + y + 'rpx;';
			},
			deviceCode() {
				const pileCode = this.pileCode === undefined || this.pileCode === null || this.pileCode === '' ? '' : this.pileCode;
				const gunCode = this.gunCode === undefined || this.gunCode === null || this.gunCode === '' ? '' : this.gunCode;
				if (pileCode && gunCode) return pileCode + '-' + gunCode;
				return pileCode || gunCode || '--';
			}
		}
	}
</script>

<style scoped lang="scss">
	.chargingAndDisAnimation {
		width: 100%;
		padding: 16rpx 24rpx 4rpx;
		box-sizing: border-box;

		.energy_stage {
			position: relative;
			height: 470rpx;
			overflow: hidden;
			border-radius: 24rpx;
			background:
				radial-gradient(circle at 50% 24%, rgba(21, 207, 166, .15), rgba(21, 207, 166, 0) 35%),
				linear-gradient(180deg, #F9FEFC 0%, #F7FBFF 100%);
		}

		.soc_gauge {
			position: absolute;
			z-index: 3;
			left: 50%;
			top: 10rpx;
			width: 312rpx;
			height: 174rpx;
			transform: translateX(-50%);
		}

		.soc_tick {
			position: absolute;
			left: 153rpx;
			top: 0;
			width: 4rpx;
			height: 20rpx;
			border-radius: 99rpx;
			transform-origin: 3rpx 158rpx;
			background: #D9EEE9;
			&.active { background: linear-gradient(180deg, #15CFA6, #23B89A); box-shadow: 0 0 8rpx rgba(21, 207, 166, .24); }
		}

		.soc_marker {
			position: absolute;
			z-index: 2;
			width: 28rpx;
			height: 28rpx;
			border: 5rpx solid rgba(255, 255, 255, .94);
			border-radius: 50%;
			box-sizing: border-box;
			background: #15CFA6;
			box-shadow: 0 6rpx 16rpx rgba(21, 184, 146, .35);
		}

		.soc_reading {
			position: absolute;
			left: 0;
			right: 0;
			top: 76rpx;
			display: flex;
			align-items: baseline;
			justify-content: center;
			color: #17233A;
		}
		.soc_number { font-size: 58rpx; font-weight: 700; line-height: 1; letter-spacing: -2rpx; }
		.soc_percent { margin-left: 6rpx; font-size: 27rpx; font-weight: 600; }
		.soc_label { margin-left: 10rpx; color: #15B892; font-size: 22rpx; font-weight: 600; }

		.energy_illustration {
			position: absolute;
			z-index: 1;
			left: 50%;
			bottom: 58rpx;
			width: 580rpx;
			height: 270rpx;
			transform: translateX(-50%);
		}
		&.disChargeAnimation .energy_illustration { transform: translateX(-50%) scaleX(-1); }

		// 流动粒子与插画中的枪线重合，不额外新增能量连线。
		.cable_flow_dot {
			position: absolute;
			z-index: 2;
			width: 22rpx;
			height: 22rpx;
			border-radius: 50%;
			background: rgba(21, 207, 166, .24);
			box-shadow: 0 0 0 7rpx rgba(21, 207, 166, .10), 0 0 18rpx rgba(30, 94, 255, .55);
			animation: cable-flow-discharge 2.3s ease-in-out infinite;
			.flow_core { width: 10rpx; height: 10rpx; margin: 6rpx; border-radius: 50%; background: #FFFFFF; }
		}
		&.disChargeAnimation .cable_flow_dot { animation-name: cable-flow-discharge; }
		&.chargeAnimation .cable_flow_dot { animation-name: cable-flow-charge; }

		.device_code { position: absolute; z-index: 3; left: 0; right: 0; bottom: 18rpx; display: flex; justify-content: center; align-items: center; font-size: 22rpx; line-height: 1; }
		.device_label { color: #8A98AB; }
		.device_value { margin-left: 8rpx; color: #53637B; font-weight: 600; letter-spacing: .4rpx; }
	}

	@keyframes cable-flow-discharge {
		0% { left: 385rpx; top: 292rpx; opacity: 0; transform: scale(.6); }
		14% { opacity: 1; }
		50% { left: 427rpx; top: 354rpx; opacity: 1; transform: scale(1); }
		86% { opacity: 1; }
		100% { left: 469rpx; top: 292rpx; opacity: 0; transform: scale(.6); }
	}
	@keyframes cable-flow-charge {
		0% { left: 164rpx; top: 292rpx; opacity: 0; transform: scale(.6); }
		14% { opacity: 1; }
		50% { left: 205rpx; top: 354rpx; opacity: 1; transform: scale(1); }
		86% { opacity: 1; }
		100% { left: 247rpx; top: 292rpx; opacity: 0; transform: scale(.6); }
	}
</style>
