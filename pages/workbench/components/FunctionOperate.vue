<template>
	<view class="FunctionOperate">
		<view v-for="group in serviceGroups" :key="group.title" class="service_group">
			<view class="service_group_title">{{ group.title }}</view>
			<view class="service_card">
				<template v-for="(item, index) in group.items">
					<button v-if="item.fieldName === 'contactService'" :key="item.name" class="service_row" open-type="contact" @contact="contactServiceFun">
						<view :class="['service_icon', item.tone]"><text v-if="item.symbol" class="service_symbol">{{ item.symbol }}</text><view v-else :class="['iconfont', item.icon]"></view></view>
						<view class="service_copy"><view class="service_name">{{ item.name }}</view><view class="service_desc">{{ item.desc }}</view></view>
						<view class="service_arrow">›</view>
					</button>
					<view v-else :key="item.name" class="service_row" @click="clickItemButFun(item)">
						<view :class="['service_icon', item.tone]"><text v-if="item.symbol" class="service_symbol">{{ item.symbol }}</text><view v-else :class="['iconfont', item.icon]"></view></view>
						<view class="service_copy"><view class="service_name">{{ item.name }}</view><view class="service_desc">{{ item.desc }}</view></view>
						<view class="service_arrow">›</view>
					</view>
					<view v-if="index !== group.items.length - 1" :key="item.name + '-divider'" class="service_divider"></view>
				</template>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: "FunctionOperate",
	data () {
		return {
			funList: [{
				name: "充电订单",
				desc: "查看充电订单",
				group: "充电服务",
				tone: "service_icon--blue",
				icon: "icon-chargeAndDisRecord",
				url: "/secondPackage/orderManagement/orderlist"
			}, {
				name: "我的发票",
				desc: "申请与管理电子发票",
				group: "充电服务",
				tone: "service_icon--green",
				symbol: "¥",
				url: "/secondPackage/orderManagement/chargeInvoice"
			},
			{
				name: "V2G 能量服务",
				desc: "车网互动与放电服务",
				group: "充电服务",
				tone: "service_icon--green",
				icon: "icon-sizhuangguanli",
				url: "/fourthPackage/pages/v2gDischarge"
			},
			{
				name: "关于我们",
				desc: "了解平台与服务说明",
				group: "账户与支持",
				tone: "service_icon--blue",
				nologin: true,
				icon: "icon-zc-tishi",
				url: "/thirdPackage/systemSettings/aboutUs"
			},
			{
				name: "设置",
				desc: "账户与系统设置",
				group: "账户与支持",
				tone: "service_icon--blue",
				icon: "icon-shezhi",
				url: "/thirdPackage/systemSettings/setSystem"
			},
			{
				name: "帮助与客服",
				desc: "常见问题与在线支持",
				group: "账户与支持",
				tone: "service_icon--green",
				icon: "icon-lianxikefu",
				fieldName: "contactService"
			},
			]
		}
	},
	computed: {
		serviceGroups () {
			return ['充电服务', '账户与支持'].map(title => ({
				title,
				items: this.funList.filter(item => item.group === title)
			}));
		}
	},
	methods: {
		clickItemButFun (item) {
			if (item.url) {
				if (item.nologin) {
					uni.navigateTo({
						url: item.url
					});
				} else {
					if (this.$lockUserIfLogin(2)) {
						uni.navigateTo({
							url: item.url
						});
					}
				}

			}
		},
		// 联系客服
		contactServiceFun (e) {
			let {
				detail
			} = e;
			console.log(detail);
		}
	}
}
</script>

<style lang="scss" scoped>
.FunctionOperate {
	min-height: 0;
	flex: 1;
	padding: 18rpx 32rpx 20rpx;
	box-sizing: border-box;
	overflow: hidden;

	.service_group {
		margin-bottom: 28rpx;
	}

	.service_group_title {
		margin: 0 0 14rpx 8rpx;
		font-size: 26rpx;
		font-weight: 600;
		color: var(--ec-text-secondary);
	}

	.service_card {
		overflow: hidden;
		border-radius: var(--ec-radius-md);
		background: var(--ec-surface);
		box-shadow: 0 12rpx 32rpx rgba(23, 35, 58, 0.06);
	}

	.service_row {
		width: 100%;
		min-height: 126rpx;
		display: flex;
		align-items: center;
		padding: 20rpx 26rpx;
		box-sizing: border-box;
		background: transparent;
		text-align: left;
		line-height: normal;

		&::after {
			border: 0;
		}
	}

	.service_icon {
		width: 62rpx;
		height: 62rpx;
		flex: 0 0 62rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 20rpx;
		border-radius: 18rpx;

		.iconfont {
			font-size: 34rpx;
		}
	}

	.service_icon--blue {
		color: var(--ec-primary);
		background: var(--ec-primary-soft);
	}

	.service_icon--green {
		color: #0FAD8A;
		background: var(--ec-energy-soft);
	}

	.service_symbol {
		font-size: 36rpx;
		font-weight: 700;
		line-height: 1;
	}

	.service_copy {
		min-width: 0;
		flex: 1;
	}

	.service_name {
		color: var(--ec-text);
		font-size: 30rpx;
		font-weight: 600;
		line-height: 40rpx;
	}

	.service_desc {
		margin-top: 4rpx;
		color: var(--ec-text-secondary);
		font-size: 23rpx;
		line-height: 32rpx;
	}

	.service_arrow {
		margin-left: 16rpx;
		color: var(--ec-text-tertiary);
		font-size: 42rpx;
		line-height: 42rpx;
	}

	.service_divider {
		height: 2rpx;
		margin-left: 108rpx;
		background: var(--ec-border);
	}
}
</style>
