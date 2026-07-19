<template>
	<view class="container">
		<sm-custom-head title="扫码" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		
		<view class="scan-content" :class="{ 'manual-mode': !isScanCode }">
			<template v-if="isScanCode">
				<view class="scan-tip"><text class="iconfont icon-zhengchang"></text><text>请扫描设备上的二维码</text></view>
				<view class="scan-stage">
					<camera class="cameraClass" frame-size="large" mode="scanCode" :device-position="devicePosition"
						:flash="flash ? 'on' : 'off'" @error="cameraError" @scancode="scancode"></camera>
					<view class="camera_view"><view class="scan-corner corner-tl"></view><view class="scan-corner corner-tr"></view><view class="scan-corner corner-bl"></view><view class="scan-corner corner-br"></view><view class="camera_frame" :animation="animationData"></view></view>
				</view>
				<view class="flash-control" :class="{ flash: flash }" @click="clickFlash"><text class="iconfont icon-shoudiantong"></text><text>{{ flash ? '关闭照亮' : '轻触照亮' }}</text></view>
				<view class="scan-help"><view><text class="help-title">无法扫描？</text><text class="help-desc">请检查二维码是否清晰或光线是否充足</text></view><text class="arrow">›</text></view>
			</template>
			<template v-else>
				<view class="container_content">
				<view class="sancode_image">
					<image class="image" :src="getStaticFilePath('sancode.png')"></image>
				</view>
				<view class="manualInput">
					<uni-easyinput type="number" class="uni-input" :focus="isScanCode" v-model="terminalCode" placeholder="请输入终端号编号" 
					            :maxlength="32" :inputBorder="false" :styles="inputStyle"></uni-easyinput>
					<view class="enterBut" @click="$noMultipleClicks(handleConfirm)">确定</view>
				</view>
			</view>
			</template>

			<view class="content_bottom" :class="{ 'input_bottom' : !isScanCode}">
			<view class="bottom_buts">
				<view class="button_li" @click="clickSwitch">
					<view class="button">
						<text class="iconfont icon-jianpan-xianxing jianpan" v-if="isScanCode"></text>
						<text class="iconfont icon-saoma saoma" v-else></text>
					</view>
					<text class="text">{{ isScanCode ? '输入终端号' : '扫码' }}</text>
				</view>
				<view class="button_li" @click="clickOpenAlbum">
					<view class="button">
						<text class="iconfont icon-tupian tupian"></text>
					</view>
					<text class="text">选择图片</text>
				</view>
			</view>
		</view>
		</view>
		<lxy-qrcode @callback="returnValue" ref="lxyQrcodeRef"></lxy-qrcode>
	</view>
</template>
<script>
import lxyQrcode from '@/fourthPackage/components/lxy-qrcode/lxy-qrcode.vue';

export default {
	name: 'scanCode',
	components: { lxyQrcode },
	data() {
		return {
			isFang: true,
			noClick: true,
			isScanCode: true, //true:扫码  false: 手动输入终端号
			animation: uni.createAnimation({}),
			devicePosition: 'back', //前置或后置摄像头，值为front, back
			flash: false, // 闪光灯，值为 auto, on, off
			animationData: {},
			inputStyle: {
				height: '96rpx',
				color: '#454545',
				backgroundColor: '#F7F7F7',
				borderColor: '#E6E6E6',
				borderRadius: '12rpx',
				fontSize: '32rpx'
			},

			terminalCode: '' // 3102620230726002  3302620230726003
		};
	},
	onLoad(options) {
		this.donghua();
		this.startMode = options.startMode || 1;
	},
	methods: {
		// 确认事件
		handleConfirm() {
			this.returnValue('terminalCode', this.terminalCode);
		},
		//小程序端扫码成功
		scancode(e) {
			// console.log(e);
			this.returnValue('scanCode', e.detail.result);
		},
		// 返回返回结果
		returnValue(type, result) {
			if (this.isFang) {
				this.isFang = false;
				let opt = { type, result }; // 回调函数

				// 手机振动
				uni.vibrateLong({
					complete: () => {
						// this.isFang = false;
						this.$scanCodeEvent(opt);
					}
				});
			}
		},
		//用户不允许使用摄像头时触发  （小程序）
		cameraError(e) {
			// console.log(e);
			uni.showToast({ icon: 'none',title: '请打开摄像头权限才可进行扫码!' });
		},
		// 点击切换按钮
		clickSwitch() {
			this.flash = false;
			this.isScanCode = !this.isScanCode;
		},
		//打开手电筒
		clickFlash() {
			this.flash = !this.flash;
		},
		donghua() {
			let m = false; // 控制向上还是向下移动   默认执行一次
			this.animation.translateY(260).step({ duration: 3500 });
			this.animationData = this.animation.export();
			this.timer = setInterval(() => {
				if (m) {
					this.animation.translateY(260).step({ duration: 3500 });
					m = !m;
				} else {
					this.animation.translateY(20).step({ duration: 3500 });
					m = !m;
				}
				this.animationData = this.animation.export();
			}, 3500);
		},
		clickOpenAlbum() {
			this.$refs.lxyQrcodeRef.getQrcode();
		}
	}
};
</script>
<style lang="scss" scoped>
.container {
	overflow: hidden;
	background: #F4F8FC;
}

