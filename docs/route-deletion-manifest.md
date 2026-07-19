# 微信小程序路由可达性与删除清单

> 审计日期：2026-07-19  
> 审计范围：`pages.json`、Vue 页面源码、静态 `navigateTo/redirectTo/reLaunch/switchTab` 引用、组件导入和已确认的产品入口。  
> 当前状态：阶段 0 基线；本文件只定义后续删除范围，本阶段不删除页面。

## 1. 清理门禁

任何页面或资源只有同时满足以下条件才能删除：

1. 当前产品入口已隐藏且用户明确确认不再使用，或文件未注册、无静态/动态引用且不属于入口页或结果页；
2. 已建立 Git 可回滚基线；
3. 删除前再次执行全仓引用扫描；
4. 每批删除后 HBuilderX 微信小程序编译通过；
5. 找桩、进行中、我的、订单、发票、V2G、登录/设置入口回归通过。

## 2. 已注册路由：确认后续删除

| 路由 | 源码 | 判断依据 | 连带清理 |
| --- | --- | --- | --- |
| `/firstPackage/pages/dataStatistics` | `firstPackage/pages/dataStatistics.vue` | 无入口、无路由引用，产品已确认隐藏 | `firstPackage/components/dataStatistics/**` 及其专用依赖 |
| `/secondPackage/vehicleManagement/vehicleList` | `secondPackage/vehicleManagement/vehicleList.vue` | 工作台入口已取消，产品确认不再保留车辆功能 | 车辆组件、专用图片与工具 |
| `/secondPackage/vehicleManagement/addVehicle` | `secondPackage/vehicleManagement/addVehicle.vue` | 仅属于车辆管理内部链路 | 同上 |
| `/secondPackage/vehicleManagement/vehicleBrand` | `secondPackage/vehicleManagement/vehicleBrand.vue` | 仅属于车辆管理内部链路 | 同上 |
| `/secondPackage/vehicleManagement/vehicleSeries` | `secondPackage/vehicleManagement/vehicleSeries.vue` | 仅属于车辆管理内部链路 | 同上 |
| `/secondPackage/vehicleManagement/vehicleModel` | `secondPackage/vehicleManagement/vehicleModel.vue` | 仅属于车辆管理内部链路 | 同上 |
| `/secondPackage/vehicleManagement/drivinglicenseUpload` | `secondPackage/vehicleManagement/drivinglicenseUpload.vue` | 仅属于车辆管理内部链路 | 同上 |
| `/thirdPackage/systemSettings/messagePush` | `thirdPackage/systemSettings/messagePush.vue` | 设置页入口已注释，产品确认不再保留 | 删除设置页注释入口 |

## 3. 已注册路由：待二次引用确认

| 路由 | 当前证据 | 删除条件 |
| --- | --- | --- |
| `/secondPackage/Invoice/checkInvoicePdf` | `pages.json` 之外无引用；当前 `checkDetails.vue` 直接下载并调用 `uni.openDocument` | 验证所有开票状态均不跳转该页后删除路由与页面 |

## 4. 未注册/无入口文件：待二次确认删除

| 文件 | 当前证据 | 风险说明 |
| --- | --- | --- |
| `thirdPackage/login/mobilelogin.vue` | 未注册；登录页中的入口已注释 | 与 `loginVerCode.vue` 互相构成旧手机号登录链路 |
| `thirdPackage/login/loginVerCode.vue` | 未注册；只被 `mobilelogin.vue` 引用 | 与上一项成批删除 |
| `thirdPackage/accountSafe/accountSafe.vue` | 未注册且无引用 | 不得误删当前可达的注销、验证码、更换手机号页面 |
| `thirdPackage/systemSettings/setPreferences.vue` | 未注册且无引用 | 与消息推送页面分开核实 |
| `fourthPackage/pages/transactionDetails1.vue` | 未注册且无引用 | 保留正式 `transactionDetails.vue` |
| `firstPackage/pages/echarts.vue` | 未注册且无引用 | 演示页候选 |
| `pages/station/echarts.vue` | 未注册且无引用 | 演示页候选 |
| `pages/charging/components/ProgressButton.vue` | 只引用自身文件名，未被页面导入 | 当前停止滑块已在实时卡内实现 |

## 5. 静态资源候选

| 资源 | 当前证据 | 处理 |
| --- | --- | --- |
| `static/image/v2g-realtime-energy-flow-v1.png` | 全仓无引用 | 后续删除 |
| `static/image/v2g-vehicle-pile-gauge-v1.png` | 全仓无引用 | 后续删除 |
| `static/image/v2g-vehicle-pile-clean-v1.png` | 全仓无引用 | 后续删除 |
| `static/pdf.worker.js` | 仅文件自身匹配，无业务源码引用 | 先验证发票 PDF 打开，再决定删除 |

当前保留的 V2G 实时插画是 `static/image/v2g-vehicle-pile-reference-v1.png`，由 `pages/charging/components/ChargingAndDisAnimation.vue` 使用。

## 6. 明确保留的真实链路

以下页面即使当前没有真实数据，也不得删除：

- 主入口：欢迎页、找桩、进行中、我的；
- 找桩主链路：搜索、站点列表、站点详情、扫码、启动充放电；
- 进行中主链路：启动等待、实时充/放电、预约、占位订单列表和详情、订单结算；
- 订单与发票：充电/放电订单列表和详情、发票首页、申请、记录、抬头、保存申请、详情；
- V2G：放电钱包、扫码放电、放电订单、交易明细、提现及提现成功；
- 账户：登录、个人资料、设置、关于、联系客服、隐私协议、用户协议、更换手机号、验证码、账号注销与注销协议。

## 7. 当前纠偏结论

`占位订单`原先被误列为隐藏功能，但代码证据表明：

- `pages/charging/components/OccupyOrder.vue` 跳转占位订单列表；
- `firstPackage/components/startDisAndcharging/StartChargingButton.vue` 在相关启动结果中跳转占位订单列表；
- 占位订单列表继续跳转 `occupyDetails`。

因此占位订单属于真实可达业务，保留并进入后续视觉改版范围。
