# Task 42 · 修复 `paddle.gather_nd` 对 0-size Tensor 的处理

`paddle.gather_nd` 在 index 的最后一维为 0 时，CPU/GPU/XPU kernel 未正确处理这种特殊情况导致崩溃或报错，需要在 kernel 中添加特殊处理逻辑，使用 tile kernel 来广播输入张量。

## 任务来源

- 主题 Zero-Size Semantics / Indexing
- 来源 [PaddlePaddle/Paddle #73702](https://github.com/PaddlePaddle/Paddle/pull/73702)
- `base_commit` `a311cbc2ea18cadd6cde71de661091c60fcd9ce5`
- 合入日期 2025-07-04

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
