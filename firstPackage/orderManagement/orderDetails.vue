<template>
	<view class="container">
		<sm-custom-head title="订单详情" themeColor="#17233A" titleSize="36rpx"></sm-custom-head>
		<view class="detail_content">
		<view class="container_top">
			<view class="site_info" @click="goToPage">
				<view class="site_left">
					<view class="site_label">充电站点</view>
					<view>{{ resData.siteName | moreData }}</view>
					<view class="address" v-if="resData.address">{{ resData.address | moreData }}</view>
				</view>
				<view class="u-arrow u-arrow-right"></view>
			</view>
		</view>
		<view class="container_center">
			<view class="section_title"><view></view>订单信息</view>
			<view class="payment_summary">
				<view><text>{{ resData.chargeMode == 2 ? '实际收益金额' : '实际支付金额' }}</text><view class="summary_value">{{ actualPayMoney | moneyTwoNum }}<text class="unit">元</text></view></view>
				<view><text>{{ '充电电量' | textValue(resData.chargeMode) }}</text><view class="summary_value">{{ resData.totalQt | moreData }}<text class="unit">度</text></view></view>
			</view>
			<view class="card_li">
				<view class="card_left">订单编号：</view>
				<view class="card_right">
					<text class="twoShowText">{{ resData.orderNum | moreData }}</text>
					<view class="copy_but" @click.stop="clickCopyBut">复制</view>
				</view>
			</view>
			<view class="card_li">
				<view class="card_left">{{ "开始充电：" | textValue(resData.chargeMode)}}</view>
				<view class="card_right">{{ resData.startTime | moreData }}</view>
			</view>
			<view class="card_li">
				<view class="card_left">{{ "结束充电：" | textValue(resData.chargeMode)}}</view>
				<view class="card_right">{{ resData.endTime | moreData }}</view>
			</view>
			<view class="card_li">
				<view class="card_left">{{ "充电电量：" | textValue(resData.chargeMode)}}</view>
				<view class="card_right">{{ resData.totalQt | moreData }}度</view>
			</view>
			<view class="card_li">
				<view class="card_left">{{ "充电时长：" | textValue(resData.chargeMode)}}</view>
				<view class="card_right">{{ setDurationFun(resData.chargeDuration) | moreData }}</view>
			</view>
			<view class="card_li">
				<view class="card_left">启动策略：</view>
				<view class="card_right">{{ resData.strategyType | strategyType(resData.chargeMode) }}</view>
			</view>
			
			<template v-if="resData.prepayMoney > 0 && resData.chargeMode == 1">
				<view class="card_li">
					<view class="card_left">预付金额：</view>
					<view class="card_right">{{ resData.prepayMoney | moneyTwoNum }}元</view>
				</view>
			</template>
			
			<view class="card_li">
				<view class="card_left">订单金额：</view>
				<view class="card_right">{{ resData.totalCost | moneyTwoNum }}元</view>
			</view>
			
			<view class="card_li" v-if="resData.chargeMode == 1">
				<view class="card_left">折扣金额：</view>
				<view class="card_right">{{ resData.saleMoney | moneyTwoNum }}元</view>
			</view>
			
			<view class="card_li">
				<view class="card_left">结束原因：</view>
				<view class="card_right">{{ resData.stopDetailReason | moreData }}</view>
			</view>
			
		</view>
		<view class="container_bottom">
			<view class="section_title chart_title"><view></view>充电曲线</view>
			<sm-tabs :tabsArray="tabsArray" :tabsIndex="tabsIndex" @changEvent="changEvent"></sm-tabs>
			<view class="line_chart">
				<LineChartComponents ref="lineChartRef" :chartData="chartData"></LineChartComponents>
			</view>
		</view>
		</view>
	</view>
</template>

