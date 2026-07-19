# energyChainApp

基于 uni-app（Vue 2）的微信充放电小程序，使用 HBuilderX 编译到 `mp-weixin`。

## 本地编译

```text
/Applications/HBuilderX.app/Contents/MacOS/cli launch mp-weixin \
  --project /absolute/path/to/energyChainApp \
  --compile true \
  --continue-on-error false
```

界面改版范围、业务边界和实施顺序见：

- `docs/first-round-ui-implementation-plan.md`
- `docs/route-deletion-manifest.md`
- `docs/build-baseline-2026-07-19.md`

`unpackage/`、`node_modules/`、本机配置以及可能包含账号/订单信息的视觉审查截图不会提交到仓库。
