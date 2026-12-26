# Task 28 · 完善 Torch Proxy 对 `paddle.compat` 接口的支持

完善 Torch Proxy 的兼容接口覆盖机制，使其在启用时自动注册 `paddle.compat` 中公开提供的接口，并确保嵌套模块中的兼容实现能够通过对应的 `torch` 命名空间正确访问。

## 任务来源

- 主题 Compatibility & Bindings / Interop
- 来源 [PaddlePaddle/Paddle #76522](https://github.com/PaddlePaddle/Paddle/pull/76522)
- `base_commit` `b5efb98a163a2be2505e72266841e64b88254a8a`
- 合入日期 2025-11-24

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