<script>
	import { queryMyOrderDetailsByOrderNum } from '@/secondPackage/api/index.js';
	import LineChartComponents from '@/firstPackage/components/LineChartComponents.vue';
	
	export default {
		name: "orderDetails",
		components: { LineChartComponents },
		data() {
			return {
				orderNum: "",
				chartData: {},
				
				resData: {},
				powerData: {},
				currentData: {},
				voltageData: {},
				
				tabsIndex: "powerData",
				tabsArray: [{ id: "powerData", name: '功率' },{ id: "currentData", name: '电流' },{ id: "voltageData", name: '电压' }],
			}
		},
		computed: {
			actualPayMoney() {
				if (this.resData.chargeMode == 2) return this.resData.totalCost || 0;
				if (this.resData.prepayMoney > 0 && this.resData.settlementRecord) return this.resData.settlementRecord.actualTotalCost;
				return 0;
			}
		},
		onLoad: function (options) {
			this.orderNum = options.orderNum;
			this.getMyOrderDetails();
		},
		methods: {
			// 根据订单编号获取订单详情
			getMyOrderDetails(){
				queryMyOrderDetailsByOrderNum({ orderNum: this.orderNum }).then(res => {
					let resData = res.data ? res.data : {};
					let totalElectReduction = resData.settlementRecord.totalElectReduction ?? 0;
					let totalFeeReduction = resData.settlementRecord.totalFeeReduction ?? 0;
					resData.saleMoney = totalElectReduction + totalFeeReduction;
					resData.chargeMode = resData.runMode + 1; // 运行模式 1-充电订单 2-放电订单
					if(resData.siteLocation)resData.address = JSON.parse(resData.siteLocation).address;
					this.resData = JSON.parse(JSON.stringify(resData));
					
					this.powerData = { 
						yAxisName: "kW",
						seriesName: '功率', 
						chartColor: "#00E6FE", 
						dataList: this.resData.powerList,
						xaxisList: this.resData.xaxisList
					};
					
					this.currentData = { 
						yAxisName: "A",
						seriesName: '电流',
						chartColor: "#06DE6F",
						dataList: this.resData.currentList,
						xaxisList: this.resData.xaxisList
					};
					
					this.voltageData = {
						yAxisName: "V",
						seriesName: '电压',
						chartColor: "#FFF886", 
						dataList: this.resData.voltageList,
						xaxisList: this.resData.xaxisList
					};
					
					this.changEvent(this.tabsIndex);
				})
			},
			goToPage() {
				uni.navigateTo({ 
					url: `/firstPackage/pages/stationDetails?siteRecordId=${this.resData.siteId}` 
				});
			},
			clickCopyBut() {
				uni.setClipboardData({
					data: this.resData.orderNum,
					success: function() {
						console.log('success');
					}
				});
			},
			setDurationFun(duration) {
				let durationStr = '';
				if (duration) {
					let durationArr = duration.split(":");
					durationStr = `${ durationArr[0]*1 }小时${ durationArr[1]*1 }分${ durationArr[2]*1 }秒`
				}
				return durationStr
			},
			changEvent(tabsIndex) {
				this.tabsIndex = tabsIndex;
				this.chartData = this[tabsIndex];
			}
		}
	}
</script>

<style scoped lang="scss">
.detail_content { flex: 1; overflow-y: auto; padding: 24rpx 32rpx 48rpx; box-sizing: border-box; }
.site_info, .container_center, .container_bottom { border-radius: 24rpx; background: #fff; box-shadow: 0 10rpx 28rpx rgba(23,35,58,.055); }
.site_info { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22rpx; padding: 28rpx; }.site_label { margin-bottom: 8rpx; color: var(--ec-text-tertiary); font-size: 21rpx; }.site_left > view:nth-child(2) { color: var(--ec-text); font-size: 30rpx; font-weight: 600; }.address { margin-top: 8rpx; color: var(--ec-text-secondary); font-size: 23rpx; }.site_info .u-arrow { border-color: var(--ec-primary); }
.container_center { margin-bottom: 22rpx; padding: 28rpx; }.section_title { display: flex; align-items: center; color: var(--ec-text); font-size: 30rpx; font-weight: 600; }.section_title > view { width: 6rpx; height: 28rpx; margin-right: 12rpx; border-radius: 99rpx; background: var(--ec-primary); }.container_center .section_title { margin-bottom: 22rpx; }
.payment_summary { display: flex; margin-bottom: 28rpx; padding: 20rpx 0; border-radius: 18rpx; background: linear-gradient(110deg, #F6F9FF, #EEF5FF); }.payment_summary > view { flex: 1; display: flex; flex-direction: column; padding: 0 24rpx; }.payment_summary > view + view { border-left: 1rpx solid #DCE7F7; }.payment_summary > view > text { color: var(--ec-text-secondary); font-size: 22rpx; }.summary_value { margin-top: 8rpx; color: var(--ec-primary); font-size: 34rpx; font-weight: 700; }.payment_summary .unit { margin-left: 4rpx; color: var(--ec-text-secondary); font-size: 21rpx; font-weight: 400; }
.card_li { display: flex; align-items: flex-start; min-height: 34rpx; margin-bottom: 24rpx; }.card_left { flex: 0 0 144rpx; margin-right: 12rpx; color: var(--ec-text-secondary); font-size: 23rpx; line-height: 34rpx; }.card_right { min-width: 0; flex: 1; display: flex; align-items: center; color: var(--ec-text); font-size: 23rpx; line-height: 34rpx; }.card_right .twoShowText { flex: 1; -webkit-line-clamp: 1; }.copy_but { flex: 0 0 auto; margin-left: 12rpx; padding: 0 14rpx; border: 1rpx solid var(--ec-primary); border-radius: 99rpx; color: var(--ec-primary); font-size: 21rpx; line-height: 40rpx; }
.container_bottom { overflow: hidden; margin-bottom: 20rpx; padding-top: 28rpx; }.chart_title { margin: 0 28rpx 12rpx; }.line_chart { height: 460rpx; margin-top: 18rpx; padding: 22rpx 24rpx 28rpx; box-sizing: border-box; }
</style>