.scan-content { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 48rpx 32rpx calc(28rpx + env(safe-area-inset-bottom)); box-sizing: border-box; overflow-y: auto; background: radial-gradient(circle at 50% 20%, #FFFFFF 0%, #F4F8FC 58%, #ECF5FF 100%); }
.scan-tip { align-self: center; display: flex; align-items: center; gap: 12rpx; padding: 16rpx 24rpx; border: 1rpx solid #E1EAF8; border-radius: 18rpx; background: rgba(255, 255, 255, 0.92); box-shadow: 0 10rpx 24rpx rgba(26, 67, 123, 0.06); color: #52627A; font-size: 26rpx; font-weight: 500; .iconfont { color: #1E5EFF; font-size: 30rpx; } }
.scan-stage { position: relative; width: 100%; height: 588rpx; margin-top: 68rpx; border-radius: 30rpx; overflow: hidden; background: #FFFFFF; box-shadow: 0 18rpx 42rpx rgba(26, 67, 123, 0.12); }
.cameraClass { width: 100%; height: 100%; }
.camera_view { position: absolute; inset: 0; pointer-events: none; box-sizing: border-box; .scan-corner { position: absolute; width: 66rpx; height: 66rpx; box-sizing: border-box; border-color: #1E5EFF; border-style: solid; border-width: 0; } .corner-tl { top: 0; left: 0; border-top-width: 7rpx; border-left-width: 7rpx; border-top-left-radius: 30rpx; } .corner-tr { top: 0; right: 0; border-top-width: 7rpx; border-right-width: 7rpx; border-top-right-radius: 30rpx; } .corner-bl { bottom: 0; left: 0; border-bottom-width: 7rpx; border-left-width: 7rpx; border-bottom-left-radius: 30rpx; } .corner-br { right: 0; bottom: 0; border-right-width: 7rpx; border-bottom-width: 7rpx; border-bottom-right-radius: 30rpx; } .camera_frame { width: calc(100% - 14rpx); margin-left: 7rpx; height: 5rpx; background: linear-gradient(90deg, #1E5EFF, #15CFA6, #1E5EFF); box-shadow: 0 0 16rpx rgba(30, 94, 255, 0.65); } }
.flash-control { align-self: center; display: flex; flex-direction: column; align-items: center; margin-top: 42rpx; color: #718198; font-size: 24rpx; .iconfont { margin-bottom: 8rpx; font-size: 42rpx; color: #15B892; } &.flash { color: #15B892; .iconfont { color: #1E5EFF; } } }
.scan-help { margin-top: 42rpx; padding: 24rpx 26rpx; display: flex; align-items: center; justify-content: space-between; border-radius: 24rpx; background: #FFFFFF; box-shadow: 0 14rpx 34rpx rgba(26, 67, 123, 0.06); .help-title { display: block; color: #17233A; font-size: 27rpx; font-weight: 600; } .help-desc { display: block; margin-top: 8rpx; color: #8594AA; font-size: 22rpx; } .arrow { color: #A2B0C2; font-size: 48rpx; } }
.content_bottom { margin-top: 50rpx; padding: 0 88rpx; box-sizing: border-box; .bottom_buts { display: flex; justify-content: space-between; } .button_li { display: flex; flex-direction: column; align-items: center; } .button_li .text { margin-top: 12rpx; color: #52627A; font-size: 24rpx; } .button { width: 94rpx; height: 94rpx; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #FFFFFF; box-shadow: 0 12rpx 28rpx rgba(26, 67, 123, 0.1); .iconfont { color: #1E5EFF; font-size: 52rpx; } } }
.container_content { padding: 90rpx 0 40rpx; transition: all .28s; }
.sancode_image { width: 100%; margin-bottom: 90rpx; .image { width: 100%; height: 240rpx; } }
.manualInput { width: 100%; padding: 0 12rpx; box-sizing: border-box; }
.manualInput .uni-input { caret-color: #1E5EFF; font-size: 28rpx; padding: 0 16rpx; background: #FFFFFF; border-radius: 18rpx; }
.enterBut { height: 96rpx; margin-top: 24rpx; border-radius: 18rpx; background: linear-gradient(90deg, #1E5EFF, #277BFF); color: #FFFFFF; font-size: 32rpx; font-weight: 600; text-align: center; line-height: 96rpx; }
.manual-mode .content_bottom { margin-top: 0; }
</style>
