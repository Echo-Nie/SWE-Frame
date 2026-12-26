# Task 41 · 修复 `paddle.masked_fill` 和 `paddle.diag` 对 0-size Tensor 的处理

`paddle.masked_fill` 和 `paddle.diag` 在输入为 0-size Tensor 时，CPU/GPU/XPU kernel 未处理 0-size 边界情况导致崩溃或报错，需要在 kernel 入口添加 0-size 早期返回逻辑，并修复梯度 kernel 中的形状处理。

## 任务来源

- 主题 Zero-Size Semantics / Indexing
- 来源 [PaddlePaddle/Paddle #73570](https://github.com/PaddlePaddle/Paddle/pull/73570)
- `base_commit` `3efb8dbb51547f0235a402135c54ed83c2f12d61`
- 合入日期 2025-07-01

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
