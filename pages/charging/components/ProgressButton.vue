<template>
	<view class="progress-button">
		<view class="slide_control" @touchstart.stop="touchstartFun" @touchmove.stop="touchmoveFun" @touchend.stop="touchendFun" @touchcancel.stop="setRenderRateFun">
			<view class="slide_hint">{{ startMode == 2 ? '滑动结束放电' : '滑动停止充电' }}</view>
			<view class="slide_thumb" :style="{ transform: 'translateX(' + slideOffset + 'px)' }"><text class="slide_arrow">›</text></view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'ProgressButton',
		props: {
			startMode: {
				type: [Number, String],
				default: 1
			}
		},
		data() {
			return {
				schedule: 0,
				slideOffset: 0,
				startX: 0,
				isTriggered: false
			};
		},
		computed: {
			maxSlideOffset() {
				return 474 * uni.getSystemInfoSync().windowWidth / 750;
			}
		},
		methods: {
			touchstartFun(event) {
				this.startX = event.touches && event.touches[0] ? event.touches[0].clientX : 0;
				this.isTriggered = false;
			},
			touchmoveFun(event) {
				if (!event.touches || !event.touches[0]) return;
				const distance = event.touches[0].clientX - this.startX;
				this.slideOffset = Math.max(0, Math.min(distance, this.maxSlideOffset));
				this.schedule = this.slideOffset / this.maxSlideOffset * 100;
			},
			touchendFun() {
				if (this.slideOffset >= this.maxSlideOffset * 0.86 && !this.isTriggered) {
					this.isTriggered = true;
					this.slideOffset = this.maxSlideOffset;
					this.schedule = 100;
					this.$emit("changEvent", { type: "clickCloseBut" });
					return;
				}
				this.setRenderRateFun();
			},
			setRenderRateFun() {
				this.schedule = 0;
				this.slideOffset = 0;
				this.isTriggered = false;
			}
		}
	};
</script>

<style scoped lang="scss">
	.progress-button {
		width: 100%;
		display: block;
		padding: 0 12rpx 8rpx;
		box-sizing: border-box;

		.slide_control { position: relative; display: block; width: 100%; height: 100rpx; overflow: hidden; border: 1rpx solid #FFD9E1; border-radius: 50rpx; box-sizing: border-box; background: linear-gradient(90deg, #FFF8FA, #FFF0F4); box-shadow: inset 0 0 0 1rpx rgba(255,255,255,.82); }
		.slide_hint { position: absolute; left: 36rpx; right: 0; top: 0; height: 100rpx; color: #D93D5B; font-size: 30rpx; font-weight: 600; line-height: 100rpx; text-align: center; letter-spacing: 1rpx; }
		.slide_thumb { position: absolute; z-index: 2; left: 6rpx; top: 6rpx; width: 88rpx; height: 88rpx; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(135deg, #F15B78, #DE385B); box-shadow: 0 8rpx 18rpx rgba(222, 56, 91, .28); }
		.slide_arrow { margin-top: -4rpx; color: #FFFFFF; font-size: 60rpx; font-weight: 300; line-height: 1; }
	}
</style>
