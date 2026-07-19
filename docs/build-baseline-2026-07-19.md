# 微信小程序阶段 0 编译基线

> 日期：2026-07-19  
> 项目：`energyChainApp`  
> 目标：建立隐藏页面清理前的可回滚、可复现编译证据。

## 1. 编译环境

- 操作系统：macOS
- HBuilderX：5.15（2026070915）
- 编译目标：微信小程序 `mp-weixin`
- 编译方式：HBuilderX CLI，仅编译，不执行真实扫码、启停、支付、提现、开票、验证码或注销操作。

## 2. 编译命令

```text
/Applications/HBuilderX.app/Contents/MacOS/cli launch mp-weixin \
  --project /Users/cbl/Project/energyChainApp \
  --compile true \
  --continue-on-error false
```

## 3. 编译结果

- 结果：成功
- 开始：11:02:26
- 完成：11:02:49
- 产物：`unpackage/dist/dev/mp-weixin`
- 产物文件数：593
- 开发模式产物体积：约 19 MB（19,730,432 bytes）
- 编译后路由：主包 4、分包 41、合计 45
- 关键产物存在：`app.js`、`app.wxss`、`app.json`、`project.config.json`

校验摘要：

```text
pages.json                            31774a38c22acec816803c599035e0fc622f745bc9cca64d08fadf49dffe838c
docs/route-deletion-manifest.md       daa638fbd43dbe2b59031ef73b5f905c1739e2764f0562ba77662b5027094e96
compiled app.json                    0044b926fa83949426b5556e810f31c7fcd9bc89aa165dec592e4f4aa2631505
```

## 4. 非阻断警告

1. `uni-icons` 同时存在于 `components/uni-icons` 与 `uni_modules/uni-icons`，HBuilderX 报 easycom 组件冲突。当前未阻断编译，后续生产清理阶段需要统一来源。
2. `utils/base_info.js:16` 的 UA/平台判断可能未适配鸿蒙版微信。本轮明确只验收微信 iOS/Android，不作为阶段 0 阻断项；若后续增加鸿蒙微信范围，需要单独修复与验证。
3. 当前为运行/开发模式产物，包含日志、source map 或未压缩代码，体积不能代表发行包大小。

## 5. Git 提交范围

基线提交包含项目源码、配置、依赖锁文件、设计资产和实施文档；以下内容由 `.gitignore` 排除：

- `node_modules/`
- `unpackage/`
- `tmp/`
- `artifacts/`（截图可能含账号、订单或钱包信息）
- `project.private.config.json`
- 本机日志与编辑器临时文件

## 6. 阶段 0 剩余门禁

- [x] 生成正式路由可达性与删除清单
- [x] HBuilderX 微信小程序完整编译成功
- [x] 建立提交忽略与隐私边界
- [x] GitHub CLI 完成登录
- [x] 初始化本地 Git、关联 `chenbinglei/work-ai`
- [x] 提交本地完整基线
- [x] 推送基线到远端 `main`

远端推送完成后，隐藏页面仍须按 `route-deletion-manifest.md` 的门禁分批清理，不允许一次性无验证删除。
