<template>
	<view class="UseInfoAndPhoto">
		<view class="userInfo" @click="clickFun">
			<view class="photo">
				<template v-if="userInfo && userInfo.image">
					<image class="image" :src="userInfo.image"></image>
				</template>
				<view v-else class="null_image"></view>
			</view>
			<view class="info_all">
				<template v-if="userInfo">
					<view class="userName">{{ userInfo.nickName || '欢迎使用' }}</view>
					<view class="phone">{{ userInfo.mobile | phoneFourRep }}</view>
				</template>
				<view class="up_text" v-else>点击登录</view>
			</view>
		</view>
		<view v-if="userInfo.nickName" class="editIcon" @click="clickFun">
			<text class="iconfont icon-bianji"></text>
		</view>
	</view>
</template>

<script>
import { mapState } from 'vuex';
export default {
	name: 'UseInfoAndPhoto',
	computed: {
		...mapState(['userInfo'])
	},
	data() {
		return {
			
		};
	},
	methods: {
		clickFun() {
			// 查看用户是否登录
			if(this.$lockUserIfLogin(2)){
				uni.navigateTo({
					url: '/thirdPackage/personalData/index'
				});
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.UseInfoAndPhoto {
	position: relative;
	z-index: 1;
	display: flex;
	justify-content: space-between;
	padding: 0 28rpx 28rpx;
	
	.userInfo {
		display: flex;
		
		.photo {
			width: 104rpx;
			height: 104rpx;
			overflow: hidden;
			border-radius: 50%;
			background-color: #FFFFFF;
			margin-right: 24rpx;
			box-shadow: 0 8rpx 18rpx rgba(30, 94, 255, 0.12);
			display: flex;
			align-items: center;
			justify-content: center;
			
			.null_image{
				width: 98rpx;
				height: 98rpx;
				border-radius: 50%;
				background-color: var(--ec-primary-soft);
			}
			
			.image {
				width: 100%;
				height: 100%;
			}
		}
		
		.info_all{
			display: flex;
			flex-direction: column;
			justify-content: space-around;
			
			.userName {
				font-size: 34rpx;
				font-weight: 600;
				color: var(--ec-text);
			}
			.phone {
				font-size: 24rpx;
				color: var(--ec-text-secondary);
			}
			.up_text {
				font-size: 32rpx;
				font-weight: 600;
				color: var(--ec-text);
			}
		}
	}

	.editIcon {
		display: flex;
		align-items: center;
		padding-right: 12rpx;
		
		.iconfont {
			font-size: 42rpx;
			color: var(--ec-primary);
		}
	}
}
</style>
