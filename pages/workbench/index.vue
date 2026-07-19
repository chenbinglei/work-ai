<template>
	<view class="container">
		<view class="container_content">
			<view class="container_top">
				<sm-custom-head title="我的" themeColor="#17233A" titleSize="36rpx" :arrowStatus="false" backgroundColor="#F4F8FC" :showShadow="false"></sm-custom-head>
				<view class="account_header">
					<UserInfoAndPhoto></UserInfoAndPhoto>
					<image class="energy_illustration" src="/static/image/energy-service-header.png" mode="aspectFill"></image>
				</view>
			</view>
			<FunctionOperate></FunctionOperate>
		</view>
	</view>
</template>

<script>
	import UserInfoAndPhoto from "./components/UserInfoAndPhoto.vue";
	import FunctionOperate from "./components/FunctionOperate.vue";
	
	export default {
		name: 'workbench',
		components: {UserInfoAndPhoto,FunctionOperate},
		data() {
			return {};
		},
		methods: {}
	};
</script>

<style lang="scss" scoped>
	.container_content {
		overflow-y: hidden;
	}

	.container_top {
		flex: 0 0 auto;
		position: relative;
		box-sizing: border-box;
		padding: 0 32rpx 18rpx;
		background: var(--ec-page);
	}

	.account_header {
		position: relative;
		min-height: 228rpx;
		padding-top: 128rpx;
		overflow: hidden;
		border-radius: var(--ec-radius-lg);
		background: var(--ec-surface);
		box-shadow: 0 12rpx 32rpx rgba(23, 35, 58, 0.06);
	}

	.energy_illustration {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0.74;
		pointer-events: none;
	}
</style>
