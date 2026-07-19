<template>
	<view class="nullData">
			<!-- 空数据展示页面 -->
		<image class="nullDataImage" :src="getStaticFilePath(imageName)" ></image>
		<text class="text">{{ title }}</text>
	</view>
</template>

<script>
export default {
	name: 'sm-null-data',
	props: {
		title: {
			type: String,
			default: '暂无数据'
		},
		imageName: {
			type: String,
			default: 'nullDataImage.png'
		},
	},
	data() {
		return {
			
		};
	}
};
</script>

<style scoped lang="scss">
.nullData {
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;

	.nullDataImage {
		width: 320rpx;
		height: 320rpx;
	}
	
	.text {
		color: var(--ec-text-secondary);
		font-size: 26rpx;
		margin-top: 16rpx;
	}
}
</style>
